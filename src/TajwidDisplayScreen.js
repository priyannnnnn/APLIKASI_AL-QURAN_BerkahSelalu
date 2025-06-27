"use client"

import { useState, useRef, useEffect } from "react"
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, Dimensions, Modal } from "react-native"
import Icon from "react-native-vector-icons/Ionicons"
import LinearGradient from "react-native-linear-gradient"
import Sound from "react-native-sound"

const { width } = Dimensions.get("window")

// Data contoh ayat dengan tajwid
const ayatData = {
  arabic: "وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِي ٱلۡعُقَدِ",
  translation: "Dan dari kejahatan wanita-wanita tukang sihir yang meniup pada buhul-buhul",
  tajwidRules: [
    {
      id: 1,
      text: "شَرِّ",
      rule: "Ghunnah",
      color: "#F44336",
      description: "Bunyi dengung pada huruf yang bertasydid",
      position: { start: 6, end: 10 },
    },
    {
      id: 2,
      text: "ٱلنَّفَّٰثَٰتِ",
      rule: "Idgham",
      color: "#4CAF50",
      description: "Memasukkan huruf nun sukun ke huruf berikutnya",
      position: { start: 11, end: 21 },
    },
    {
      id: 3,
      text: "ٱلۡعُقَدِ",
      rule: "Mad",
      color: "#FF9800",
      description: "Memanjangkan bacaan selama 2 harakat",
      position: { start: 25, end: 31 },
    },
  ],
}

const TajwidDisplayScreen = ({ route }) => {
  const { pageInfo } = route.params
  const [selectedRule, setSelectedRule] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [sound, setSound] = useState(null)
  const pulseAnim = useRef(new Animated.Value(1)).current

  const tajwidColors = {
    Ghunnah: "#F44336",
    Idgham: "#4CAF50",
    Mad: "#FF9800",
    Ikhfa: "#2196F3",
    Qalqalah: "#795548",
  }

  useEffect(() => {
    // Initialize sound
    Sound.setCategory("Playback")

    return () => {
      if (sound) {
        sound.release()
      }
    }
  }, [sound])

  const playAudio = async () => {
    try {
      setIsPlaying(true)

      // Animasi pulse saat audio diputar
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ]),
      ).start()

      // Simulasi audio (dalam implementasi nyata, gunakan file audio)
      // const audioFile = new Sound('quran_audio.mp3', Sound.MAIN_BUNDLE, (error) => {
      //   if (error) {
      //     console.log('Failed to load the sound', error);
      //     return;
      //   }
      //   audioFile.play();
      // });

      setTimeout(() => {
        setIsPlaying(false)
        pulseAnim.setValue(1)
      }, 3000)
    } catch (error) {
      console.log("Error playing audio:", error)
      setIsPlaying(false)
    }
  }

  const renderColoredText = () => {
    const text = ayatData.arabic
    const coloredText = []
    let lastIndex = 0

    ayatData.tajwidRules.forEach((rule, index) => {
      // Teks sebelum rule
      if (lastIndex < rule.position.start) {
        coloredText.push(
          <Text key={`normal-${index}`} style={styles.normalText}>
            {text.substring(lastIndex, rule.position.start)}
          </Text>,
        )
      }

      // Teks dengan warna tajwid
      coloredText.push(
        <TouchableOpacity
          key={`rule-${index}`}
          onPress={() => {
            setSelectedRule(rule)
            setModalVisible(true)
          }}
        >
          <Text style={[styles.tajwidText, { color: rule.color }]}>
            {text.substring(rule.position.start, rule.position.end)}
          </Text>
        </TouchableOpacity>,
      )

      lastIndex = rule.position.end
    })

    // Sisa teks
    if (lastIndex < text.length) {
      coloredText.push(
        <Text key="final" style={styles.normalText}>
          {text.substring(lastIndex)}
        </Text>,
      )
    }

    return coloredText
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header Info */}
      <LinearGradient colors={["#2E7D32", "#4CAF50"]} style={styles.header}>
        <Text style={styles.surahName}>Surah {pageInfo.surah}</Text>
        <Text style={styles.ayahNumber}>Ayat {pageInfo.ayah}</Text>
        <Text style={styles.pageNumber}>Halaman {pageInfo.page}</Text>
      </LinearGradient>

      {/* Ayat dengan Warna Tajwid */}
      <View style={styles.ayatContainer}>
        <Text style={styles.ayatText}>{renderColoredText()}</Text>

        <Text style={styles.translationText}>{ayatData.translation}</Text>

        {/* Audio Player */}
        <View style={styles.audioContainer}>
          <TouchableOpacity style={styles.audioButton} onPress={playAudio} disabled={isPlaying}>
            <Animated.View style={[styles.audioButtonInner, { transform: [{ scale: pulseAnim }] }]}>
              <LinearGradient
                colors={isPlaying ? ["#FF6B35", "#F7931E"] : ["#4CAF50", "#66BB6A"]}
                style={styles.audioGradient}
              >
                <Icon name={isPlaying ? "pause" : "play"} size={24} color="#fff" />
              </LinearGradient>
            </Animated.View>
          </TouchableOpacity>
          <Text style={styles.audioText}>{isPlaying ? "Sedang diputar..." : "Dengarkan Bacaan"}</Text>
        </View>
      </View>

      {/* Daftar Hukum Tajwid */}
      <View style={styles.rulesContainer}>
        <Text style={styles.rulesTitle}>Hukum Tajwid dalam Ayat:</Text>

        {ayatData.tajwidRules.map((rule) => (
          <TouchableOpacity
            key={rule.id}
            style={styles.ruleItem}
            onPress={() => {
              setSelectedRule(rule)
              setModalVisible(true)
            }}
          >
            <View style={styles.ruleHeader}>
              <View style={[styles.colorIndicator, { backgroundColor: rule.color }]} />
              <Text style={styles.ruleName}>{rule.rule}</Text>
              <Icon name="chevron-forward" size={20} color="#666" />
            </View>
            <Text style={styles.ruleText}>"{rule.text}"</Text>
            <Text style={styles.ruleDescription}>{rule.description}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Legend Warna */}
      <View style={styles.legendContainer}>
        <Text style={styles.legendTitle}>Keterangan Warna:</Text>
        <View style={styles.legendGrid}>
          {Object.entries(tajwidColors).map(([rule, color]) => (
            <View key={rule} style={styles.legendItem}>
              <View style={[styles.legendColor, { backgroundColor: color }]} />
              <Text style={styles.legendText}>{rule}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Modal Detail Hukum Tajwid */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedRule && (
              <>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{selectedRule.rule}</Text>
                  <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.closeButton}>
                    <Icon name="close" size={24} color="#666" />
                  </TouchableOpacity>
                </View>

                <View style={styles.modalBody}>
                  <Text style={styles.modalArabic}>"{selectedRule.text}"</Text>
                  <Text style={styles.modalDescription}>{selectedRule.description}</Text>

                  <View style={styles.modalExample}>
                    <Text style={styles.exampleTitle}>Cara Membaca:</Text>
                    <Text style={styles.exampleText}>
                      Bacaan ini harus dibaca dengan {selectedRule.rule.toLowerCase()} sesuai kaidah tajwid yang benar.
                    </Text>
                  </View>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    padding: 20,
    alignItems: "center",
  },
  surahName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  ayahNumber: {
    fontSize: 18,
    color: "#fff",
    marginTop: 5,
  },
  pageNumber: {
    fontSize: 14,
    color: "#fff",
    opacity: 0.8,
    marginTop: 2,
  },
  ayatContainer: {
    backgroundColor: "#fff",
    margin: 15,
    padding: 20,
    borderRadius: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  ayatText: {
    fontSize: 28,
    textAlign: "right",
    lineHeight: 45,
    marginBottom: 15,
  },
  normalText: {
    color: "#333",
  },
  tajwidText: {
    fontWeight: "bold",
  },
  translationText: {
    fontSize: 16,
    color: "#666",
    fontStyle: "italic",
    textAlign: "left",
    marginBottom: 20,
  },
  audioContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  audioButton: {
    marginRight: 15,
  },
  audioButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  audioGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  audioText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  rulesContainer: {
    backgroundColor: "#fff",
    margin: 15,
    padding: 20,
    borderRadius: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  rulesTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  ruleItem: {
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingVertical: 15,
  },
  ruleHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  colorIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 12,
  },
  ruleName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    flex: 1,
  },
  ruleText: {
    fontSize: 20,
    textAlign: "right",
    marginBottom: 5,
    color: "#333",
  },
  ruleDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  legendContainer: {
    backgroundColor: "#fff",
    margin: 15,
    padding: 20,
    borderRadius: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  legendTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  legendGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    width: "48%",
    marginBottom: 10,
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  legendText: {
    fontSize: 14,
    color: "#333",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 20,
    width: width * 0.9,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  closeButton: {
    padding: 5,
  },
  modalBody: {
    padding: 20,
  },
  modalArabic: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 15,
    color: "#333",
  },
  modalDescription: {
    fontSize: 16,
    color: "#666",
    lineHeight: 24,
    marginBottom: 20,
  },
  modalExample: {
    backgroundColor: "#f8f9fa",
    padding: 15,
    borderRadius: 10,
  },
  exampleTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  exampleText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
})

export default TajwidDisplayScreen
