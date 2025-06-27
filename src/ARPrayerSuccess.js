"use client"

import { useState, useEffect, useRef } from "react"
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Image,
  Animated,
  StyleSheet,
} from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"
import { useCameraDevices } from "react-native-vision-camera"
import Video from "react-native-video"

const { width, height } = Dimensions.get("window")

const ARPrayerSuccess = ({ navigation }) => {
  const [currentPhase, setCurrentPhase] = useState("loading") // loading, analyzing, success
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [loadingText, setLoadingText] = useState("Memulai kamera...")
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [analysisText, setAnalysisText] = useState("Menganalisis postur...")
  const [countdown, setCountdown] = useState(3)
  const [detectedPoints, setDetectedPoints] = useState([])
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [videoPaused, setVideoPaused] = useState(false)
  const [videoCurrentTime, setVideoCurrentTime] = useState(0)
  const [videoDuration, setVideoDuration] = useState(0)

  const videoRef = useRef(null)

  // Animation values
  const pulseAnim = new Animated.Value(1)
  const rotateAnim = new Animated.Value(0)
  const progressAnim = new Animated.Value(0)
  const analysisAnim = new Animated.Value(0)
  const successAnim = new Animated.Value(0)
  const scaleAnim = new Animated.Value(0)
  const fadeAnim = new Animated.Value(0)

  const devices = useCameraDevices()
  const device = devices.back
  const [hasPermission, setHasPermission] = useState(false)

  useEffect(() => {
    startCompleteSequence()
  }, [])

  useEffect(() => {
    if (currentPhase === "success" && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [currentPhase, countdown])

  const startCompleteSequence = async () => {
    // Start animations
    startContinuousAnimations()

    // Phase 1: Initial Loading (with video)
    await startLoadingPhase()

    // Phase 2: Analysis
    await startAnalysisPhase()

    // Phase 3: Success
    await startSuccessPhase()
  }

  const startContinuousAnimations = () => {
    // Pulse animation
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

    // Rotation animation
    const rotateAnimation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      }),
    )
    rotateAnimation.start()
  }

  const startLoadingPhase = async () => {
    const loadingSteps = [
      { text: "Memulai kamera...", duration: 1000 },
      { text: "Mengaktifkan AR...", duration: 1200 },
      { text: "Mendeteksi postur tubuh...", duration: 1500 },
      { text: "Memproses data...", duration: 800 },
    ]

    for (let i = 0; i < loadingSteps.length; i++) {
      const step = loadingSteps[i]
      setLoadingText(step.text)

      Animated.timing(progressAnim, {
        toValue: (i + 1) / loadingSteps.length,
        duration: step.duration,
        useNativeDriver: false,
      }).start()

      setLoadingProgress(((i + 1) / loadingSteps.length) * 100)
      await new Promise((resolve) => setTimeout(resolve, step.duration))
    }
  }

  const startAnalysisPhase = async () => {
    setCurrentPhase("analyzing")

    const analysisSteps = [
      { text: "Menganalisis postur rukuk...", bodyPart: "posture", duration: 1000 },
      { text: "Mendeteksi punggung...", bodyPart: "back", duration: 800 },
      { text: "Memeriksa kepala...", bodyPart: "head", duration: 700 },
      { text: "Validasi tangan...", bodyPart: "hands", duration: 600 },
      { text: "Konfirmasi kaki...", bodyPart: "legs", duration: 500 },
      { text: "Menghitung akurasi...", bodyPart: "accuracy", duration: 800 },
    ]

    for (let i = 0; i < analysisSteps.length; i++) {
      const step = analysisSteps[i]
      setAnalysisText(step.text)

      // Add detected points progressively
      if (step.bodyPart === "back") {
        setDetectedPoints((prev) => [...prev, "shoulder", "hip"])
      } else if (step.bodyPart === "hands") {
        setDetectedPoints((prev) => [...prev, "hands"])
      } else if (step.bodyPart === "legs") {
        setDetectedPoints((prev) => [...prev, "knee"])
      }

      Animated.timing(analysisAnim, {
        toValue: (i + 1) / analysisSteps.length,
        duration: step.duration,
        useNativeDriver: false,
      }).start()

      setAnalysisProgress(((i + 1) / analysisSteps.length) * 100)
      await new Promise((resolve) => setTimeout(resolve, step.duration))
    }
  }

  const startSuccessPhase = async () => {
    setCurrentPhase("success")

    // Success animations
    Animated.sequence([
      Animated.timing(successAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start()
  }

  // Video event handlers
  const onVideoLoad = (data) => {
    setVideoDuration(data.duration)
    setIsVideoPlaying(true)
  }

  const onVideoProgress = (data) => {
    setVideoCurrentTime(data.currentTime)
  }

  const onVideoEnd = () => {
    setIsVideoPlaying(false)
    // Auto proceed to analysis after video ends
    setTimeout(() => {
      setCurrentPhase("analyzing")
    }, 1000)
  }

  const toggleVideoPlayback = () => {
    setVideoPaused(!videoPaused)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const correctPostureChecks = [
    {
      id: 1,
      check: "Punggung lurus sejajar lantai",
      status: "correct",
      icon: "check-circle",
      score: 98,
      feedback: "Posisi punggung sempurna! Sudah lurus dan sejajar dengan lantai.",
      improvement: null,
    },
    {
      id: 2,
      check: "Kepala segaris dengan punggung",
      status: "correct",
      icon: "check-circle",
      score: 95,
      feedback: "Kepala dalam posisi ideal, sejajar dengan punggung.",
      improvement: null,
    },
    {
      id: 3,
      check: "Tangan memegang lutut dengan kuat",
      status: "correct",
      icon: "check-circle",
      score: 100,
      feedback: "Posisi tangan sangat baik, memegang lutut dengan sempurna.",
      improvement: null,
    },
    {
      id: 4,
      check: "Kaki lurus dan stabil",
      status: "correct",
      icon: "check-circle",
      score: 97,
      feedback: "Kaki dalam posisi stabil dan lurus, sangat baik!",
      improvement: null,
    },
  ]

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  })

  if (currentPhase === "loading") {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar backgroundColor="#0D4C55" barStyle="light-content" />

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Deteksi Gerakan Salat AR</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Video Content */}
        <View style={styles.loadingContent}>
          {/* Video Player Container */}
          <View style={styles.videoContainer}>
            <Video
              ref={videoRef}
              source={{ uri: "https://www.youtube.com/watch?v=da4Xw2Kr79w" }} // Replace with your video URL
              style={styles.videoPlayer}
              resizeMode="cover"
              paused={videoPaused}
              onLoad={onVideoLoad}
              onProgress={onVideoProgress}
              onEnd={onVideoEnd}
              onError={(error) => console.log("Video Error:", error)}
            />

            {/* Video Overlay Controls */}
            <View style={styles.videoOverlay}>
              {/* Play/Pause Button */}
              <TouchableOpacity style={styles.playPauseButton} onPress={toggleVideoPlayback}>
                <Animated.View style={[styles.playPauseIcon, { transform: [{ scale: pulseAnim }] }]}>
                  <Icon name={videoPaused ? "play-arrow" : "pause"} size={40} color="#FFFFFF" />
                </Animated.View>
              </TouchableOpacity>

              {/* Video Progress Bar */}
              <View style={styles.videoProgressContainer}>
                <View style={styles.videoProgressBar}>
                  <View style={[styles.videoProgressFill, { width: `${(videoCurrentTime / videoDuration) * 100}%` }]} />
                </View>
                <Text style={styles.videoTimeText}>
                  {formatTime(videoCurrentTime)} / {formatTime(videoDuration)}
                </Text>
              </View>

              {/* Video Title */}
              <View style={styles.videoTitleContainer}>
                <Text style={styles.videoTitle}>Tutorial Gerakan Rukuk yang Benar</Text>
                <Text style={styles.videoSubtitle}>Pelajari postur rukuk sesuai sunnah</Text>
              </View>
            </View>

            {/* Loading Indicator */}
            {!isVideoPlaying && (
              <View style={styles.videoLoadingOverlay}>
                <Animated.View style={[styles.loadingSpinner, { transform: [{ rotate: spin }] }]}>
                  <Icon name="refresh" size={30} color="#FFFFFF" />
                </Animated.View>
                <Text style={styles.videoLoadingText}>Memuat video...</Text>
              </View>
            )}
          </View>

          {/* Video Instructions */}
          <View style={styles.videoInstructions}>
            <View style={styles.instructionItem}>
              <Icon name="play-circle-filled" size={20} color="#10B981" />
              <Text style={styles.instructionText}>Tonton video tutorial gerakan rukuk</Text>
            </View>
            <View style={styles.instructionItem}>
              <Icon name="visibility" size={20} color="#10B981" />
              <Text style={styles.instructionText}>Perhatikan posisi punggung, kepala, dan tangan</Text>
            </View>
            <View style={styles.instructionItem}>
              <Icon name="school" size={20} color="#10B981" />
              <Text style={styles.instructionText}>Praktikkan gerakan sesuai contoh</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.videoActionButtons}>
            <TouchableOpacity style={styles.skipButton} onPress={() => setCurrentPhase("analyzing")}>
              <Icon name="skip-next" size={20} color="#666" />
              <Text style={styles.skipButtonText}>Lewati Tutorial</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.continueButton} onPress={() => setCurrentPhase("analyzing")}>
              <Icon name="arrow-forward" size={20} color="#FFFFFF" />
              <Text style={styles.continueButtonText}>Lanjut Praktik</Text>
            </TouchableOpacity>
          </View>

          {/* Tips During Video */}
          <View style={styles.loadingTips}>
            <Icon name="lightbulb-outline" size={20} color="#F59E0B" />
            <Text style={styles.tipsText}>
              Setelah menonton tutorial, Anda akan dipandu untuk mempraktikkan gerakan rukuk dengan deteksi AR
            </Text>
          </View>
        </View>
      </View>
    )
  }

  if (currentPhase === "analyzing") {
    return (
      <View style={styles.analysisContainer}>
        <StatusBar backgroundColor="#0D4C55" barStyle="light-content" />

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Menganalisis Gerakan Rukuk</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Analysis Content */}
        <View style={styles.analysisContent}>
          {/* Camera with Analysis Overlay */}
          <View style={styles.analysisCameraContainer}>
            <Image source={require("./image/correctr.png")} style={styles.analysisImage} resizeMode="cover" />

            {/* Analysis Overlay */}
            <View style={styles.analysisOverlay}>
              {/* Scanning Grid */}
              <View style={styles.scanningGrid}>
                <View style={styles.gridLine} />
                <View style={[styles.gridLine, styles.gridLineVertical]} />
              </View>

              {/* Detection Points */}
              <View style={styles.detectionPoints}>
                {detectedPoints.includes("shoulder") && (
                  <Animated.View style={[styles.detectionPoint, styles.shoulderPoint, { opacity: fadeAnim }]}>
                    <View style={styles.pointRing} />
                    <View style={styles.pointCenter} />
                  </Animated.View>
                )}
                {detectedPoints.includes("hip") && (
                  <Animated.View style={[styles.detectionPoint, styles.hipPoint, { opacity: fadeAnim }]}>
                    <View style={styles.pointRing} />
                    <View style={styles.pointCenter} />
                  </Animated.View>
                )}
                {detectedPoints.includes("hands") && (
                  <Animated.View style={[styles.detectionPoint, styles.handsPoint, { opacity: fadeAnim }]}>
                    <View style={styles.pointRing} />
                    <View style={styles.pointCenter} />
                  </Animated.View>
                )}
                {detectedPoints.includes("knee") && (
                  <Animated.View style={[styles.detectionPoint, styles.kneePoint, { opacity: fadeAnim }]}>
                    <View style={styles.pointRing} />
                    <View style={styles.pointCenter} />
                  </Animated.View>
                )}
              </View>

              {/* Analysis Progress */}
              <View style={styles.analysisProgressContainer}>
                <View style={styles.analysisProgressCircle}>
                  <Animated.View
                    style={[
                      styles.analysisProgressFill,
                      {
                        transform: [
                          {
                            rotate: analysisAnim.interpolate({
                              inputRange: [0, 1],
                              outputRange: ["0deg", "360deg"],
                            }),
                          },
                        ],
                      },
                    ]}
                  />
                  <Text style={styles.analysisProgressText}>{Math.round(analysisProgress)}%</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Analysis Status */}
          <View style={styles.analysisStatusCard}>
            <View style={styles.analysisStatusHeader}>
              <Animated.View style={[styles.analysisIcon, { transform: [{ scale: pulseAnim }] }]}>
                <Icon name="search" size={24} color="#FFFFFF" />
              </Animated.View>
              <View style={styles.analysisStatusText}>
                <Text style={styles.analysisStatusTitle}>Analisis Real-time</Text>
                <Text style={styles.analysisStatusSubtitle}>{analysisText}</Text>
              </View>
              <View style={styles.liveIndicator}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE</Text>
              </View>
            </View>

            {/* Analysis Steps */}
            <View style={styles.analysisStepsContainer}>
              {["Postur", "Punggung", "Kepala", "Tangan", "Kaki", "Akurasi"].map((step, index) => (
                <View key={index} style={styles.analysisStepItem}>
                  <View
                    style={[
                      styles.analysisStepDot,
                      analysisProgress > (index / 6) * 100 && styles.analysisStepDotActive,
                    ]}
                  >
                    {analysisProgress > (index / 6) * 100 ? (
                      <Icon name="check" size={12} color="#FFFFFF" />
                    ) : (
                      <View style={styles.analysisStepDotInner} />
                    )}
                  </View>
                  <Text
                    style={[
                      styles.analysisStepLabel,
                      analysisProgress > (index / 6) * 100 && styles.analysisStepLabelActive,
                    ]}
                  >
                    {step}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#10B981" barStyle="light-content" />

      {/* Success Header */}
      <View style={styles.successHeader}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>🎉 Rukuk Sempurna!</Text>
        <TouchableOpacity style={styles.shareButton}>
          <Icon name="share" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Success Camera View */}
        <View style={styles.successCameraContainer}>
          <Image source={require("./image/correctr.png")} style={styles.successCameraView} resizeMode="cover" />

          {/* Success Overlay */}
          <View style={styles.successOverlay}>
            {/* Green outline effect */}
            <View style={styles.greenOutline} />
          </View>
        </View>

        {/* Enhanced Posture Checklist */}
        <View style={styles.checklistSection}>
          <Text style={styles.checklistTitle}>📋 Evaluasi Detail Postur</Text>
        </View>

        {/* Enhanced Achievement Card */}
        <View style={styles.enhancedAchievementCard}>
          <View style={styles.achievementCardHeader}>
            <View style={styles.achievementBadge}>
              <Icon name="star" size={28} color="#F59E0B" />
            </View>
            <View style={styles.achievementInfo}>
              <Text style={styles.achievementTitle}>🏆 Pencapaian Baru Terbuka!</Text>
              <Text style={styles.achievementSubtitle}>Master Rukuk - Tingkat Sempurna</Text>
            </View>
          </View>

          <Text style={styles.achievementText}>
            Alhamdulillah! Anda telah menguasai gerakan rukuk dengan sempurna. Konsistensi dan ketelitian Anda dalam
            beribadah sangat menginspirasi.
          </Text>

          <View style={styles.achievementRewards}>
            <View style={styles.rewardItem}>
              <Icon name="stars" size={20} color="#F59E0B" />
              <Text style={styles.rewardText}>+100 Poin</Text>
            </View>
            <View style={styles.rewardItem}>
              <Icon name="emoji-events" size={20} color="#10B981" />
              <Text style={styles.rewardText}>Lencana Emas</Text>
            </View>
            <View style={styles.rewardItem}>
              <Icon name="trending-up" size={20} color="#3B82F6" />
              <Text style={styles.rewardText}>Level Up!</Text>
            </View>
          </View>
        </View>

        {/* Enhanced Action Buttons */}
        <View style={styles.enhancedActionButtons}>
          <TouchableOpacity style={styles.primaryActionButton}>
            <Icon name="arrow-forward" size={20} color="#FFFFFF" />
            <Text style={styles.primaryActionText}>Lanjut ke Sujud</Text>
            <View style={styles.actionButtonBadge}>
              <Text style={styles.actionButtonBadgeText}>2/4</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.secondaryActions}>
            <TouchableOpacity style={styles.secondaryActionButton}>
              <Icon name="refresh" size={20} color="#10B981" />
              <Text style={styles.secondaryActionText}>Ulangi</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryActionButton}>
              <Icon name="bookmark" size={20} color="#10B981" />
              <Text style={styles.secondaryActionText}>Simpan</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Enhanced Tips Section */}
        <View style={styles.enhancedTipsSection}>
          <View style={styles.tipsHeader}>
            <Icon name="lightbulb-outline" size={24} color="#166534" />
            <Text style={styles.tipsTitle}>💡 Tips Mempertahankan Rukuk Sempurna</Text>
          </View>
          <View style={styles.tipsList}>
            <View style={styles.tipItem}>
              <Icon name="check-circle" size={16} color="#10B981" />
              <Text style={styles.tipText}>Jaga punggung tetap lurus dan rileks, sejajar dengan lantai</Text>
            </View>
            <View style={styles.tipItem}>
              <Icon name="check-circle" size={16} color="#10B981" />
              <Text style={styles.tipText}>Pandangan ke arah tempat sujud dengan kepala sejajar punggung</Text>
            </View>
            <View style={styles.tipItem}>
              <Icon name="check-circle" size={16} color="#10B981" />
              <Text style={styles.tipText}>Ucapkan "Subhana Rabbiyal Adhim" minimal 3 kali dengan khusyuk</Text>
            </View>
            <View style={styles.tipItem}>
              <Icon name="check-circle" size={16} color="#10B981" />
              <Text style={styles.tipText}>Tahan posisi rukuk minimal 3 detik untuk ketenangan</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  // Loading Styles
  loadingContainer: {
    flex: 1,
    backgroundColor: "#E8F5E8",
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
  placeholder: {
    width: 40,
  },
  loadingContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  // Video Styles
  videoContainer: {
    height: 250,
    backgroundColor: "#000000",
    borderRadius: 20,
    overflow: "hidden",
    position: "relative",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  videoPlayer: {
    width: "100%",
    height: "100%",
  },
  videoOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "space-between",
    padding: 15,
  },
  playPauseButton: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -25 }, { translateY: -25 }],
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  playPauseIcon: {
    justifyContent: "center",
    alignItems: "center",
  },
  videoProgressContainer: {
    position: "absolute",
    bottom: 15,
    left: 15,
    right: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  videoProgressBar: {
    flex: 1,
    height: 4,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
    overflow: "hidden",
  },
  videoProgressFill: {
    height: "100%",
    backgroundColor: "#10B981",
    borderRadius: 2,
  },
  videoTimeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
    minWidth: 80,
    textAlign: "right",
  },
  videoTitleContainer: {
    position: "absolute",
    top: 15,
    left: 15,
    right: 15,
  },
  videoTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  videoSubtitle: {
    color: "#FFFFFF",
    fontSize: 12,
    opacity: 0.9,
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  videoLoadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingSpinner: {
    marginBottom: 10,
  },
  videoLoadingText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  videoInstructions: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  instructionItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    color: "#0D4C55",
    lineHeight: 18,
  },
  videoActionButtons: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  skipButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#FFFFFF",
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  skipButtonText: {
    color: "#666",
    fontSize: 14,
    fontWeight: "600",
  },
  continueButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#10B981",
    paddingVertical: 14,
    borderRadius: 12,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  loadingTips: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FEF3C7",
    borderRadius: 12,
    padding: 15,
    gap: 10,
  },
  tipsText: {
    flex: 1,
    fontSize: 14,
    color: "#92400E",
    lineHeight: 18,
  },

  // Analysis Styles
  analysisContainer: {
    flex: 1,
    backgroundColor: "#E8F5E8",
  },
  analysisContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  analysisCameraContainer: {
    height: 300,
    borderRadius: 20,
    overflow: "hidden",
    position: "relative",
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  analysisImage: {
    width: "100%",
    height: "100%",
  },
  analysisOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(13,76,85,0.1)",
  },
  scanningGrid: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gridLine: {
    position: "absolute",
    top: "50%",
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: "#0D4C55",
    opacity: 0.6,
  },
  gridLineVertical: {
    top: 0,
    bottom: 0,
    left: "50%",
    width: 1,
    height: "100%",
  },
  detectionPoints: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  detectionPoint: {
    position: "absolute",
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  pointRing: {
    position: "absolute",
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#10B981",
  },
  pointCenter: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#10B981",
  },
  shoulderPoint: {
    top: "25%",
    left: "45%",
  },
  hipPoint: {
    top: "50%",
    left: "40%",
  },
  handsPoint: {
    top: "65%",
    left: "30%",
  },
  kneePoint: {
    top: "75%",
    left: "35%",
  },
  analysisProgressContainer: {
    position: "absolute",
    top: 20,
    right: 20,
  },
  analysisProgressCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.9)",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  analysisProgressFill: {
    position: "absolute",
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 3,
    borderColor: "#10B981",
    borderTopColor: "transparent",
  },
  analysisProgressText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  analysisStatusCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  analysisStatusHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 20,
  },
  analysisIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#0D4C55",
    justifyContent: "center",
    alignItems: "center",
  },
  analysisStatusText: {
    flex: 1,
  },
  analysisStatusTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 4,
  },
  analysisStatusSubtitle: {
    fontSize: 14,
    color: "#666",
  },
  liveIndicator: {
    alignItems: "center",
    gap: 4,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#DC2626",
  },
  liveText: {
    fontSize: 10,
    color: "#DC2626",
    fontWeight: "bold",
  },
  analysisStepsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  analysisStepItem: {
    alignItems: "center",
    gap: 8,
  },
  analysisStepDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
  },
  analysisStepDotActive: {
    backgroundColor: "#10B981",
  },
  analysisStepDotInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#CCC",
  },
  analysisStepLabel: {
    fontSize: 10,
    color: "#666",
  },
  analysisStepLabelActive: {
    color: "#10B981",
    fontWeight: "600",
  },

  // Success Styles
  container: {
    flex: 1,
    backgroundColor: "#E8F5E8",
  },
  successHeader: {
    backgroundColor: "#10B981",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  shareButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  content: {
    flex: 1,
    backgroundColor: "#E8F5E8",
  },
  successCameraContainer: {
    height: 300,
    margin: 20,
    borderRadius: 20,
    overflow: "hidden",
    position: "relative",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  successCameraView: {
    width: "100%",
    height: "100%",
  },
  successOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  greenOutline: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: 3,
    borderColor: "#10B981",
    borderRadius: 17,
  },
  checklistSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  checklistTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 15,
  },
  enhancedAchievementCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 25,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: "#F59E0B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  achievementCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 15,
  },
  achievementBadge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#FEF3C7",
    justifyContent: "center",
    alignItems: "center",
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#F59E0B",
    marginBottom: 4,
  },
  achievementSubtitle: {
    fontSize: 14,
    color: "#666",
  },
  achievementText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
    lineHeight: 20,
  },
  achievementRewards: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  rewardItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#E8F5E8",
    paddingVertical: 12,
    borderRadius: 12,
    marginHorizontal: 4,
  },
  rewardText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#0D4C55",
  },
  enhancedActionButtons: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  primaryActionButton: {
    backgroundColor: "#10B981",
    borderRadius: 15,
    paddingVertical: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
    position: "relative",
  },
  primaryActionText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  actionButtonBadge: {
    position: "absolute",
    right: 15,
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  actionButtonBadgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  secondaryActions: {
    flexDirection: "row",
    gap: 12,
  },
  secondaryActionButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    borderWidth: 2,
    borderColor: "#10B981",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  secondaryActionText: {
    color: "#10B981",
    fontSize: 14,
    fontWeight: "600",
  },
  enhancedTipsSection: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#10B981",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tipsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 15,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  tipsList: {
    gap: 12,
  },
  tipItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: "#0D4C55",
    lineHeight: 18,
  },
  bottomSpacing: {
    height: 30,
  },
})

export default ARPrayerSuccess
