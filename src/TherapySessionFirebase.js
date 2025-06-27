"use client"

import { useEffect, useState } from "react"
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert, Image } from "react-native"
import auth from "@react-native-firebase/auth"
import database from "@react-native-firebase/database"
import Icon from "react-native-vector-icons/MaterialIcons"

export default function TherapySessionFirebase({ navigation }) {
  const [isActive, setIsActive] = useState(false)
  const [timeLeft, setTimeLeft] = useState(180) // 3 minutes in seconds
  const [canStart, setCanStart] = useState(true)
  const [currentSessionId, setCurrentSessionId] = useState(null)
  const [todaySessions, setTodaySessions] = useState([])

  useEffect(() => {
    checkIfCanStart()
    loadTodaySessions()
  }, [])

  useEffect(() => {
    let interval = null
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((timeLeft) => timeLeft - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      endTherapy(true)
    }
    return () => clearInterval(interval)
  }, [isActive, timeLeft])

  const loadTodaySessions = async () => {
    const currentUser = auth().currentUser
    if (!currentUser) return

    try {
      const today = new Date().toISOString().split("T")[0]
      const snapshot = await database()
        .ref(`/users/${currentUser.uid}/therapy_sessions`)
        .orderByChild("session_date")
        .equalTo(today)
        .once("value")

      const sessions = []
      snapshot.forEach((child) => {
        sessions.push({ id: child.key, ...child.val() })
      })

      setTodaySessions(sessions)
    } catch (error) {
      console.error("Error loading today sessions:", error)
    }
  }

  const checkIfCanStart = async () => {
    const currentUser = auth().currentUser
    if (!currentUser) {
      Alert.alert("Error", "You must be logged in to start therapy.")
      return
    }

    try {
      const today = new Date().toISOString().split("T")[0]
      const snapshot = await database()
        .ref(`/users/${currentUser.uid}/therapy_sessions`)
        .orderByChild("session_date")
        .equalTo(today)
        .once("value")

      const sessions = []
      snapshot.forEach((child) => {
        sessions.push(child.val())
      })

      // Check daily limit (max 2 sessions)
      if (sessions.length >= 2) {
        setCanStart(false)
        Alert.alert("Daily Limit Reached", "You have completed your 2 therapy sessions for today.", [
          { text: "OK", onPress: () => navigation.goBack() },
        ])
        return
      }

      // Check 4-hour interval
      if (sessions.length > 0) {
        const lastSession = sessions[sessions.length - 1]
        const lastTime = new Date(lastSession.start_time)
        const now = new Date()
        const timeDiff = now - lastTime
        const hoursDiff = timeDiff / (1000 * 60 * 60)

        if (hoursDiff < 4) {
          setCanStart(false)
          Alert.alert("Wait Required", `Please wait ${Math.ceil(4 - hoursDiff)} more hours before your next session.`, [
            { text: "OK", onPress: () => navigation.goBack() },
          ])
        }
      }
    } catch (error) {
      console.error("Error checking session availability:", error)
      Alert.alert("Error", "Failed to check session availability.")
    }
  }

  const startTherapy = async () => {
    if (!canStart) return

    const currentUser = auth().currentUser
    if (!currentUser) {
      Alert.alert("Error", "You must be logged in to start therapy.")
      return
    }

    try {
      const now = new Date()
      const sessionData = {
        user_id: currentUser.uid,
        session_date: now.toISOString().split("T")[0],
        start_time: now.toISOString(),
        duration_seconds: 180,
        completed: false,
        session_type: "manual",
        created_at: now.toISOString(),
      }

      // Save session to Firebase
      const sessionRef = await database().ref(`/users/${currentUser.uid}/therapy_sessions`).push(sessionData)

      setCurrentSessionId(sessionRef.key)
      setIsActive(true)

      console.log("Starting LLRL therapy - LED ON")
      Alert.alert("Therapy Started", "Your 3-minute LLRL therapy session has begun.")
    } catch (error) {
      console.error("Error starting therapy:", error)
      Alert.alert("Error", "Failed to start therapy session.")
    }
  }

  const endTherapy = async (completed = false) => {
    const currentUser = auth().currentUser
    if (!currentUser || !currentSessionId) return

    try {
      const now = new Date()
      const updateData = {
        end_time: now.toISOString(),
        completed: completed,
        actual_duration_seconds: 180 - timeLeft,
      }

      // Update session in Firebase
      await database().ref(`/users/${currentUser.uid}/therapy_sessions/${currentSessionId}`).update(updateData)

      setIsActive(false)
      console.log("Ending LLRL therapy - LED OFF")

      Alert.alert(
        completed ? "Therapy Complete" : "Therapy Stopped",
        completed
          ? "Your 3-minute LLRL therapy session has been completed successfully!"
          : "Therapy session has been stopped.",
        [{ text: "OK", onPress: () => navigation.goBack() }],
      )

      // Reload today's sessions
      loadTodaySessions()
    } catch (error) {
      console.error("Error ending therapy:", error)
      Alert.alert("Error", "Failed to save therapy session.")
    }
  }

  const stopTherapy = () => {
    Alert.alert("Stop Therapy?", "Are you sure you want to stop the therapy session early?", [
      { text: "Cancel", style: "cancel" },
      { text: "Stop", onPress: () => endTherapy(false) },
    ])
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={24} color="#DC2626" />
          </TouchableOpacity>
          <Text style={styles.title}>LLRL Therapy Session</Text>
        </View>

        <View style={styles.content}>
          <Image
            source={{
              uri: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2025-06-20_at_02.46.34-removebg-preview-2BbhNKrg1lXqiz2qEuLMtvHeIwmLAV.png",
            }}
            style={[styles.glassesImage, isActive && styles.glassesImageActive]}
            resizeMode="contain"
          />

          <View style={styles.timerContainer}>
            <Text style={styles.timer}>{formatTime(timeLeft)}</Text>
            <Text style={styles.timerLabel}>{isActive ? "Therapy in Progress" : "Ready to Start"}</Text>
          </View>

          {isActive && (
            <View style={styles.activeIndicator}>
              <View style={styles.pulsingDot} />
              <Text style={styles.activeText}>Red Light Therapy Active</Text>
            </View>
          )}

          <View style={styles.sessionInfo}>
            <Text style={styles.sessionInfoTitle}>Today's Sessions</Text>
            <Text style={styles.sessionInfoText}>Completed: {todaySessions.filter((s) => s.completed).length}/2</Text>
            <Text style={styles.sessionInfoText}>Total: {todaySessions.length} sessions</Text>
          </View>

          <View style={styles.instructions}>
            <Text style={styles.instructionTitle}>Instructions:</Text>
            <Text style={styles.instructionText}>• Wear the therapy glasses comfortably</Text>
            <Text style={styles.instructionText}>• Keep your eyes open during the session</Text>
            <Text style={styles.instructionText}>• Relax and avoid looking at bright lights</Text>
            <Text style={styles.instructionText}>• The session will automatically end after 3 minutes</Text>
          </View>
        </View>
      </ScrollView>

      {!isActive ? (
        <TouchableOpacity
          style={[styles.button, !canStart && styles.buttonDisabled]}
          onPress={startTherapy}
          disabled={!canStart}
        >
          <Text style={styles.buttonText}>{canStart ? "Start Therapy" : "Cannot Start"}</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={[styles.button, styles.stopButton]} onPress={stopTherapy}>
          <Text style={styles.buttonText}>Stop Therapy</Text>
        </TouchableOpacity>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FEF2F2",
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  backButton: {
    marginRight: 15,
    padding: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#DC2626",
  },
  content: {
    alignItems: "center",
  },
  glassesImage: {
    width: 150,
    height: 100,
    marginBottom: 20,
  },
  glassesImageActive: {
    shadowColor: "#DC2626",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
  },
  timerContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  timer: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#DC2626",
    fontFamily: "monospace",
  },
  timerLabel: {
    fontSize: 16,
    color: "#B91C1C",
    marginTop: 10,
  },
  activeIndicator: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  pulsingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#DC2626",
    marginRight: 10,
  },
  activeText: {
    fontSize: 16,
    color: "#DC2626",
    fontWeight: "bold",
  },
  sessionInfo: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    width: "100%",
    alignItems: "center",
  },
  sessionInfoTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#DC2626",
    marginBottom: 10,
  },
  sessionInfoText: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 5,
  },
  instructions: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
    width: "100%",
  },
  instructionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#DC2626",
    marginBottom: 10,
  },
  instructionText: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 5,
  },
  button: {
    backgroundColor: "#DC2626",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  buttonDisabled: {
    backgroundColor: "#9CA3AF",
  },
  stopButton: {
    backgroundColor: "#B91C1C",
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFF",
  },
})
