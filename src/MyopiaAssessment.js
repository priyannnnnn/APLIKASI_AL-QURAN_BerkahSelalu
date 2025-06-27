import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function MyopiaAssessment({ navigation }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [assessmentResult, setAssessmentResult] = useState(null);

  const questions = [
    {
      id: 'vision_distance',
      question: 'How well can you see distant objects without glasses/contacts?',
      type: 'multiple',
      options: [
        { value: 4, label: 'Very blurry - cannot see clearly beyond 1-2 meters' },
        { value: 3, label: 'Blurry - difficulty seeing beyond 3-5 meters' },
        { value: 2, label: 'Slightly blurry - some difficulty with distant objects' },
        { value: 1, label: 'Clear - no difficulty seeing distant objects' },
      ]
    },
    {
      id: 'squinting',
      question: 'How often do you squint to see distant objects?',
      type: 'multiple',
      options: [
        { value: 4, label: 'Always - constantly squinting' },
        { value: 3, label: 'Often - squinting most of the time' },
        { value: 2, label: 'Sometimes - occasional squinting' },
        { value: 1, label: 'Never - no squinting needed' },
      ]
    },
    {
      id: 'headaches',
      question: 'Do you experience headaches or eye strain?',
      type: 'multiple',
      options: [
        { value: 4, label: 'Daily - severe headaches and eye strain' },
        { value: 3, label: 'Often - several times per week' },
        { value: 2, label: 'Sometimes - occasionally' },
        { value: 1, label: 'Rarely - almost never' },
      ]
    },
    {
      id: 'screen_time',
      question: 'How many hours per day do you spend on digital devices?',
      type: 'multiple',
      options: [
        { value: 4, label: 'More than 8 hours' },
        { value: 3, label: '6-8 hours' },
        { value: 2, label: '3-5 hours' },
        { value: 1, label: 'Less than 3 hours' },
      ]
    },
    {
      id: 'outdoor_time',
      question: 'How much time do you spend outdoors daily?',
      type: 'multiple',
      options: [
        { value: 4, label: 'Less than 30 minutes' },
        { value: 3, label: '30 minutes to 1 hour' },
        { value: 2, label: '1-2 hours' },
        { value: 1, label: 'More than 2 hours' },
      ]
    },
    {
      id: 'family_history',
      question: 'Do you have a family history of myopia?',
      type: 'multiple',
      options: [
        { value: 4, label: 'Both parents are myopic' },
        { value: 3, label: 'One parent is myopic' },
        { value: 2, label: 'Siblings are myopic' },
        { value: 1, label: 'No family history of myopia' },
      ]
    },
    {
      id: 'reading_distance',
      question: 'What is your typical reading distance?',
      type: 'multiple',
      options: [
        { value: 4, label: 'Very close - less than 20cm' },
        { value: 3, label: 'Close - 20-30cm' },
        { value: 2, label: 'Normal - 30-40cm' },
        { value: 1, label: 'Far - more than 40cm' },
      ]
    },
    {
      id: 'night_vision',
      question: 'How is your vision in low light conditions?',
      type: 'multiple',
      options: [
        { value: 4, label: 'Very poor - significant difficulty' },
        { value: 3, label: 'Poor - some difficulty' },
        { value: 2, label: 'Fair - slight difficulty' },
        { value: 1, label: 'Good - no difficulty' },
      ]
    }
  ];

  const calculateRisk = () => {
    const totalScore = Object.values(answers).reduce((sum, value) => sum + value, 0);
    const maxScore = questions.length * 4;
    const percentage = (totalScore / maxScore) * 100;

    let riskLevel, recommendation, color;

    if (percentage >= 75) {
      riskLevel = 'High Risk';
      recommendation = 'Strong recommendation for comprehensive eye examination and myopia management strategies including LLRL therapy.';
      color = '#DC2626';
    } else if (percentage >= 50) {
      riskLevel = 'Moderate Risk';
      recommendation = 'Consider eye examination and preventive measures. LLRL therapy may be beneficial as part of myopia management.';
      color = '#F59E0B';
    } else if (percentage >= 25) {
      riskLevel = 'Low Risk';
      recommendation = 'Continue healthy eye habits. Regular eye check-ups recommended. LLRL therapy can be used preventively.';
      color = '#10B981';
    } else {
      riskLevel = 'Very Low Risk';
      recommendation = 'Excellent eye health indicators. Maintain current habits and consider annual eye exams.';
      color = '#059669';
    }

    return {
      score: totalScore,
      maxScore,
      percentage: Math.round(percentage),
      riskLevel,
      recommendation,
      color
    };
  };

  const handleAnswer = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const result = calculateRisk();
      setAssessmentResult(result);
      setShowResults(true);
      saveAssessment(result);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const saveAssessment = async (result) => {
    try {
      const assessment = {
        date: new Date().toISOString(),
        answers,
        result,
      };
      await AsyncStorage.setItem('latest_myopia_assessment', JSON.stringify(assessment));
    } catch (error) {
      console.error('Error saving assessment:', error);
    }
  };

  const restartAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setAssessmentResult(null);
  };

  const renderQuestion = () => {
    const question = questions[currentQuestion];
    const currentAnswer = answers[question.id];

    return (
      <View style={styles.questionContainer}>
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${((currentQuestion + 1) / questions.length) * 100}%` }
              ]} 
            />
          </View>
          <Text style={styles.progressText}>
            {currentQuestion + 1} of {questions.length}
          </Text>
        </View>

        <Text style={styles.questionText}>{question.question}</Text>

        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                currentAnswer === option.value && styles.optionButtonSelected
              ]}
              onPress={() => handleAnswer(question.id, option.value)}
            >
              <View style={[
                styles.optionRadio,
                currentAnswer === option.value && styles.optionRadioSelected
              ]}>
                {currentAnswer === option.value && (
                  <View style={styles.optionRadioInner} />
                )}
              </View>
              <Text style={[
                styles.optionText,
                currentAnswer === option.value && styles.optionTextSelected
              ]}>
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.navigationButtons}>
          <TouchableOpacity
            style={[styles.navButton, currentQuestion === 0 && styles.navButtonDisabled]}
            onPress={previousQuestion}
            disabled={currentQuestion === 0}
          >
            <Icon name="chevron-left" size={24} color={currentQuestion === 0 ? "#9CA3AF" : "#DC2626"} />
            <Text style={[styles.navButtonText, currentQuestion === 0 && styles.navButtonTextDisabled]}>
              Previous
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.navButton, !currentAnswer && styles.navButtonDisabled]}
            onPress={nextQuestion}
            disabled={!currentAnswer}
          >
            <Text style={[styles.navButtonText, !currentAnswer && styles.navButtonTextDisabled]}>
              {currentQuestion === questions.length - 1 ? 'Finish' : 'Next'}
            </Text>
            <Icon name="chevron-right" size={24} color={!currentAnswer ? "#9CA3AF" : "#DC2626"} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderResults = () => (
    <ScrollView style={styles.resultsContainer}>
      <View style={styles.resultsHeader}>
        <Image 
          source={{ uri: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2025-06-20_at_02.46.34-removebg-preview-2BbhNKrg1lXqiz2qEuLMtvHeIwmLAV.png' }}
          style={styles.glassesImage}
          resizeMode="contain"
        />
        <Text style={styles.resultsTitle}>Assessment Complete</Text>
      </View>

      <View style={[styles.riskCard, { borderLeftColor: assessmentResult.color }]}>
        <View style={styles.riskHeader}>
          <Text style={[styles.riskLevel, { color: assessmentResult.color }]}>
            {assessmentResult.riskLevel}
          </Text>
          <Text style={styles.riskScore}>
            {assessmentResult.score}/{assessmentResult.maxScore} points ({assessmentResult.percentage}%)
          </Text>
        </View>
        <Text style={styles.recommendation}>
          {assessmentResult.recommendation}
        </Text>
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('TherapySession')}
        >
          <Icon name="play-circle-filled" size={24} color="#FFFFFF" />
          <Text style={styles.primaryButtonText}>Start LLRL Therapy</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate('EducationalModule')}
        >
          <Icon name="school" size={24} color="#DC2626" />
          <Text style={styles.secondaryButtonText}>Learn More</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={restartAssessment}
        >
          <Icon name="refresh" size={24} color="#DC2626" />
          <Text style={styles.secondaryButtonText}>Retake Assessment</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.disclaimer}>
        <Icon name="info" size={20} color="#6B7280" />
        <Text style={styles.disclaimerText}>
          This assessment is for informational purposes only and does not replace professional medical advice. 
          Please consult an eye care professional for proper diagnosis and treatment.
        </Text>
      </View>
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color="#DC2626" />
        </TouchableOpacity>
        <Text style={styles.title}>Myopia Assessment</Text>
        <View style={styles.placeholder} />
      </View>

      {showResults ? renderResults() : renderQuestion()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEF2F2',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#DC2626',
  },
  placeholder: {
    width: 40,
  },
  questionContainer: {
    flex: 1,
    padding: 20,
  },
  progressContainer: {
    marginBottom: 30,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#DC2626',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  questionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 25,
    lineHeight: 24,
  },
  optionsContainer: {
    flex: 1,
  },
  optionButton: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  optionButtonSelected: {
    borderColor: '#DC2626',
    backgroundColor: '#FEE2E2',
  },
  optionRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    marginRight: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionRadioSelected: {
    borderColor: '#DC2626',
  },
  optionRadioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#DC2626',
  },
  optionText: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
    lineHeight: 20,
  },
  optionTextSelected: {
    color: '#DC2626',
    fontWeight: '600',
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DC2626',
  },
  navButtonDisabled: {
    borderColor: '#D1D5DB',
    backgroundColor: '#F9FAFB',
  },
  navButtonText: {
    fontSize: 16,
    color: '#DC2626',
    fontWeight: '600',
  },
  navButtonTextDisabled: {
    color: '#9CA3AF',
  },
  resultsContainer: {
    flex: 1,
    padding: 20,
  },
  resultsHeader: {
    alignItems: 'center',
    marginBottom: 30,
  },
  glassesImage: {
    width: 80,
    height: 60,
    marginBottom: 15,
  },
  resultsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#DC2626',
  },
  riskCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    borderLeftWidth: 5,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  riskHeader: {
    marginBottom: 15,
  },
  riskLevel: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  riskScore: {
    fontSize: 14,
    color: '#6B7280',
  },
  recommendation: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 22,
  },
  actionButtons: {
    marginBottom: 30,
  },
  primaryButton: {
    backgroundColor: '#DC2626',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 15,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#DC2626',
    marginBottom: 10,
  },
  secondaryButtonText: {
    color: '#DC2626',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F3F4F6',
    padding: 15,
    borderRadius: 10,
  },
  disclaimerText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 10,
    flex: 1,
    lineHeight: 16,
  },
});
