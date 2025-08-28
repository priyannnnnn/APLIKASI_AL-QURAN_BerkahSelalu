"use client"

import { useState } from "react"
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Dimensions,
  Alert,
  PermissionsAndroid,
  Platform,
  ImageBackground,
} from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"
import { launchCamera } from "react-native-image-picker"

const { width, height } = Dimensions.get("window")

const questionsDB = {
  red: [
    {
      id: 1,
      question: "Save the lights! What should you do when leaving a room?",
      options: ["Turn Off", "Keep On", "Make Brighter", "Don't Care"],
      correct: 0,
      used: false,
    },
    {
      id: 2,
      question: "Ocean pollution comes from throwing trash in the sea. This is?",
      options: ["Good", "Bad", "Normal", "Fun"],
      correct: 1,
      used: false,
    },
    {
      id: 3,
      question: "Asap pabrik terlalu banyak membuat udara jadi?",
      options: ["Bersih", "Kotor", "Wangi", "Dingin"],
      correct: 1,
      used: false,
    },
    {
      id: 4,
      question: "Buang sampah ke sungai itu baik atau buruk?",
      options: ["Baik", "Buruk", "Biasa saja", "Tidak tahu"],
      correct: 1,
      used: false,
    },
    {
      id: 5,
      question: "Limbah pabrik sebaiknya dibuang ke?",
      options: ["Sungai", "Tempat khusus", "Tanah", "Udara"],
      correct: 1,
      used: false,
    },
    {
      id: 6,
      question: "Polusi udara berbahaya untuk?",
      options: ["Tumbuhan", "Hewan", "Manusia", "Semua benar"],
      correct: 3,
      used: false,
    },
  ],
  yellow: [
    {
      id: 7,
      question: "Pohon memberi kita apa?",
      options: ["Air", "Oksigen", "Makanan", "Uang"],
      correct: 1,
      used: false,
    },
    {
      id: 8,
      question: "Kalau pohon ditebang, kita harus?",
      options: ["Diam saja", "Menanam lagi", "Senang", "Marah"],
      correct: 1,
      used: false,
    },
    {
      id: 9,
      question: "Daun yang gugur berguna untuk?",
      options: ["Sampah", "Pupuk alami", "Dibakar", "Tidak berguna"],
      correct: 1,
      used: false,
    },
    {
      id: 10,
      question: "Cara merawat tanaman yang baik adalah?",
      options: ["Tidak disiram", "Disiram setiap hari", "Dibiarkan saja", "Dipotong"],
      correct: 1,
      used: false,
    },
  ],
  blue: [
    {
      id: 11,
      question: "2 + 3 = ?",
      options: ["4", "5", "6", "7"],
      correct: 1,
      used: false,
    },
    {
      id: 12,
      question: "Bentuk ini bulat, namanya?",
      options: ["Kotak", "Lingkaran", "Segitiga", "Persegi"],
      correct: 1,
      used: false,
    },
    {
      id: 13,
      question: "5 - 2 = ?",
      options: ["2", "3", "4", "5"],
      correct: 1,
      used: false,
    },
    {
      id: 14,
      question: "Berapa sisi segitiga?",
      options: ["2", "3", "4", "5"],
      correct: 1,
      used: false,
    },
  ],
  green: [
    {
      id: 15,
      question: "Sampah plastik harus dibuang di?",
      options: ["Sungai", "Tempat sampah", "Jalan", "Taman"],
      correct: 1,
      used: false,
    },
    {
      id: 16,
      question: "Kalau melihat sampah di taman, apa yang harus dilakukan?",
      options: ["Biarkan saja", "Ambil dan buang ke tempatnya", "Tendang", "Foto"],
      correct: 1,
      used: false,
    },
    {
      id: 17,
      question: "Air bersih penting untuk?",
      options: ["Minum", "Mandi", "Memasak", "Semua benar"],
      correct: 3,
      used: false,
    },
    {
      id: 18,
      question: "Cara menghemat air adalah?",
      options: ["Biarkan keran terbuka", "Matikan keran setelah pakai", "Buang air sembarangan", "Tidak peduli"],
      correct: 1,
      used: false,
    },
  ],
}

const categoryThemes = {
  red: {
    name: "Merah",
    topic: "Save the Ocean",
    color: "#F44336",
    emoji: "🌊",
    // background: require("../assets/images/underwater-background.png"),
    buttonColors: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"],
  },
  yellow: {
    name: "Kuning",
    topic: "Tree Care",
    color: "#FFC107",
    emoji: "🌳",
    // background: require("../assets/images/underwater-background.png"),
    buttonColors: ["#FFD93D", "#6BCF7F", "#4D96FF", "#FF9F43"],
  },
  blue: {
    name: "Biru",
    topic: "Mathematics",
    color: "#2196F3",
    emoji: "🧮",
    // background: require("../assets/images/underwater-background.png"),
    buttonColors: ["#74B9FF", "#00B894", "#FDCB6E", "#E17055"],
  },
  green: {
    name: "Hijau",
    topic: "Environment",
    color: "#4CAF50",
    emoji: "🌍",
    // background: require("../assets/images/underwater-background.png"),
    buttonColors: ["#00B894", "#74B9FF", "#FDCB6E", "#FD79A8"],
  },
}

const requestCameraPermission = async () => {
  if (Platform.OS === "android") {
    try {
      const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA, {
        title: "Izin Kamera",
        message: "Aplikasi Ludo Literasi memerlukan akses kamera untuk memindai QR code.",
        buttonNeutral: "Tanya Nanti",
        buttonNegative: "Tolak",
        buttonPositive: "Izinkan",
      })

      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log("[v0] Camera permission granted")
        return true
      } else {
        console.log("[v0] Camera permission denied")
        Alert.alert(
          "Izin Kamera Diperlukan",
          "Untuk memindai QR code, aplikasi memerlukan akses kamera. Silakan berikan izin di pengaturan aplikasi.",
          [{ text: "OK" }],
        )
        return false
      }
    } catch (err) {
      console.warn("[v0] Permission request error:", err)
      return false
    }
  }
  return true // iOS permissions are handled automatically
}

const startCameraSimulation = (setShowCameraSimulation, setCameraTimer, navigation) => {
  setShowCameraSimulation(true)
  setCameraTimer(3)

  const countdown = setInterval(() => {
    setCameraTimer((prev) => {
      if (prev <= 1) {
        clearInterval(countdown)
        setShowCameraSimulation(false)
        setTimeout(() => {
          const cardTypes = ["red", "yellow", "blue", "green"]
          const randomCard = cardTypes[Math.floor(Math.random() * cardTypes.length)]

          // Navigate to specific color question page
          switch (randomCard) {
            case "red":
              navigation.navigate("RedQuestions")
              break
            case "yellow":
              navigation.navigate("RedQuestions")
              break
            case "blue":
              navigation.navigate("RedQuestions")
              break
            case "green":
              navigation.navigate("RedQuestions")
              break
            default:
              navigation.navigate("RedQuestions")
          }
        }, 500)
        return 0
      }
      return prev - 1
    })
  }, 1000)
}

const openCamera = async (setShowCameraSimulation, setCameraTimer, navigation) => {
  const hasPermission = await requestCameraPermission()
  if (!hasPermission) return

  const options = {
    mediaType: "photo",
    quality: 0.8,
    includeBase64: false,
    saveToPhotos: false,
  }

  launchCamera(options, (response) => {
    console.log("[v0] Camera response:", response)

    if (response.didCancel) {
      console.log("[v0] User cancelled camera")
    } else if (response.errorMessage) {
      console.log("[v0] Camera error:", response.errorMessage)
      Alert.alert("Error", "Gagal membuka kamera: " + response.errorMessage)
      return
    }

    setTimeout(() => {
      startCameraSimulation(setShowCameraSimulation, setCameraTimer, navigation)
    }, 500)
  })
}

export default function QRScanner({ navigation }) {
  const [showCameraSimulation, setShowCameraSimulation] = useState(false)
  const [cameraTimer, setCameraTimer] = useState(3)

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>QR Scanner</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.instructionCard}>
          <Icon name="qr-code-scanner" size={60} color="#2ECC71" />
          <Text style={styles.instructionTitle}>Pindai Kartu Ludo Literasi</Text>
          <Text style={styles.instructionText}>
            Lempar dadu fisik di papan permainan, lalu pindai kartu untuk mendapatkan pertanyaan edukatif!
          </Text>
        </View>

        <TouchableOpacity
          style={styles.scanButton}
          onPress={() => openCamera(setShowCameraSimulation, setCameraTimer, navigation)}
        >
          <Icon name="qr-code-scanner" size={24} color="#fff" style={styles.scanIcon} />
          <Text style={styles.scanButtonText}>Mulai Pindai Kartu</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={showCameraSimulation} animationType="fade" transparent={false}>
        <ImageBackground
          source={require("./image/mission-card.png")}
          style={styles.cameraSimulationBackground}
          resizeMode="cover"
        >
          <View style={styles.cameraOverlay}>
            <View style={styles.timerContainer}>
              <Text style={styles.timerText}>{cameraTimer}</Text>
            </View>

            <Text style={styles.scanningText}>Sedang memindai kartu...</Text>

            <View style={styles.scanningFrame}>
              <View style={[styles.corner, styles.topLeft]} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
              <View style={styles.scanningLine} />
            </View>
          </View>
        </ImageBackground>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#4CAF50",
    padding: 20,
    paddingTop: 50,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },
  headerTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    marginLeft: 10,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  instructionCard: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    width: width - 40,
    marginBottom: 20,
    alignItems: "center",
  },
  instructionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#333",
  },
  instructionText: {
    textAlign: "center",
    fontSize: 16,
    color: "#666",
  },
  scanButton: {
    backgroundColor: "#4CAF50",
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  scanButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 10,
  },
  scanIcon: {
    marginRight: 10,
  },
  backButton: {
    position: "absolute",
    left: 20,
    top: 50,
  },
  cameraSimulationBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  cameraOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  timerContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  timerText: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#4CAF50",
  },
  scanningText: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#fff",
  },
  scanningFrame: {
    width: 200,
    height: 200,
    position: "relative",
  },
  scanningLine: {
    position: "absolute",
    top: "50%",
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: "#4CAF50",
    shadowColor: "#4CAF50",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  corner: {
    position: "absolute",
    width: 30,
    height: 30,
    borderColor: "#4CAF50",
    borderWidth: 4,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    top: 0,
    left: 0,
  },
  topLeft: {
    top: 0,
    left: 0,
  },
  topRight: {
    top: 0,
    right: 0,
    left: "auto",
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    top: "auto",
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    top: "auto",
    left: "auto",
  },
})
