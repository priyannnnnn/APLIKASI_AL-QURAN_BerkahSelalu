"use client"

import { useState, useRef, useEffect } from "react"
import { View, Text, TouchableOpacity, Dimensions, Animated, ScrollView, StyleSheet } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"

const { width, height } = Dimensions.get("window")

// Simulasi analisis bacaan Surah Al-Fatihah
const analyzePrayerRecitation = (duration, pronunciation) => {
  const errors = []
  let isCorrect = true

  // Cek Mad Thobi'i pada "Alhamdulillahi"
  if (pronunciation.includes("alhamdulillahi") && !pronunciation.includes("alhamdulillaahi")) {
    errors.push({
      type: "Mad Thobi'i",
      description: "Mad pada 'Alhamdulillaahi' kurang panjang",
      correction: "Panjangkan bacaan 'laa' dalam 'Alhamdulillaahi' selama 2 harakat",
    })
    isCorrect = false
  }

  // Cek Qalqalah pada "Rabbil"
  if (pronunciation.includes("rabbil") && !pronunciation.includes("rabbil-qalqalah")) {
    errors.push({
      type: "Qalqalah Sughra",
      description: "Huruf 'ba' dalam 'Rabbil' perlu qalqalah",
      correction: "Bunyikan huruf 'ba' dengan pantulan ringan: 'Rab-bil'",
    })
    isCorrect = false
  }

  // Cek durasi keseluruhan
  if (duration < 15.0) {
    errors.push({
      type: "Kecepatan Bacaan",
      description: "Bacaan terlalu cepat, kurang tartil",
      correction: "Bacalah dengan lebih pelan dan tartil, minimal 15-20 detik",
    })
    isCorrect = false
  }

  // Cek Idghom pada "min rabbil"
  if (pronunciation.includes("min rabbil") && !pronunciation.includes("mir-rabbil")) {
    errors.push({
      type: "Idghom Bighunnah",
      description: "Nun pada 'min' harus diidghomkan ke 'ra'",
      correction: "Bacalah 'mir-rabbil' dengan dengung, bukan 'min rabbil'",
    })
    isCorrect = false
  }

  return { isCorrect, errors }
}

// Simulasi speech recognition untuk Surah Al-Fatihah
const simulatePrayerSpeechRecognition = (recordingDuration, testCase = "wrong") => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (testCase === "correct") {
        resolve({
          text: "alhamdulillaahi rabbil aalamiin ar-rahmaanir rahiim maaliki yaumiddiin iyyaaka na'budu wa iyyaaka nasta'iin ihdinash shiraathal mustaqiim shiraathal ladziina an'amta alaihim ghairil maghduubi alaihim wa ladh-dhaallin",
          pronunciation:
            "alhamdulillaahi rabbil-qalqalah aalamiin ar-rahmaanir rahiim maaliki yaumiddiin iyyaaka na'budu wa iyyaaka nasta'iin ihdinash shiraathal mustaqiim shiraathal ladziina an'amta alaihim ghairil maghduubi alaihim wa ladh-dhaallin",
          duration: recordingDuration,
          confidence: 0.97,
        })
      } else {
        resolve({
          text: "alhamdulillahi rabbil alamiin ar-rahmanir rahim maliki yaumiddin iyyaka na'budu wa iyyaka nasta'in ihdinash shiratal mustaqim shiratal ladzina an'amta alaihim ghairil maghdubi alaihim wa lad-dhallin",
          pronunciation:
            "alhamdulillahi rabbil alamiin ar-rahmanir rahim maliki yaumiddin iyyaka na'budu wa iyyaka nasta'in ihdinash shiratal mustaqim shiratal ladzina an'amta alaihim ghairil maghdubi alaihim wa lad-dhallin",
          duration: recordingDuration,
          confidence: 0.84,
        })
      }
    }, 2000) // Simulasi processing time lebih lama untuk Al-Fatihah
  })
}

export default function PrayerVoiceRecognition({ navigation }) {
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [analysisResult, setAnalysisResult] = useState(null)
  const [testCase, setTestCase] = useState("wrong") // 'correct' or 'wrong'
  const [phase, setPhase] = useState("READY") // READY, RECORDING, ANALYZING, RESULT

  const waveAnim = useRef(new Animated.Value(0)).current
  const pulseAnim = useRef(new Animated.Value(1)).current
  const resultAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    let interval
    if (isRecording && phase === "RECORDING") {
      interval = setInterval(() => {
        setRecordingTime((prev) => prev + 0.1)
      }, 100)

      // Animasi gelombang suara yang smooth
      Animated.loop(
        Animated.sequence([
          Animated.timing(waveAnim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(waveAnim, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }),
        ]),
      ).start()

      // Animasi pulse untuk tombol recording
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
      ).start()
    } else {
      waveAnim.setValue(0)
      pulseAnim.setValue(1)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRecording, phase])

  const startRecording = () => {
    if (phase !== "READY") return

    setIsRecording(true)
    setRecordingTime(0)
    setPhase("RECORDING")
    setAnalysisResult(null)
    resultAnim.setValue(0)
  }

  const stopRecording = async () => {
    // Hanya bisa stop jika sedang recording
    if (!isRecording || phase !== "RECORDING") {
      return
    }

    setIsRecording(false)
    setPhase("ANALYZING")

    try {
      // Simulasi speech recognition dengan durasi recording yang sebenarnya
      const speechResult = await simulatePrayerSpeechRecognition(recordingTime, testCase)

      // Analisis bacaan Al-Fatihah
      const analysis = analyzePrayerRecitation(speechResult.duration, speechResult.pronunciation)
      setAnalysisResult({
        ...speechResult,
        ...analysis,
      })
      setPhase("RESULT")
      animateResult()
    } catch (error) {
      console.error("Analysis error:", error)
      setPhase("READY")
    }
  }

  const animateResult = () => {
    Animated.spring(resultAnim, {
      toValue: 1,
      tension: 100,
      friction: 8,
      useNativeDriver: true,
    }).start()
  }

  const resetAnalysis = () => {
    setPhase("READY")
    setAnalysisResult(null)
    setRecordingTime(0)
    setIsRecording(false)
    resultAnim.setValue(0)
    waveAnim.setValue(0)
    pulseAnim.setValue(1)
  }

  const switchTestCase = () => {
    setTestCase((prev) => (prev === "correct" ? "wrong" : "correct"))
    resetAnalysis()
  }

  const renderSmoothWaveform = () => {
    const waves = Array.from({ length: 50 }, (_, i) => {
      const baseHeight = 8
      const waveHeight = Math.sin((i * Math.PI) / 12 + recordingTime * 4) * 25 + 30
      const opacity = 0.4 + Math.sin((i * Math.PI) / 10 + recordingTime * 3) * 0.5

      return (
        <Animated.View
          key={i}
          style={[
            styles.smoothWaveBar,
            {
              height: waveAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [baseHeight, Math.abs(waveHeight)],
              }),
              opacity: waveAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0.3, Math.abs(opacity)],
              }),
              backgroundColor: i % 4 === 0 ? "#0D4C55" : i % 4 === 1 ? "#30676E" : i % 4 === 2 ? "#4C94A0" : "#0D4C55",
            },
          ]}
        />
      )
    })

    return (
      <View style={styles.smoothWaveform}>
        <View style={styles.waveformContainer}>{waves}</View>
        <Text style={styles.waveformLabel}>🎵 Tilawah Al-Qur'an</Text>
      </View>
    )
  }

  const renderAnalysisResult = () => {
    if (!analysisResult) return null

    return (
      <Animated.View
        style={[
          styles.resultContainer,
          {
            transform: [{ scale: resultAnim }],
            opacity: resultAnim,
          },
        ]}
      >
        {/* Status Header */}
        <View style={[styles.resultHeader, { backgroundColor: analysisResult.isCorrect ? "#0D4C55" : "#DC2626" }]}>
          <Icon name={analysisResult.isCorrect ? "check-circle" : "error"} size={28} color="#FFFFFF" />
          <Text style={styles.resultHeaderText}>
            {analysisResult.isCorrect ? "✅ Tilawah Sempurna" : "❌ Perlu Perbaikan"}
          </Text>
        </View>

        {/* Recognition Details */}
        <View style={styles.recognitionDetails}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>📝 Teks Terdeteksi:</Text>
            <Text style={styles.detailValue} numberOfLines={3}>
              "{analysisResult.text.substring(0, 100)}..."
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>⏱️ Durasi Tilawah:</Text>
            <Text style={styles.detailValue}>{analysisResult.duration.toFixed(1)} detik</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>🎯 Tingkat Kepercayaan:</Text>
            <Text style={styles.detailValue}>{(analysisResult.confidence * 100).toFixed(0)}%</Text>
          </View>
        </View>

        {/* Al-Fatihah Analysis */}
        {analysisResult.isCorrect ? (
          <View style={styles.successAnalysis}>
            <View style={styles.successHeader}>
              <Icon name="verified" size={32} color="#0D4C55" />
              <View style={styles.successBadge}>
                <Text style={styles.successBadgeText}>EXCELLENT</Text>
              </View>
            </View>
            <View style={styles.successContent}>
              <Text style={styles.successTitle}>🌟 Subhanallah! Tilawah Luar Biasa</Text>
              <Text style={styles.successText}>
                Masya Allah tabarakallah! Bacaan Al-Fatihah Anda mencapai tingkat kesempurnaan yang menakjubkan. Setiap
                huruf diucapkan dengan presisi, setiap tajwid diterapkan dengan sempurna, dan setiap makna diresapi
                dengan khusyuk yang mendalam. Ini adalah tilawah yang benar-benar mulia dan berkah.
              </Text>

              <View style={styles.excellentRewardSection}>
                <Text style={styles.excellentRewardTitle}>🏆 Pencapaian Istimewa:</Text>
                <View style={styles.excellentRewardGrid}>
                  <View style={styles.excellentRewardItem}>
                    <Icon name="auto-awesome" size={24} color="#FFD700" />
                    <Text style={styles.excellentRewardText}>+500 Pahala Poin</Text>
                    <Text style={styles.excellentRewardDesc}>Bonus Sempurna</Text>
                  </View>
                  <View style={styles.excellentRewardItem}>
                    <Icon name="favorite" size={24} color="#FF6B6B" />
                    <Text style={styles.excellentRewardText}>Tilawah Diterima</Text>
                    <Text style={styles.excellentRewardDesc}>Allah SWT</Text>
                  </View>
                  <View style={styles.excellentRewardItem}>
                    <Icon name="emoji-events" size={24} color="#9C27B0" />
                    <Text style={styles.excellentRewardText}>Qari Master</Text>
                    <Text style={styles.excellentRewardDesc}>Level Tertinggi</Text>
                  </View>
                  <View style={styles.excellentRewardItem}>
                    <Icon name="stars" size={24} color="#FF9800" />
                    <Text style={styles.excellentRewardText}>Bintang Emas</Text>
                    <Text style={styles.excellentRewardDesc}>Prestasi Langka</Text>
                  </View>
                </View>
              </View>

              <View style={styles.excellentBonusSection}>
                <Text style={styles.excellentBonusTitle}>🎁 Hadiah Eksklusif Terbuka:</Text>
                <View style={styles.excellentBonusList}>
                  <View style={styles.excellentBonusItem}>
                    <Icon name="workspace-premium" size={20} color="#0D4C55" />
                    <Text style={styles.excellentBonusText}>
                      Lencana "Hafidz Al-Fatihah Platinum" - Prestasi Tertinggi
                    </Text>
                  </View>
                  <View style={styles.excellentBonusItem}>
                    <Icon name="school" size={20} color="#0D4C55" />
                    <Text style={styles.excellentBonusText}>Akses "Tilawah Master Class" - Kelas Eksklusif</Text>
                  </View>
                  <View style={styles.excellentBonusItem}>
                    <Icon name="trending-up" size={20} color="#0D4C55" />
                    <Text style={styles.excellentBonusText}>Ranking naik ke "Qari Ustadz" - Level Tertinggi</Text>
                  </View>
                  <View style={styles.excellentBonusItem}>
                    <Icon name="card-giftcard" size={20} color="#0D4C55" />
                    <Text style={styles.excellentBonusText}>Voucher Premium Features - Akses Selamanya</Text>
                  </View>
                </View>
              </View>

              <View style={styles.excellentQuoteSection}>
                <Text style={styles.excellentQuoteArabic}>"وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا"</Text>
                <Text style={styles.excellentQuoteTranslation}>
                  "Dan bacalah Al-Qur'an itu dengan perlahan-lahan" (QS. Al-Muzzammil: 4)
                </Text>
                <Text style={styles.excellentQuoteNote}>
                  Anda telah mengamalkan perintah Allah dengan sempurna. Barakallahu fiik!
                </Text>
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.errorAnalysis}>
            <Text style={styles.errorTitle}>❌ Analisis Perbaikan Tilawah:</Text>
            {analysisResult.errors.map((error, index) => (
              <View key={index} style={styles.errorItem}>
                <View style={styles.errorHeader}>
                  <Icon name="error-outline" size={20} color="#DC2626" />
                  <Text style={styles.errorType}>{error.type}</Text>
                </View>
                <Text style={styles.errorDescription}>🔍 {error.description}</Text>
                <Text style={styles.errorCorrection}>✅ {error.correction}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Al-Fatihah Rules Reference */}
        <View style={styles.prayerReference}>
          <Text style={styles.referenceTitle}>📖 Kaidah Tajwid Al-Fatihah:</Text>
          <View style={styles.ruleItem}>
            <View style={styles.ruleHeader}>
              <Text style={styles.ruleNumber}>1️⃣</Text>
              <Text style={styles.ruleTitle}>Mad Thobi'i</Text>
            </View>
            <Text style={styles.ruleDescription}>Pada "Alhamdulillaahi" - panjangkan "laa" selama 2 harakat</Text>
          </View>
          <View style={styles.ruleItem}>
            <View style={styles.ruleHeader}>
              <Text style={styles.ruleNumber}>2️⃣</Text>
              <Text style={styles.ruleTitle}>Qalqalah Sughra</Text>
            </View>
            <Text style={styles.ruleDescription}>Pada "Rabbil" - bunyikan huruf "ba" dengan pantulan ringan</Text>
          </View>
          <View style={styles.ruleItem}>
            <View style={styles.ruleHeader}>
              <Text style={styles.ruleNumber}>3️⃣</Text>
              <Text style={styles.ruleTitle}>Idghom Bighunnah</Text>
            </View>
            <Text style={styles.ruleDescription}>Pada "min Rabbil" - lebur "nun" ke "ra" dengan dengung</Text>
          </View>
          <View style={styles.ruleItem}>
            <View style={styles.ruleHeader}>
              <Text style={styles.ruleNumber}>4️⃣</Text>
              <Text style={styles.ruleTitle}>Bacaan Tartil</Text>
            </View>
            <Text style={styles.ruleDescription}>Bacalah dengan pelan, jelas, dan penuh penghayatan (15-20 detik)</Text>
          </View>
        </View>
      </Animated.View>
    )
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#0D4C55" />
        </TouchableOpacity>
        <Text style={styles.title}>🎙️ Pengenalan Suara Tilawah</Text>
        <TouchableOpacity style={styles.switchButton} onPress={switchTestCase}>
          <Icon name="swap-horiz" size={24} color="#0D4C55" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Test Case Indicator */}
        <View style={styles.testCaseContainer}>
          <Text style={styles.testCaseLabel}>Mode Uji Coba:</Text>
          <View style={[styles.testCaseBadge, { backgroundColor: testCase === "correct" ? "#0D4C55" : "#DC2626" }]}>
            <Text style={styles.testCaseText}>{testCase === "correct" ? "✅ Tilawah Benar" : "❌ Tilawah Salah"}</Text>
          </View>
        </View>

        {/* Al-Fatihah Reference */}
        <View style={styles.verseContainer}>
          <Text style={styles.verseTitle}>📖 Surah Al-Fatihah</Text>
          <Text style={styles.arabicText}>
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ{"\n"}
            الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ{"\n"}
            الرَّحْمَٰنِ الرَّحِيمِ{"\n"}
            مَالِكِ يَوْمِ الدِّينِ{"\n"}
            إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ{"\n"}
            اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ{"\n"}
            صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ
          </Text>
          <Text style={styles.transliteration}>
            Bismillahir-rahmanir-rahim. Alhamdulillahi rabbil-'alamiin. Ar-rahmanir-rahim. Maliki yaumiddin...
          </Text>
          <Text style={styles.translation}>
            "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang. Segala puji bagi Allah, Tuhan seluruh alam..."
          </Text>
        </View>

        {/* Recording Interface */}
        <View style={styles.recordingContainer}>
          {phase === "READY" && (
            <View style={styles.readyState}>
              <Text style={styles.islamicDecoration}>☪️</Text>
              <Icon name="mic" size={80} color="#0D4C55" />
              <Text style={styles.readyText}>🎙️ Siap Merekam Tilawah</Text>
              <Text style={styles.readySubtext}>Tekan tombol untuk mulai merekam Al-Fatihah</Text>
            </View>
          )}

          {phase === "RECORDING" && (
            <View style={styles.recordingState}>
              <Text style={styles.islamicDecoration}>☪️</Text>
              <Animated.View
                style={[
                  styles.recordingIcon,
                  {
                    transform: [{ scale: pulseAnim }],
                  },
                ]}
              >
                <View style={styles.recordingIconContainer}>
                  <Icon name="fiber-manual-record" size={60} color="#EF4444" />
                  <View style={styles.recordingDot} />
                </View>
              </Animated.View>
              <Text style={styles.recordingText}>🎙️ جاري التسجيل</Text>
              <Text style={styles.recordingSubtext}>Sedang Merekam Tilawah Al-Fatihah</Text>
              <Text style={styles.recordingTime}>{recordingTime.toFixed(1)}s</Text>
              {renderSmoothWaveform()}
            </View>
          )}

          {phase === "ANALYZING" && (
            <View style={styles.analyzingState}>
              <Text style={styles.islamicDecoration}>☪️</Text>
              <Icon name="analytics" size={70} color="#0D4C55" />
              <Text style={styles.analyzingText}>🔍 Menganalisis Tajwid...</Text>
              <Text style={styles.analyzingSubtext}>Mohon tunggu, sedang menganalisis tilawah</Text>
            </View>
          )}
        </View>

        {/* Analysis Result */}
        {phase === "RESULT" && renderAnalysisResult()}

        {/* Control Buttons */}
        <View style={styles.controlsContainer}>
          {phase === "READY" && (
            <TouchableOpacity style={styles.startButton} onPress={startRecording}>
              <Icon name="mic" size={28} color="#FFFFFF" />
              <View style={styles.buttonTextContainer}>
                <Text style={styles.startButtonText}>🎙️ Mulai Merekam</Text>
                <Text style={styles.buttonSubtext}>Mulai Tilawah Al-Fatihah</Text>
              </View>
            </TouchableOpacity>
          )}

          {phase === "RECORDING" && (
            <TouchableOpacity style={styles.stopButton} onPress={stopRecording}>
              <Icon name="stop" size={28} color="#FFFFFF" />
              <View style={styles.buttonTextContainer}>
                <Text style={styles.stopButtonText}>⏹️ Berhenti Merekam</Text>
                <Text style={styles.buttonSubtext}>Selesai Tilawah</Text>
              </View>
            </TouchableOpacity>
          )}

          {phase === "ANALYZING" && (
            <View style={styles.analyzingButton}>
              <Icon name="hourglass-empty" size={28} color="#FFFFFF" />
              <View style={styles.buttonTextContainer}>
                <Text style={styles.analyzingButtonText}>⏳ Sedang Menganalisis</Text>
                <Text style={styles.buttonSubtext}>Menganalisis Tajwid...</Text>
              </View>
            </View>
          )}

          {phase === "RESULT" && (
            <TouchableOpacity style={styles.resetButton} onPress={resetAnalysis}>
              <Icon name="refresh" size={28} color="#FFFFFF" />
              <View style={styles.buttonTextContainer}>
                <Text style={styles.resetButtonText}>🔄 Rekam Ulang</Text>
                <Text style={styles.buttonSubtext}>Coba Lagi</Text>
              </View>
            </TouchableOpacity>
          )}
        </View>

        {/* Instructions */}
        <View style={styles.instructionsContainer}>
          <Text style={styles.instructionsTitle}>📋 Petunjuk Tilawah Al-Fatihah:</Text>
          <Text style={styles.instructionText}>1️⃣ Tekan tombol "Mulai Merekam" untuk memulai</Text>
          <Text style={styles.instructionText}>2️⃣ Bacakan Al-Fatihah lengkap dengan tartil</Text>
          <Text style={styles.instructionText}>3️⃣ Perhatikan tajwid: Mad, Qalqalah, dan Idghom</Text>
          <Text style={styles.instructionText}>4️⃣ Bacalah dengan pelan dan penuh penghayatan</Text>
          <Text style={styles.instructionText}>5️⃣ Tekan "Berhenti Merekam" setelah selesai</Text>
          <Text style={styles.instructionText}>6️⃣ Tunggu analisis tajwid dan lihat hasil evaluasi</Text>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E6F3F7",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 3,
    borderBottomColor: "#0D4C55",
    shadowColor: "#30676E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
    fontFamily: "serif",
  },
  switchButton: {
    padding: 8,
  },
  content: {
    flex: 1,
  },
  testCaseContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#B8E6E6",
  },
  testCaseLabel: {
    fontSize: 14,
    color: "#6B7280",
    marginRight: 10,
  },
  testCaseBadge: {
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 15,
  },
  testCaseText: {
    fontSize: 12,
    color: "#FFFFFF",
    fontWeight: "600",
  },
  verseContainer: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginVertical: 15,
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#0D4C55",
    shadowColor: "#30676E",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },
  verseTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0D4C55",
    marginBottom: 15,
  },
  arabicText: {
    fontSize: 20,
    color: "#0D4C55",
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    lineHeight: 35,
    textShadowColor: "#4C94A0",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  transliteration: {
    fontSize: 14,
    color: "#30676E",
    fontStyle: "italic",
    marginBottom: 8,
    fontWeight: "500",
    textAlign: "center",
  },
  translation: {
    fontSize: 12,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 18,
  },
  recordingContainer: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 35,
    borderRadius: 25,
    alignItems: "center",
    minHeight: 280,
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#0D4C55",
    shadowColor: "#30676E",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 10,
    position: "relative",
  },
  islamicDecoration: {
    position: "absolute",
    top: 15,
    right: 15,
    fontSize: 24,
    color: "#4C94A0",
    opacity: 0.4,
  },
  readyState: {
    alignItems: "center",
  },
  readyText: {
    fontSize: 20,
    color: "#0D4C55",
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "center",
  },
  readySubtext: {
    fontSize: 14,
    color: "#30676E",
    marginTop: 8,
    textAlign: "center",
  },
  recordingState: {
    alignItems: "center",
  },
  recordingIcon: {
    marginBottom: 20,
  },
  recordingIconContainer: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  recordingDot: {
    position: "absolute",
    top: 5,
    right: 5,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#FFFFFF",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  recordingText: {
    fontSize: 22,
    color: "#0D4C55",
    fontWeight: "bold",
    marginBottom: 5,
    textAlign: "center",
  },
  recordingSubtext: {
    fontSize: 14,
    color: "#30676E",
    marginBottom: 15,
  },
  recordingTime: {
    fontSize: 28,
    color: "#EF4444",
    fontWeight: "bold",
    marginBottom: 20,
    fontFamily: "monospace",
  },
  analyzingState: {
    alignItems: "center",
  },
  analyzingText: {
    fontSize: 20,
    color: "#0D4C55",
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "center",
  },
  analyzingSubtext: {
    fontSize: 14,
    color: "#30676E",
    marginTop: 8,
  },
  smoothWaveform: {
    alignItems: "center",
    marginTop: 20,
  },
  waveformContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 100,
    gap: 1,
    paddingHorizontal: 10,
  },
  smoothWaveBar: {
    width: 2.5,
    borderRadius: 1.25,
    minHeight: 6,
  },
  waveformLabel: {
    fontSize: 14,
    color: "#30676E",
    marginTop: 15,
    fontStyle: "italic",
  },
  controlsContainer: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  startButton: {
    backgroundColor: "#0D4C55",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    paddingHorizontal: 30,
    borderRadius: 30,
    shadowColor: "#30676E",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 3,
    borderColor: "#30676E",
  },
  stopButton: {
    backgroundColor: "#EF4444",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    paddingHorizontal: 30,
    borderRadius: 30,
    shadowColor: "#DC2626",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 3,
    borderColor: "#B91C1C",
  },
  analyzingButton: {
    backgroundColor: "#F59E0B",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    paddingHorizontal: 30,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: "#D97706",
  },
  resetButton: {
    backgroundColor: "#30676E",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    paddingHorizontal: 30,
    borderRadius: 30,
    shadowColor: "#0D4C55",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 3,
    borderColor: "#0D4C55",
  },
  buttonTextContainer: {
    marginLeft: 12,
    alignItems: "center",
  },
  startButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  stopButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  analyzingButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  resetButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonSubtext: {
    fontSize: 12,
    color: "#FFFFFF",
    marginTop: 4,
    opacity: 0.9,
  },
  resultContainer: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 3,
    borderColor: "#0D4C55",
    shadowColor: "#30676E",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 10,
  },
  resultHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
  },
  resultHeaderText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 12,
  },
  recognitionDetails: {
    padding: 25,
    borderBottomWidth: 2,
    borderBottomColor: "#B8E6E6",
  },
  detailRow: {
    marginBottom: 15,
  },
  detailLabel: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 6,
    fontWeight: "500",
  },
  detailValue: {
    fontSize: 16,
    color: "#0D4C55",
    fontWeight: "600",
  },
  successAnalysis: {
    padding: 25,
    backgroundColor: "#F0FDFA",
  },
  successHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  successBadge: {
    backgroundColor: "#0D4C55",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  successBadgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  successContent: {
    flex: 1,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 15,
    textAlign: "center",
  },
  successText: {
    fontSize: 16,
    color: "#30676E",
    lineHeight: 24,
    marginBottom: 25,
    textAlign: "center",
  },
  excellentRewardSection: {
    marginBottom: 25,
  },
  excellentRewardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 15,
    textAlign: "center",
  },
  excellentRewardGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10,
  },
  excellentRewardItem: {
    width: "48%",
    backgroundColor: "#E6F3F7",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#4C94A0",
  },
  excellentRewardText: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#0D4C55",
    marginTop: 8,
    textAlign: "center",
  },
  excellentRewardDesc: {
    fontSize: 11,
    color: "#30676E",
    marginTop: 4,
    textAlign: "center",
  },
  excellentBonusSection: {
    backgroundColor: "#FEF3C7",
    padding: 20,
    borderRadius: 15,
    borderLeftWidth: 5,
    borderLeftColor: "#F59E0B",
    marginBottom: 25,
  },
  excellentBonusTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#92400E",
    marginBottom: 15,
    textAlign: "center",
  },
  excellentBonusList: {
    gap: 12,
  },
  excellentBonusItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  excellentBonusText: {
    flex: 1,
    fontSize: 14,
    color: "#92400E",
    lineHeight: 20,
  },
  excellentQuoteSection: {
    backgroundColor: "#F8FAFC",
    padding: 20,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#0D4C55",
    alignItems: "center",
  },
  excellentQuoteArabic: {
    fontSize: 18,
    color: "#0D4C55",
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  excellentQuoteTranslation: {
    fontSize: 14,
    color: "#30676E",
    fontStyle: "italic",
    marginBottom: 10,
    textAlign: "center",
  },
  excellentQuoteNote: {
    fontSize: 13,
    color: "#4C94A0",
    textAlign: "center",
    fontWeight: "500",
  },
  errorAnalysis: {
    padding: 25,
    backgroundColor: "#FEF2F2",
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#DC2626",
    marginBottom: 20,
  },
  errorItem: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#DC2626",
  },
  errorHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  errorType: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#B91C1C",
    marginLeft: 8,
  },
  errorDescription: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 8,
    lineHeight: 20,
  },
  errorCorrection: {
    fontSize: 14,
    color: "#059669",
    fontWeight: "500",
    lineHeight: 20,
  },
  prayerReference: {
    padding: 25,
    backgroundColor: "#E6F3F7",
    borderTopWidth: 2,
    borderTopColor: "#B8E6E6",
  },
  referenceTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 20,
  },
  ruleItem: {
    marginBottom: 15,
    padding: 15,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#B8E6E6",
  },
  ruleHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  ruleNumber: {
    fontSize: 16,
    marginRight: 8,
  },
  ruleTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  ruleDescription: {
    fontSize: 13,
    color: "#6B7280",
    lineHeight: 18,
  },
  instructionsContainer: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 25,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#B8E6E6",
    shadowColor: "#0D4C55",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 15,
  },
  instructionText: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 8,
    lineHeight: 22,
  },
})
