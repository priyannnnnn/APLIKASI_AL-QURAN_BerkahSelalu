"use client"

import { useState, useEffect } from "react"
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  Image,
  Animated,
} from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"

const { width, height } = Dimensions.get("window")

const ARPrayerDetection = ({ navigation }) => {
  const [isLoading, setIsLoading] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [loadingText, setLoadingText] = useState("Memulai kamera...")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [currentPosition, setCurrentPosition] = useState("Rukuk")
  const [overallScore, setOverallScore] = useState(75)

  // Animation values
  const pulseAnim = new Animated.Value(1)
  const rotateAnim = new Animated.Value(0)
  const progressAnim = new Animated.Value(0)

  useEffect(() => {
    // Start loading sequence
    startLoadingSequence()

    // Start pulse animation
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    )
    pulseAnimation.start()

    // Start rotation animation
    const rotateAnimation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      }),
    )
    rotateAnimation.start()

    return () => {
      pulseAnimation.stop()
      rotateAnimation.stop()
    }
  }, [])

  const startLoadingSequence = async () => {
    const loadingSteps = [
      { text: "Memulai kamera...", duration: 1000 },
      { text: "Mengaktifkan AR...", duration: 1200 },
      { text: "Mendeteksi postur tubuh...", duration: 1500 },
      { text: "Menganalisis gerakan...", duration: 1000 },
      { text: "Memproses data...", duration: 800 },
    ]

    for (let i = 0; i < loadingSteps.length; i++) {
      const step = loadingSteps[i]
      setLoadingText(step.text)

      // Animate progress
      Animated.timing(progressAnim, {
        toValue: (i + 1) / loadingSteps.length,
        duration: step.duration,
        useNativeDriver: false,
      }).start()

      setLoadingProgress(((i + 1) / loadingSteps.length) * 100)

      await new Promise((resolve) => setTimeout(resolve, step.duration))
    }

    // Start analysis phase
    setIsAnalyzing(true)
    setLoadingText("Menganalisis gerakan rukuk...")

    // Simulate analysis completion
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }

  const postureAnalysis = [
    {
      id: 1,
      bodyPart: "Posisi Punggung",
      status: "incorrect",
      feedback: "Punggung belum lurus. Coba ratakan punggung agar sejajar lantai.",
      icon: "warning",
      color: "#F59E0B",
    },
    {
      id: 2,
      bodyPart: "Kepala dan Leher",
      status: "incorrect",
      feedback: "Tundukkan kepala secukupnya, sejajarkan dengan punggung.",
      icon: "warning",
      color: "#F59E0B",
    },
    {
      id: 3,
      bodyPart: "Posisi Tangan",
      status: "correct",
      feedback: "Posisi tangan sudah benar, berada di atas lutut.",
      icon: "check-circle",
      color: "#10B981",
    },
    {
      id: 4,
      bodyPart: "Kaki dan Lutut",
      status: "correct",
      feedback: "Kaki dalam posisi lurus dan stabil.",
      icon: "check-circle",
      color: "#10B981",
    },
  ]

  const prayerPositions = [
    { name: "Berdiri", active: false, completed: true },
    { name: "Rukuk", active: true, completed: false },
    { name: "Sujud", active: false, completed: false },
    { name: "Duduk", active: false, completed: false },
  ]

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  })

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar backgroundColor="#0D4C55" barStyle="light-content" />

        {/* Header */}
        <View style={styles.loadingHeader}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Deteksi Gerakan Salat AR</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Loading Content */}
        <View style={styles.loadingContent}>
          {/* AR Camera Preview Placeholder */}
          <View style={styles.cameraPlaceholder}>
            <Animated.View style={[styles.cameraIcon, { transform: [{ scale: pulseAnim }] }]}>
              <Icon name="videocam" size={60} color="#0D4C55" />
            </Animated.View>
            <Text style={styles.cameraPlaceholderText}>Menyiapkan Kamera AR</Text>
          </View>

          {/* Loading Animation */}
          <View style={styles.loadingAnimationContainer}>
            <Animated.View style={[styles.loadingSpinner, { transform: [{ rotate: spin }] }]}>
              <Icon name="refresh" size={40} color="#0D4C55" />
            </Animated.View>

            <Text style={styles.loadingTitle}>{loadingText}</Text>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <Animated.View
                  style={[
                    styles.progressFill,
                    {
                      width: progressAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ["0%", "100%"],
                      }),
                    },
                  ]}
                />
              </View>
              <Text style={styles.progressText}>{Math.round(loadingProgress)}%</Text>
            </View>

            {/* Loading Steps */}
            <View style={styles.loadingSteps}>
              <View style={styles.stepItem}>
                <Icon name="videocam" size={20} color={loadingProgress >= 20 ? "#10B981" : "#CCC"} />
                <Text style={[styles.stepText, loadingProgress >= 20 && styles.stepTextActive]}>Kamera</Text>
              </View>
              <View style={styles.stepItem}>
                <Icon name="view-in-ar" size={20} color={loadingProgress >= 40 ? "#10B981" : "#CCC"} />
                <Text style={[styles.stepText, loadingProgress >= 40 && styles.stepTextActive]}>AR</Text>
              </View>
              <View style={styles.stepItem}>
                <Icon name="accessibility" size={20} color={loadingProgress >= 60 ? "#10B981" : "#CCC"} />
                <Text style={[styles.stepText, loadingProgress >= 60 && styles.stepTextActive]}>Deteksi</Text>
              </View>
              <View style={styles.stepItem}>
                <Icon name="analytics" size={20} color={loadingProgress >= 80 ? "#10B981" : "#CCC"} />
                <Text style={[styles.stepText, loadingProgress >= 80 && styles.stepTextActive]}>Analisis</Text>
              </View>
              <View style={styles.stepItem}>
                <Icon name="done" size={20} color={loadingProgress >= 100 ? "#10B981" : "#CCC"} />
                <Text style={[styles.stepText, loadingProgress >= 100 && styles.stepTextActive]}>Selesai</Text>
              </View>
            </View>

            {/* Analysis Phase */}
            {isAnalyzing && (
              <View style={styles.analysisContainer}>
                <View style={styles.analysisIcon}>
                  <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
                    <Icon name="search" size={30} color="#FFFFFF" />
                  </Animated.View>
                </View>
                <Text style={styles.analysisText}>Menganalisis postur rukuk Anda...</Text>
                <View style={styles.analysisIndicators}>
                  <View style={styles.indicator} />
                  <View style={styles.indicator} />
                  <View style={styles.indicator} />
                </View>
              </View>
            )}
          </View>

          {/* Tips During Loading */}
          <View style={styles.loadingTips}>
            <Icon name="lightbulb-outline" size={20} color="#F59E0B" />
            <Text style={styles.tipsText}>
              Pastikan Anda berada di tempat yang cukup terang dan berdiri tegak menghadap kamera
            </Text>
          </View>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D4C55" barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Deteksi Gerakan Salat AR</Text>
        <TouchableOpacity style={styles.helpButton}>
          <Icon name="help-outline" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Camera/AR View */}
        <View style={styles.cameraContainer}>
          <Image
             source={require('./image/wrong.png')}
            style={styles.cameraView}
            resizeMode="cover"
          />

          {/* AR Overlay */}
          <View style={styles.arOverlay}>
            <View style={styles.positionIndicator}>
              <Text style={styles.positionText}>{currentPosition}</Text>
              <View style={styles.analysisStatus}>
                <Icon name="visibility" size={16} color="#FFFFFF" />
                <Text style={styles.analysisText}>Menganalisis...</Text>
              </View>
            </View>
          </View>

          {/* Score Display */}
          <View style={styles.scoreContainer}>
            <View style={styles.scoreCircle}>
              <Text style={styles.scoreNumber}>{overallScore}%</Text>
              <Text style={styles.scoreLabel}>Akurasi</Text>
            </View>
          </View>
        </View>

        {/* Prayer Position Progress */}
        <View style={styles.progressSection}>
          <Text style={styles.progressTitle}>Progress Gerakan Salat</Text>
          <View style={styles.progressContainer}>
            {prayerPositions.map((position, index) => (
              <View key={index} style={styles.progressItem}>
                <View
                  style={[
                    styles.progressDot,
                    position.completed && styles.completedDot,
                    position.active && styles.activeDot,
                  ]}
                >
                  {position.completed ? (
                    <Icon name="check" size={16} color="#FFFFFF" />
                  ) : position.active ? (
                    <Icon name="radio-button-checked" size={16} color="#FFFFFF" />
                  ) : (
                    <Icon name="radio-button-unchecked" size={16} color="#CCC" />
                  )}
                </View>
                <Text
                  style={[
                    styles.progressLabel,
                    position.active && styles.activeLabel,
                    position.completed && styles.completedLabel,
                  ]}
                >
                  {position.name}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Real-time Feedback */}
        <View style={styles.feedbackSection}>
          <View style={styles.feedbackHeader}>
            <Text style={styles.feedbackTitle}>Evaluasi Gerakan Rukuk</Text>
            <View style={styles.realTimeIndicator}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>Real-time</Text>
            </View>
          </View>

          <View style={styles.feedbackList}>
            {postureAnalysis.map((analysis) => (
              <View key={analysis.id} style={styles.feedbackItem}>
                <View style={[styles.feedbackIcon, { backgroundColor: analysis.color }]}>
                  <Icon name={analysis.icon} size={20} color="#FFFFFF" />
                </View>
                <View style={styles.feedbackContent}>
                  <Text style={styles.feedbackBodyPart}>{analysis.bodyPart}</Text>
                  <Text
                    style={[
                      styles.feedbackText,
                      analysis.status === "correct" ? styles.correctText : styles.incorrectText,
                    ]}
                  >
                    {analysis.feedback}
                  </Text>
                </View>
                <View style={styles.feedbackStatus}>
                  {analysis.status === "correct" ? (
                    <Icon name="check-circle" size={24} color="#10B981" />
                  ) : (
                    <Icon name="error" size={24} color="#F59E0B" />
                  )}
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Icon name="assessment" size={24} color="#0D4C55" />
            <Text style={styles.summaryTitle}>Ringkasan Evaluasi</Text>
          </View>
          <View style={styles.summaryStats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>2</Text>
              <Text style={styles.statLabel}>Perlu Perbaikan</Text>
              <Icon name="warning" size={16} color="#F59E0B" />
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>2</Text>
              <Text style={styles.statLabel}>Sudah Benar</Text>
              <Icon name="check-circle" size={16} color="#10B981" />
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.retryButton}>
            <Icon name="refresh" size={20} color="#FFFFFF" />
            <Text style={styles.retryButtonText}>Coba Lagi</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.nextButton}>
            <Text style={styles.nextButtonText}>Lanjut ke Sujud</Text>
            <Icon name="arrow-forward" size={20} color="#0D4C55" />
          </TouchableOpacity>
        </View>

        {/* Tips Section */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>💡 Tips Rukuk yang Benar</Text>
          <View style={styles.tipsList}>
            <Text style={styles.tipItem}>• Punggung lurus sejajar dengan lantai</Text>
            <Text style={styles.tipItem}>• Kepala sejajar dengan punggung</Text>
            <Text style={styles.tipItem}>• Tangan memegang lutut dengan kuat</Text>
            <Text style={styles.tipItem}>• Kaki tetap lurus dan stabil</Text>
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  // Loading Screen Styles
  loadingContainer: {
    flex: 1,
    backgroundColor: "#F8FFFE",
  },
  loadingHeader: {
    backgroundColor: "#0D4C55",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  placeholder: {
    width: 40,
  },
  loadingContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  cameraPlaceholder: {
    height: 200,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cameraIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#E8F5E8",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  cameraPlaceholderText: {
    fontSize: 16,
    color: "#0D4C55",
    fontWeight: "600",
  },
  loadingAnimationContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  loadingSpinner: {
    marginBottom: 20,
  },
  loadingTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 20,
    textAlign: "center",
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 30,
    width: "100%",
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#0D4C55",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D4C55",
    minWidth: 40,
  },
  loadingSteps: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 30,
  },
  stepItem: {
    alignItems: "center",
    gap: 8,
  },
  stepText: {
    fontSize: 12,
    color: "#CCC",
  },
  stepTextActive: {
    color: "#10B981",
    fontWeight: "600",
  },
  analysisContainer: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  analysisIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#0D4C55",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  analysisText: {
    fontSize: 16,
    color: "#0D4C55",
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 20,
  },
  analysisIndicators: {
    flexDirection: "row",
    gap: 8,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#0D4C55",
    opacity: 0.3,
  },
  loadingTips: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FEF3C7",
    borderRadius: 12,
    padding: 15,
    gap: 10,
    marginTop: 20,
  },
  tipsText: {
    flex: 1,
    fontSize: 14,
    color: "#92400E",
    lineHeight: 18,
  },

  // Main Screen Styles (existing)
  container: {
    flex: 1,
    backgroundColor: "#F8FFFE",
  },
  header: {
    backgroundColor: "#0D4C55",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  helpButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  content: {
    flex: 1,
  },
  cameraContainer: {
    height: 300,
    margin: 20,
    borderRadius: 20,
    overflow: "hidden",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  cameraView: {
    width: "100%",
    height: "100%",
  },
  arOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.1)",
  },
  positionIndicator: {
    position: "absolute",
    top: 20,
    left: 20,
    backgroundColor: "rgba(13,76,85,0.9)",
    borderRadius: 12,
    padding: 12,
  },
  positionText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  analysisStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  scoreContainer: {
    position: "absolute",
    top: 20,
    right: 20,
  },
  scoreCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(255,255,255,0.95)",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  scoreNumber: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  scoreLabel: {
    fontSize: 10,
    color: "#666",
  },
  progressSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 15,
  },
  progressItem: {
    alignItems: "center",
    flex: 1,
  },
  progressDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  completedDot: {
    backgroundColor: "#10B981",
  },
  activeDot: {
    backgroundColor: "#0D4C55",
  },
  progressLabel: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  activeLabel: {
    color: "#0D4C55",
    fontWeight: "600",
  },
  completedLabel: {
    color: "#10B981",
    fontWeight: "600",
  },
  feedbackSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  feedbackHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  feedbackTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  realTimeIndicator: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#DC2626",
  },
  liveText: {
    fontSize: 12,
    color: "#DC2626",
    fontWeight: "500",
  },
  feedbackList: {
    gap: 12,
  },
  feedbackItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  feedbackIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  feedbackContent: {
    flex: 1,
  },
  feedbackBodyPart: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 4,
  },
  feedbackText: {
    fontSize: 12,
    lineHeight: 16,
  },
  correctText: {
    color: "#10B981",
  },
  incorrectText: {
    color: "#F59E0B",
  },
  feedbackStatus: {
    marginLeft: 8,
  },
  summaryCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 15,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  summaryStats: {
    flexDirection: "row",
    alignItems: "center",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: "#E5E7EB",
    marginHorizontal: 20,
  },
  actionButtons: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 25,
  },
  retryButton: {
    flex: 1,
    backgroundColor: "#4C94A0",
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  retryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  nextButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    borderWidth: 2,
    borderColor: "#0D4C55",
  },
  nextButtonText: {
    color: "#0D4C55",
    fontSize: 16,
    fontWeight: "600",
  },
  tipsSection: {
    backgroundColor: "#FEF3C7",
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#92400E",
    marginBottom: 12,
  },
  tipsList: {
    gap: 6,
  },
  tipItem: {
    fontSize: 14,
    color: "#92400E",
    lineHeight: 18,
  },
  bottomSpacing: {
    height: 30,
  },
})

export default ARPrayerDetection
