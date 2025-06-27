"use client"

import { useState, useEffect, useRef } from "react"
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  Animated,
  Modal,
  ImageBackground,
} from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"

const { width, height } = Dimensions.get("window")

const QRTajwidScanner = ({ navigation }) => {
  const [currentPhase, setCurrentPhase] = useState("scanning") // scanning, analyzing, content
  const [scanProgress, setScanProgress] = useState(0)
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [scanText, setScanText] = useState("Memindai QR Code...")
  const [analysisText, setAnalysisText] = useState("Menganalisis mushaf...")
  const [selectedTajwid, setSelectedTajwid] = useState(null)
  const [audioPlaying, setAudioPlaying] = useState(false)
  const [audioSpeed, setAudioSpeed] = useState("normal") // slow, normal, fast
  const [fadeAnim, setFadeAnim] = useState(new Animated.Value(0))

  // Animation values
  const pulseAnim = new Animated.Value(1)
  const rotateAnim = new Animated.Value(0)
  const scanAnim = new Animated.Value(0)
  const analysisAnim = new Animated.Value(0)

  useEffect(() => {
    startScanSequence()

    // Fallback to show content after 10 seconds if animations fail
    const fallbackTimer = setTimeout(() => {
      if (currentPhase !== "content") {
        setCurrentPhase("content")
        setFadeAnim(new Animated.Value(1))
      }
    }, 10000)

    return () => clearTimeout(fallbackTimer)
  }, [])

  const startScanSequence = async () => {
    // Start animations
    startContinuousAnimations()

    // Phase 1: QR Scanning
    await startScanningPhase()

    // Phase 2: Analysis
    await startAnalysisPhase()

    // Phase 3: Content Display
    await startContentPhase()
  }

  const waveformHeights = useRef(
    Array.from({ length: 5 }, () => new Animated.Value(10))
  ).current
  

  const startContinuousAnimations = () => {
    // Pulse animation
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.3,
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
        duration: 3000,
        useNativeDriver: true,
      }),
    )
    rotateAnimation.start()
  }

  const startScanningPhase = async () => {
    const scanSteps = [
      { text: "Memindai QR Code...", duration: 1200 },
      { text: "Mendeteksi mushaf...", duration: 1000 },
      { text: "Mengidentifikasi ayat...", duration: 800 },
      { text: "Memuat data tajwid...", duration: 1000 },
    ]

    for (let i = 0; i < scanSteps.length; i++) {
      const step = scanSteps[i]
      setScanText(step.text)

      Animated.timing(scanAnim, {
        toValue: (i + 1) / scanSteps.length,
        duration: step.duration,
        useNativeDriver: false,
      }).start()

      setScanProgress(((i + 1) / scanSteps.length) * 100)
      await new Promise((resolve) => setTimeout(resolve, step.duration))
    }
  }

  const startAnalysisPhase = async () => {
    setCurrentPhase("analyzing")

    const analysisSteps = [
      { text: "Menganalisis mushaf...", duration: 1000 },
      { text: "Memproses hukum tajwid...", duration: 1200 },
      { text: "Menyiapkan audio pelafalan...", duration: 800 },
      { text: "Mengatur tampilan interaktif...", duration: 600 },
      { text: "Memuat penjelasan...", duration: 800 },
    ]

    for (let i = 0; i < analysisSteps.length; i++) {
      const step = analysisSteps[i]
      setAnalysisText(step.text)

      Animated.timing(analysisAnim, {
        toValue: (i + 1) / analysisSteps.length,
        duration: step.duration,
        useNativeDriver: false,
      }).start()

      setAnalysisProgress(((i + 1) / analysisSteps.length) * 100)
      await new Promise((resolve) => setTimeout(resolve, step.duration))
    }
  }

  const startContentPhase = async () => {
    setCurrentPhase("content")

    // Ensure content is visible immediately
    setFadeAnim(new Animated.Value(1))

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start()
  }
  // const audioTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const audioTimeoutRef = useRef(null)


  useEffect(() => {
    let animations: Animated.CompositeAnimation[] = []
  
    const animateWaveform = () => {
      if (!audioPlaying) return
  
      animations = waveformHeights.map((value) =>
        Animated.sequence([
          Animated.timing(value, {
            toValue: Math.random() * 25 + 15,
            duration: 300,
            useNativeDriver: false,
          }),
          Animated.timing(value, {
            toValue:10,
            duration: 300,
            useNativeDriver: false,
          }),
        ])
      )
  
      Animated.parallel(animations).start(() => {
        if (audioPlaying) animateWaveform()
      })
    }
  
    if (audioPlaying) {
      animateWaveform()
    }
  
    return () => {
      animations.forEach((a) => a.stop && a.stop())
    }
  }, [audioPlaying])
  
  

  const tajwidRules = [
    {
      id: 1,
      name: "Izhar Halqi",
      color: "#F59E0B",
      example: "لِلّٰهِ",
      description: "Izhar Halqi terjadi karena tanwin bertemu huruf 'ه', dibaca jelas tanpa dengung.",
      rule: "Tanwin atau nun sukun bertemu huruf halqi (ء، ه، ع، ح، غ، خ)",
    },
    {
      id: 2,
      name: "Idgham Maal Ghunnah",
      color: "#EF4444",
      example: "لَّهٗ",
      description: "Idgham Maal Ghunnah terjadi saat huruf 'ن' sukun bertemu 'ل', dibaca melebur dengan dengung.",
      rule: "Nun sukun atau tanwin bertemu huruf ي، ن، م، و",
    },
    {
      id: 3,
      name: "Qalqalah Sugra",
      color: "#10B981",
      example: "الْكِتٰبَ",
      description: "Qalqalah Sugra pada huruf 'ب' yang sukun, dibaca dengan bunyi memantul ringan.",
      rule: "Huruf qalqalah (ق، ط، ب، ج، د) dalam keadaan sukun",
    },
    {
      id: 4,
      name: "Mad Thabi'i",
      color: "#3B82F6",
      example: "عَبْدِهِ",
      description: "Mad Thabi'i pada huruf 'ي' yang dibaca panjang 2 harakat.",
      rule: "Huruf mad (ا، و، ي) yang tidak bertemu hamzah atau sukun",
    },
    {
      id: 5,
      name: "Ghunnah",
      color: "#8B5CF6",
      example: "الَّذِيْٓ",
      description: "Ghunnah pada huruf 'ن' yang ditasydidkan, dibaca dengan dengung.",
      rule: "Huruf nun atau mim yang bertasydid",
    },
  ]

  const arabicWords = [
    { text: "اَلْـحَمْدُ", tajwid: null },
    { text: "لِلّٰهِ", tajwid: "izhar", color: "#F59E0B" },
    { text: "الَّذِيْٓ", tajwid: "ghunnah", color: "#8B5CF6" },
    { text: "اَنْزَلَ", tajwid: null },
    { text: "عَلٰى", tajwid: null },
    { text: "عَبْدِهِ", tajwid: "mad", color: "#3B82F6" },
    { text: "الْكِتٰبَ", tajwid: "qalqalah", color: "#10B981" },
    { text: "وَلَمْ", tajwid: null },
    { text: "يَجْعَلْ", tajwid: null },
    { text: "لَّهٗ", tajwid: "idgham", color: "#EF4444" },
    { text: "عِوَجًا", tajwid: null },
  ]

  const handleTajwidPress = (tajwidType) => {
    const rule = tajwidRules.find((r) => r.name.toLowerCase().includes(tajwidType))
    setSelectedTajwid(rule)
  }

  const handleAudioPlay = () => {
    if (audioPlaying) {
      // Stop audio dan animasi
      setAudioPlaying(false)
      if (audioTimeoutRef.current) {
        clearTimeout(audioTimeoutRef.current)
        audioTimeoutRef.current = null
      }
    } else {
      // Play audio dan mulai animasi
      setAudioPlaying(true)
  
      // Set waktu berhenti otomatis 30 detik
      audioTimeoutRef.current = setTimeout(() => {
        setAudioPlaying(false)
      }, 30000)
    }
  }

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  })

  if (currentPhase === "scanning") {
    return (
      <View style={styles.scanningContainer}>
        <StatusBar backgroundColor="#0D4C55" barStyle="light-content" />

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>QR Scan Al-Qur'an Tajwid</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Scanning Content */}
        <ImageBackground source={require("./image/al-quran.png")} style={styles.scanningContent} resizeMode="cover">
        {/* <View style={styles.scanningContent}> */}
          {/* QR Scanner Animation */}
          <View style={styles.qrScannerContainer}>
            <View style={styles.qrScannerFrame}>
              <View style={styles.qrCorner} style={[styles.qrCorner, styles.qrCornerTopLeft]} />
              <View style={styles.qrCorner} style={[styles.qrCorner, styles.qrCornerTopRight]} />
              <View style={styles.qrCorner} style={[styles.qrCorner, styles.qrCornerBottomLeft]} />
              <View style={styles.qrCorner} style={[styles.qrCorner, styles.qrCornerBottomRight]} />

              {/* Scanning Line */}
              <Animated.View
                style={[
                  styles.scanningLine,
                  {
                    transform: [
                      {
                        translateY: scanAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [-100, 100],
                        }),
                      },
                    ],
                  },
                ]}
              />

              {/* QR Code Icon */}
              <Animated.View style={[styles.qrIcon, { transform: [{ scale: pulseAnim }] }]}>
                <Icon name="qr-code-scanner" size={60} color="#0D4C55" />
              </Animated.View>
            </View>
          </View>

          {/* Scanning Status */}
          <View style={styles.scanningStatus}>
            <Animated.View style={[styles.scanningSpinner, { transform: [{ rotate: spin }] }]}>
              <Icon name="refresh" size={32} color="#0D4C55" />
            </Animated.View>

            <Text style={styles.scanningTitle}>{scanText}</Text>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <Animated.View
                  style={[
                    styles.progressFill,
                    {
                      width: scanAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ["0%", "100%"],
                      }),
                    },
                  ]}
                />
              </View>
              <Text style={styles.progressText}>{Math.round(scanProgress)}%</Text>
            </View>
          </View>

          {/* Scanning Tips */}
          <View style={styles.scanningTips}>
            <Icon name="info-outline" size={20} color="#F59E0B" />
            <Text style={styles.tipsText}>Arahkan kamera ke QR code pada mushaf Al-Qur'an untuk memulai</Text>
          </View>
        {/* </View> */}
        </ImageBackground>
      </View>
    )
  }

  if (currentPhase === "analyzing") {
    return (
      <View style={styles.analyzingContainer}>
        <StatusBar backgroundColor="#0D4C55" barStyle="light-content" />

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Menganalisis Tajwid</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Analysis Content */}
        <View style={styles.analysisContent}>
          {/* Mushaf Preview */}
          <View style={styles.mushafPreview}>
            <View style={styles.mushafIcon}>
              <Icon name="menu-book" size={60} color="#0D4C55" />
            </View>
            <Text style={styles.mushafText}>Surah Al-Kahfi Ayat 1</Text>
            <Text style={styles.mushafSubtext}>Terdeteksi dari QR Code</Text>
          </View>

          {/* Analysis Progress */}
          <View style={styles.analysisProgressContainer}>
            <Animated.View style={[styles.analysisIcon, { transform: [{ scale: pulseAnim }] }]}>
              <Icon name="analytics" size={40} color="#FFFFFF" />
            </Animated.View>

            <Text style={styles.analysisTitle}>{analysisText}</Text>

            {/* Circular Progress */}
            <View style={styles.circularProgress}>
              <Animated.View
                style={[
                  styles.circularProgressFill,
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
              <Text style={styles.circularProgressText}>{Math.round(analysisProgress)}%</Text>
            </View>

            {/* Analysis Steps */}
            <View style={styles.analysisSteps}>
              {["Mushaf", "Tajwid", "Audio", "UI", "Selesai"].map((step, index) => (
                <View key={index} style={styles.analysisStepItem}>
                  <View
                    style={[
                      styles.analysisStepDot,
                      analysisProgress > (index / 5) * 100 && styles.analysisStepDotActive,
                    ]}
                  >
                    {analysisProgress > (index / 5) * 100 ? (
                      <Icon name="check" size={12} color="#FFFFFF" />
                    ) : (
                      <View style={styles.analysisStepDotInner} />
                    )}
                  </View>
                  <Text
                    style={[
                      styles.analysisStepLabel,
                      analysisProgress > (index / 5) * 100 && styles.analysisStepLabelActive,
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
      <StatusBar backgroundColor="#0D4C55" barStyle="light-content" />

      {/* Header */}
      <View style={styles.contentHeader}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>Surah Al-Kahfi</Text>
          <Text style={styles.headerSubtitle}>Ayat 1 • Tajwid Interaktif</Text>
        </View>
        <TouchableOpacity style={styles.bookmarkButton}>
          <Icon name="bookmark" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Verse Information */}
        {currentPhase === "content" && (
          <View style={[styles.verseInfo, { opacity: 1 }]}>
            <View style={styles.verseHeader}>
              <View style={styles.surahBadge}>
                <Icon name="menu-book" size={20} color="#FFFFFF" />
                <Text style={styles.surahBadgeText}>Al-Kahfi : 1</Text>
              </View>
              <View style={styles.verseNumber}>
                <Text style={styles.verseNumberText}>١</Text>
              </View>
            </View>
          </View>
        )}

        {/* Arabic Text with Tajwid */}
        <Animated.View style={[styles.arabicContainer, { opacity: fadeAnim }]}>
          <View style={styles.arabicTextContainer}>
            {arabicWords.map((word, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.arabicWord,
                  word.tajwid && { backgroundColor: word.color + "20" },
                  word.tajwid && { borderBottomWidth: 2, borderBottomColor: word.color },
                ]}
                onPress={() => word.tajwid && handleTajwidPress(word.tajwid)}
              >
                <Text style={[styles.arabicText, word.tajwid && { color: word.color }]}>{word.text}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Translation */}
          <View style={styles.translationContainer}>
            <Text style={styles.translationText}>
              "Segala puji bagi Allah yang telah menurunkan Kitab (Al-Qur'an) kepada hamba-Nya dan Dia tidak menjadikan
              padanya sesuatu yang bengkok."
            </Text>
          </View>
        </Animated.View>

        {/* Audio Controls */}
        <Animated.View style={[styles.audioControls, { opacity: fadeAnim }]}>
          <View style={styles.audioHeader}>
            <Icon name="volume-up" size={24} color="#0D4C55" />
            <Text style={styles.audioTitle}>Audio Pelafalan</Text>
          </View>

          <View style={styles.audioButtons}>
            <TouchableOpacity style={styles.playButton} onPress={handleAudioPlay}>
              <Icon name={audioPlaying ? "pause" : "play-arrow"} size={32} color="#FFFFFF" />
            </TouchableOpacity>

            <View style={styles.speedControls}>
              {["slow", "normal", "fast"].map((speed) => (
                <TouchableOpacity
                  key={speed}
                  style={[styles.speedButton, audioSpeed === speed && styles.speedButtonActive]}
                  onPress={() => setAudioSpeed(speed)}
                >
                  <Text style={[styles.speedButtonText, audioSpeed === speed && styles.speedButtonTextActive]}>
                    {speed === "slow" ? "Lambat" : speed === "normal" ? "Normal" : "Cepat"}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* {audioPlaying && (
            <View style={styles.audioWaveform}>
              <View style={styles.waveBar} />
              <View style={styles.waveBar} />
              <View style={styles.waveBar} />
              <View style={styles.waveBar} />
              <View style={styles.waveBar} />
            </View>
          )} */}
          {audioPlaying && (
            <View style={styles.audioWaveform}>
              {waveformHeights.map((height, index) => (
                <Animated.View key={index} style={[styles.waveBar, { height }]} />
              ))}
            </View>
          )}
        </Animated.View>

        {/* Tajwid Rules */}
        <Animated.View style={[styles.tajwidSection, { opacity: fadeAnim }]}>
          <Text style={styles.tajwidTitle}>🎨 Hukum Tajwid dalam Ayat</Text>
          <View style={styles.tajwidRulesContainer}>
            {tajwidRules.map((rule) => (
              <TouchableOpacity
                key={rule.id}
                style={[styles.tajwidRuleCard, { borderLeftColor: rule.color }]}
                onPress={() => setSelectedTajwid(rule)}
              >
                <View style={styles.tajwidRuleHeader}>
                  <View style={[styles.tajwidColorIndicator, { backgroundColor: rule.color }]} />
                  <Text style={styles.tajwidRuleName}>{rule.name}</Text>
                </View>
                <Text style={[styles.tajwidExample, { color: rule.color }]}>{rule.example}</Text>
                <Text style={styles.tajwidDescription}>{rule.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Practice Section */}
        <Animated.View style={[styles.practiceSection, { opacity: fadeAnim }]}>
          <Text style={styles.practiceTitle}>📚 Latihan Tajwid</Text>
          <View style={styles.practiceButtons}>
            <TouchableOpacity style={styles.practiceButton}>
              <Icon name="record-voice-over" size={24} color="#0D4C55" />
              <Text style={styles.practiceButtonText}>Latihan Baca</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.practiceButton}>
              <Icon name="quiz" size={24} color="#0D4C55" />
              <Text style={styles.practiceButtonText}>Kuis Tajwid</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Tajwid Detail Modal */}
      <Modal visible={selectedTajwid !== null} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedTajwid?.name}</Text>
              <TouchableOpacity onPress={() => setSelectedTajwid(null)}>
                <Icon name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <View style={styles.modalExample}>
                <Text style={styles.modalExampleLabel}>Contoh dalam ayat:</Text>
                <Text style={[styles.modalExampleText, { color: selectedTajwid?.color }]}>
                  {selectedTajwid?.example}
                </Text>
              </View>

              <View style={styles.modalRule}>
                <Text style={styles.modalRuleLabel}>Kaidah:</Text>
                <Text style={styles.modalRuleText}>{selectedTajwid?.rule}</Text>
              </View>

              <View style={styles.modalDescription}>
                <Text style={styles.modalDescriptionLabel}>Penjelasan:</Text>
                <Text style={styles.modalDescriptionText}>{selectedTajwid?.description}</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.modalCloseButton} onPress={() => setSelectedTajwid(null)}>
              <Text style={styles.modalCloseButtonText}>Tutup</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  // Scanning Styles
  scanningContainer: {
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
  scanningContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  qrScannerContainer: {
    height: 250,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
  },
  qrScannerFrame: {
    width: 200,
    height: 200,
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  qrCorner: {
    position: "absolute",
    width: 30,
    height: 30,
    borderColor: "#0D4C55",
    borderWidth: 3,
  },
  qrCornerTopLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  qrCornerTopRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  qrCornerBottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  qrCornerBottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  scanningLine: {
    position: "absolute",
    width: 180,
    height: 2,
    backgroundColor: "#10B981",
    opacity: 0.8,
  },
  qrIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  scanningStatus: {
    alignItems: "center",
    marginBottom: 40,
  },
  scanningSpinner: {
    marginBottom: 20,
  },
  scanningTitle: {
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
  scanningTips: {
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

  // Analyzing Styles
  analyzingContainer: {
    flex: 1,
    backgroundColor: "#E8F5E8",
  },
  analysisContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  mushafPreview: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    marginBottom: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  mushafIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#E8F5E8",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  mushafText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 5,
  },
  mushafSubtext: {
    fontSize: 14,
    color: "#666",
  },
  analysisProgressContainer: {
    alignItems: "center",
  },
  analysisIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#0D4C55",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  analysisTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 30,
    textAlign: "center",
  },
  circularProgress: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  circularProgressFill: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 4,
    borderColor: "#10B981",
    borderTopColor: "transparent",
  },
  circularProgressText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  analysisSteps: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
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

  // Content Styles
  container: {
    flex: 1,
    backgroundColor: "#E8F5E8",
  },
  contentHeader: {
    backgroundColor: "#0D4C55",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerInfo: {
    flex: 1,
    alignItems: "center",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#FFFFFF",
    opacity: 0.8,
  },
  bookmarkButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  content: {
    flex: 1,
  },
  verseInfo: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    margin: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  verseHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  surahBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0D4C55",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  surahBadgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  verseNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E8F5E8",
    justifyContent: "center",
    alignItems: "center",
  },
  verseNumberText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  arabicContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 25,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  arabicTextContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    gap: 8,
  },
  arabicWord: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  arabicText: {
    fontSize: 24,
    fontFamily: "serif",
    color: "#0D4C55",
    textAlign: "center",
  },
  translationContainer: {
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingTop: 15,
  },
  translationText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
    textAlign: "center",
    fontStyle: "italic",
  },
  audioControls: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  audioHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 15,
  },
  audioTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  audioButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  playButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#10B981",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  speedControls: {
    flex: 1,
    flexDirection: "row",
    gap: 8,
  },
  speedButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
  },
  speedButtonActive: {
    backgroundColor: "#0D4C55",
  },
  speedButtonText: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
  speedButtonTextActive: {
    color: "#FFFFFF",
  },
  // audioWaveform: {
  //   flexDirection: "row",
  //   justifyContent: "center",
  //   alignItems: "end",
  //   gap: 3,
  //   marginTop: 15,
  //   height: 30,
  // },
  // waveBar: {
  //   width: 4,
  //   backgroundColor: "#10B981",
  //   borderRadius: 2,
  //   height: 20,
  // },
  audioWaveform: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    gap: 4,
    height: 30,
    marginTop: 10,
  },
  
  waveBar: {
    width: 4,
    backgroundColor: "#10B981",
    borderRadius: 2,
    marginHorizontal: 2,
  },
  tajwidSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tajwidTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 15,
  },
  tajwidRulesContainer: {
    gap: 12,
  },
  tajwidRuleCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    borderLeftWidth: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tajwidRuleHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },
  tajwidColorIndicator: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  tajwidRuleName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  tajwidExample: {
    fontSize: 18,
    fontFamily: "serif",
    marginBottom: 5,
    textAlign: "right",
  },
  tajwidDescription: {
    fontSize: 12,
    color: "#666",
    lineHeight: 16,
  },
  practiceSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  practiceTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 15,
  },
  practiceButtons: {
    flexDirection: "row",
    gap: 12,
  },
  practiceButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
    gap: 8,
    borderWidth: 2,
    borderColor: "#0D4C55",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  practiceButtonText: {
    fontSize: 12,
    color: "#0D4C55",
    fontWeight: "600",
  },
  bottomSpacing: {
    height: 30,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    width: "100%",
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  modalBody: {
    marginBottom: 20,
  },
  modalExample: {
    marginBottom: 15,
  },
  modalExampleLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0D4C55",
    marginBottom: 5,
  },
  modalExampleText: {
    fontSize: 20,
    fontFamily: "serif",
    textAlign: "right",
  },
  modalRule: {
    marginBottom: 15,
  },
  modalRuleLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0D4C55",
    marginBottom: 5,
  },
  modalRuleText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 18,
  },
  modalDescription: {
    marginBottom: 15,
  },
  modalDescriptionLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0D4C55",
    marginBottom: 5,
  },
  modalDescriptionText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 18,
  },
  modalCloseButton: {
    backgroundColor: "#0D4C55",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  modalCloseButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
})

export default QRTajwidScanner
