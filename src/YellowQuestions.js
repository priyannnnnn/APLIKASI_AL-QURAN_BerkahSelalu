"use client"

import { useState, useRef, useEffect } from "react"
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground, Animated, Alert } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"
import auth from "@react-native-firebase/auth"
import database from "@react-native-firebase/database"

const yellowQuestions = [
  {
    id: 1,
    question: "What do trees provide us?",
    options: ["Water", "Oxygen", "Food"],
    correct: 1,
  },
  {
    id: 2,
    question: "If trees are cut down, we should?",
    options: ["Do nothing", "Plant again", "Be happy"],
    correct: 1,
  },
  {
    id: 3,
    question: "Fallen leaves are useful for?",
    options: ["Garbage", "Natural fertilizer", "Burning"],
    correct: 1,
  },
  {
    id: 4,
    question: "The proper way to care for plants is?",
    options: ["Don't water", "Water daily", "Leave them alone"],
    correct: 1,
  },
]

export default function YellowQuestions({ navigation }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [score, setScore] = useState(0)
  const [user, setUser] = useState(null)
  const [saving, setSaving] = useState(false)
  const buttonAnimations = useRef([new Animated.Value(1), new Animated.Value(1), new Animated.Value(1)]).current

  const currentQuestion = yellowQuestions[currentQuestionIndex]

  useEffect(() => {
    const currentUser = auth().currentUser
    if (currentUser) {
      setUser(currentUser)
    } else {
      Alert.alert("Error", "Please login first")
      navigation.goBack()
    }
  }, [])

  const saveScoreToFirebase = async (finalScore) => {
    if (!user) {
      console.log("[ERROR] No user found for saving score")
      return false
    }

    setSaving(true)
    console.log("[DEBUG] Starting to save score for user:", user.uid)
    console.log("[DEBUG] Final yellow score:", finalScore)

    try {
      const timestamp = Date.now()
      const userRef = database().ref(`users/${user.uid}`)

      // First, get current user data to calculate totals
      const userSnapshot = await userRef.once('value')
      const userData = userSnapshot.val() || {}
      
      console.log("[DEBUG] Current user data:", userData)

      // Get current scores
      const currentScores = userData.scores || {}
      const currentRedScore = currentScores.red?.score || 0
      const currentYellowScore = currentScores.yellow?.score || 0
      const currentBlueScore = currentScores.blue?.score || 0
      const currentGreenScore = currentScores.green?.score || 0

      // Calculate new total score
      const newTotalScore = currentRedScore + finalScore + currentBlueScore + currentGreenScore

      console.log("[DEBUG] Score calculation:")
      console.log("- Current red:", currentRedScore)
      console.log("- New yellow score:", finalScore)
      console.log("- Current blue:", currentBlueScore)
      console.log("- Current green:", currentGreenScore)
      console.log("- New total:", newTotalScore)

      // Prepare the update data
      const updateData = {
        [`scores/yellow`]: {
          score: finalScore,
          timestamp: timestamp,
          questionsAnswered: yellowQuestions.length,
          lastPlayed: new Date().toISOString(),
        },
        totalScore: newTotalScore,
        redScore: currentRedScore,
        yellowScore: finalScore, // For easier access in leaderboard
        blueScore: currentBlueScore,
        greenScore: currentGreenScore,
        name: user.displayName || user.email || 'Anonymous',
        lastUpdated: timestamp,
      }

      // Save to users node
      await userRef.update(updateData)
      console.log("[DEBUG] User data updated successfully")

      // Save to leaderboard node for easy leaderboard access
      const leaderboardData = {
        name: user.displayName || user.email || 'Anonymous',
        totalScore: newTotalScore,
        redScore: currentRedScore,
        yellowScore: finalScore,
        blueScore: currentBlueScore,
        greenScore: currentGreenScore,
        lastUpdated: timestamp,
      }

      await database().ref(`leaderboard/${user.uid}`).set(leaderboardData)
      console.log("[DEBUG] Leaderboard updated successfully")

      setSaving(false)
      return true

    } catch (error) {
      console.error("[ERROR] Error saving score:", error)
      console.error("[ERROR] Error code:", error.code)
      console.error("[ERROR] Error message:", error.message)
      
      setSaving(false)
      
      // Show user-friendly error message
      Alert.alert(
        "Save Error", 
        "Failed to save your score. Please try again or check your internet connection.",
        [
          { text: "OK" }
        ]
      )
      return false
    }
  }

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex)
    animateButton(answerIndex)
  }

  const animateButton = (index) => {
    Animated.sequence([
      Animated.timing(buttonAnimations[index], {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonAnimations[index], {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start()
  }

  const submitAnswer = () => {
    const correct = selectedAnswer === currentQuestion.correct
    setIsCorrect(correct)
    setShowResult(true)

    if (correct) {
      setScore((prev) => prev + 10)
    }

    setTimeout(async () => {
      if (currentQuestionIndex < yellowQuestions.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1)
        setSelectedAnswer(null)
        setShowResult(false)
      } else {
        // Quiz completed
        const finalScore = correct ? score + 10 : score
        console.log("[DEBUG] Quiz completed with final score:", finalScore)
        
        // Save score to Firebase
        const saveSuccess = await saveScoreToFirebase(finalScore)
        
        if (saveSuccess) {
          Alert.alert(
            "Quiz Completed!", 
            `Your Yellow Card Score: ${finalScore} points\n\nScore saved successfully!`, 
            [
              { text: "OK", onPress: () => navigation.goBack() },
            ]
          )
        } else {
          Alert.alert(
            "Quiz Completed!", 
            `Your Yellow Card Score: ${finalScore} points\n\nNote: Score could not be saved. Please check your internet connection.`, 
            [
              { text: "Retry Save", onPress: () => saveScoreToFirebase(finalScore) },
              { text: "Continue", onPress: () => navigation.goBack() },
            ]
          )
        }
      }
    }, 2000)
  }

  return (
    <ImageBackground
      source={require("./image/yellow.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        {!showResult ? (
          <>
            <View style={styles.questionCard}>
              <View style={styles.questionHeader}>
                <Text style={styles.questionEmoji}>🌳</Text>
                <Text style={styles.questionTopic}>Tree Care</Text>
                <Text style={styles.questionNumber}>{currentQuestionIndex + 1}/4</Text>
              </View>
              <Text style={styles.questionText}>{currentQuestion.question}</Text>
            </View>

            <View style={styles.answersContainer}>
              {currentQuestion.options.map((option, index) => (
                <Animated.View
                  key={index}
                  style={[styles.answerButtonContainer, { transform: [{ scale: buttonAnimations[index] }] }]}
                >
                  <TouchableOpacity
                    style={[
                      styles.answerButton,
                      { backgroundColor: ["#F39C12", "#E67E22", "#D68910"][index] },
                      selectedAnswer === index && styles.selectedAnswerButton,
                    ]}
                    onPress={() => handleAnswerSelect(index)}
                  >
                    <Text style={styles.answerText}>{option}</Text>
                    {selectedAnswer === index && (
                      <Icon name="check-circle" size={24} color="#fff" style={styles.checkIcon} />
                    )}
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>

            {selectedAnswer !== null && (
              <TouchableOpacity style={styles.submitButton} onPress={submitAnswer}>
                <Text style={styles.submitButtonText}>Submit Answer</Text>
              </TouchableOpacity>
            )}
          </>
        ) : (
          <View style={styles.resultCard}>
            <Icon name={isCorrect ? "check-circle" : "cancel"} size={80} color={isCorrect ? "#4CAF50" : "#F44336"} />
            <Text style={styles.resultText}>{isCorrect ? "Correct!" : "Wrong Answer"}</Text>
            <Text style={styles.scoreText}>Score: {score}</Text>
            {saving && (
              <Text style={styles.savingText}>Saving score...</Text>
            )}
          </View>
        )}
      </View>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  questionCard: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  questionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  questionEmoji: {
    fontSize: 32,
    marginRight: 10,
  },
  questionTopic: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2C3E50",
    flex: 1,
  },
  questionNumber: {
    fontSize: 16,
    color: "#7F8C8D",
    fontWeight: "600",
  },
  questionText: {
    fontSize: 20,
    color: "#2C3E50",
    textAlign: "center",
    lineHeight: 28,
    fontWeight: "600",
  },
  answersContainer: {
    marginBottom: 20,
  },
  answerButtonContainer: {
    marginBottom: 15,
  },
  answerButton: {
    padding: 18,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  selectedAnswerButton: {
    borderWidth: 3,
    borderColor: "#fff",
  },
  answerText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
  checkIcon: {
    marginLeft: 10,
  },
  submitButton: {
    backgroundColor: "#27AE60",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  submitButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  resultCard: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 20,
    padding: 40,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  resultText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2C3E50",
    marginTop: 20,
    marginBottom: 10,
  },
  scoreText: {
    fontSize: 18,
    color: "#7F8C8D",
    fontWeight: "600",
  },
  savingText: {
    fontSize: 16,
    color: "#3498DB",
    marginTop: 10,
    fontStyle: "italic",
  },
})