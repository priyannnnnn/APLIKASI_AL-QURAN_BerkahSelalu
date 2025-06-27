"use client"

import { useState, useEffect, useRef } from "react"
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Animated, Image } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"

const { width, height } = Dimensions.get("window")

// Koordinat skeletal untuk posisi sujud yang benar (45°)
const correctSujudSkeleton = {
  head: { x: 200, y: 380 },
  neck: { x: 200, y: 360 },
  spine_upper: { x: 200, y: 340 },
  spine_middle: { x: 210, y: 320 },
  spine_lower: { x: 220, y: 300 },
  hip: { x: 230, y: 280 },
  left_shoulder: { x: 190, y: 340 },
  right_shoulder: { x: 210, y: 340 },
  left_elbow: { x: 170, y: 360 },
  right_elbow: { x: 230, y: 360 },
  left_hand: { x: 150, y: 380 },
  right_hand: { x: 250, y: 380 },
  left_knee: { x: 180, y: 350 },
  right_knee: { x: 280, y: 350 },
  left_foot: { x: 160, y: 380 },
  right_foot: { x: 300, y: 380 },
}

// Koordinat skeletal untuk posisi sujud yang salah
const incorrectSujudSkeleton = {
  head: { x: 200, y: 320 }, // Kepala terlalu tinggi
  neck: { x: 200, y: 310 },
  spine_upper: { x: 200, y: 300 },
  spine_middle: { x: 205, y: 290 },
  spine_lower: { x: 210, y: 280 },
  hip: { x: 220, y: 270 },
  left_shoulder: { x: 190, y: 300 },
  right_shoulder: { x: 210, y: 300 },
  left_elbow: { x: 180, y: 310 },
  right_elbow: { x: 220, y: 310 },
  left_hand: { x: 170, y: 330 },
  right_hand: { x: 230, y: 330 },
  left_knee: { x: 190, y: 320 },
  right_knee: { x: 250, y: 320 },
  left_foot: { x: 180, y: 340 },
  right_foot: { x: 260, y: 340 },
}

export default function PrayerMovementDetection({ navigation }) {
  const [phase, setPhase] = useState("READY") // READY, DETECTING, OVERLAY_SHOWN, CORRECTING, CORRECT
  const [countdown, setCountdown] = useState(3)
  const [currentSkeleton, setCurrentSkeleton] = useState(null)
  const [showOverlay, setShowOverlay] = useState(false)
  const [detectionResult, setDetectionResult] = useState("WRONG")
  const [feedback, setFeedback] = useState("")

  const pulseAnim = useRef(new Animated.Value(1)).current
  const overlayAnim = useRef(new Animated.Value(0)).current
  const skeletonAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    let interval

    if (phase === "DETECTING") {
      interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            // Setelah 3 detik, tampilkan overlay dengan deteksi "SALAH"
            setPhase("OVERLAY_SHOWN")
            setCurrentSkeleton(incorrectSujudSkeleton)
            setShowOverlay(true)
            setDetectionResult("WRONG")
            setFeedback("❌ Posisi sujud belum benar. Turunkan kepala dan perbaiki sudut tubuh.")
            animateOverlay()
            return 3
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [phase])

  useEffect(() => {
    if (phase === "DETECTING") {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ]),
      ).start()
    } else {
      pulseAnim.setValue(1)
    }
  }, [phase])

  const animateOverlay = () => {
    Animated.parallel([
      Animated.timing(overlayAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(skeletonAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start()
  }

  const startDetection = () => {
    setPhase("DETECTING")
    setCountdown(3)
    setShowOverlay(false)
    setCurrentSkeleton(null)
    setFeedback("📹 Posisikan tubuh dalam frame kamera...")
    overlayAnim.setValue(0)
    skeletonAnim.setValue(0)
  }

  const correctPosture = () => {
    setPhase("CORRECTING")
    setCurrentSkeleton(correctSujudSkeleton)
    setDetectionResult("CORRECT")
    setFeedback("✅ Bagus! Posisi sujud sudah benar. Sudut tubuh 45° tercapai.")

    // Animasi koreksi
    Animated.sequence([
      Animated.timing(skeletonAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(skeletonAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setTimeout(() => {
        setPhase("CORRECT")
      }, 1000)
    })
  }

  const resetDetection = () => {
    setPhase("READY")
    setCountdown(3)
    setShowOverlay(false)
    setCurrentSkeleton(null)
    setDetectionResult("WRONG")
    setFeedback("")
    overlayAnim.setValue(0)
    skeletonAnim.setValue(0)
  }

  const renderSkeletalOverlay = () => {
    if (!currentSkeleton || !showOverlay) return null

    const isCorrect = detectionResult === "CORRECT"
    const skeletonColor = isCorrect ? "#10B981" : "#EF4444"
    const jointColor = isCorrect ? "#059669" : "#DC2626"

    return (
      <Animated.View
        style={[
          styles.skeletalOverlay,
          {
            opacity: overlayAnim,
            transform: [
              {
                scale: skeletonAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.8, 1],
                }),
              },
            ],
          },
        ]}
      >
        {/* Skeletal Lines */}
        {/* Spine */}
        <View
          style={[
            styles.skeletalLine,
            {
              left: currentSkeleton.head.x,
              top: currentSkeleton.head.y,
              width: Math.sqrt(
                Math.pow(currentSkeleton.hip.x - currentSkeleton.head.x, 2) +
                  Math.pow(currentSkeleton.hip.y - currentSkeleton.head.y, 2),
              ),
              backgroundColor: skeletonColor,
              transform: [
                {
                  rotate: `${Math.atan2(
                    currentSkeleton.hip.y - currentSkeleton.head.y,
                    currentSkeleton.hip.x - currentSkeleton.head.x,
                  )}rad`,
                },
              ],
            },
          ]}
        />

        {/* Left Arm */}
        <View
          style={[
            styles.skeletalLine,
            {
              left: currentSkeleton.left_shoulder.x,
              top: currentSkeleton.left_shoulder.y,
              width: Math.sqrt(
                Math.pow(currentSkeleton.left_hand.x - currentSkeleton.left_shoulder.x, 2) +
                  Math.pow(currentSkeleton.left_hand.y - currentSkeleton.left_shoulder.y, 2),
              ),
              backgroundColor: skeletonColor,
              transform: [
                {
                  rotate: `${Math.atan2(
                    currentSkeleton.left_hand.y - currentSkeleton.left_shoulder.y,
                    currentSkeleton.left_hand.x - currentSkeleton.left_shoulder.x,
                  )}rad`,
                },
              ],
            },
          ]}
        />

        {/* Right Arm */}
        <View
          style={[
            styles.skeletalLine,
            {
              left: currentSkeleton.right_shoulder.x,
              top: currentSkeleton.right_shoulder.y,
              width: Math.sqrt(
                Math.pow(currentSkeleton.right_hand.x - currentSkeleton.right_shoulder.x, 2) +
                  Math.pow(currentSkeleton.right_hand.y - currentSkeleton.right_shoulder.y, 2),
              ),
              backgroundColor: skeletonColor,
              transform: [
                {
                  rotate: `${Math.atan2(
                    currentSkeleton.right_hand.y - currentSkeleton.right_shoulder.y,
                    currentSkeleton.right_hand.x - currentSkeleton.right_shoulder.x,
                  )}rad`,
                },
              ],
            },
          ]}
        />

        {/* Left Leg */}
        <View
          style={[
            styles.skeletalLine,
            {
              left: currentSkeleton.hip.x,
              top: currentSkeleton.hip.y,
              width: Math.sqrt(
                Math.pow(currentSkeleton.left_foot.x - currentSkeleton.hip.x, 2) +
                  Math.pow(currentSkeleton.left_foot.y - currentSkeleton.hip.y, 2),
              ),
              backgroundColor: skeletonColor,
              transform: [
                {
                  rotate: `${Math.atan2(
                    currentSkeleton.left_foot.y - currentSkeleton.hip.y,
                    currentSkeleton.left_foot.x - currentSkeleton.hip.x,
                  )}rad`,
                },
              ],
            },
          ]}
        />

        {/* Right Leg */}
        <View
          style={[
            styles.skeletalLine,
            {
              left: currentSkeleton.hip.x,
              top: currentSkeleton.hip.y,
              width: Math.sqrt(
                Math.pow(currentSkeleton.right_foot.x - currentSkeleton.hip.x, 2) +
                  Math.pow(currentSkeleton.right_foot.y - currentSkeleton.hip.y, 2),
              ),
              backgroundColor: skeletonColor,
              transform: [
                {
                  rotate: `${Math.atan2(
                    currentSkeleton.right_foot.y - currentSkeleton.hip.y,
                    currentSkeleton.right_foot.x - currentSkeleton.hip.x,
                  )}rad`,
                },
              ],
            },
          ]}
        />

        {/* Joint Points */}
        {Object.entries(currentSkeleton).map(([joint, position]) => (
          <View
            key={joint}
            style={[
              styles.jointPoint,
              {
                left: position.x - 6,
                top: position.y - 6,
                backgroundColor: jointColor,
                borderColor: "#FFFFFF",
              },
            ]}
          />
        ))}

        {/* Angle Indicator */}
        <View
          style={[
            styles.angleIndicator,
            {
              left: currentSkeleton.hip.x - 30,
              top: currentSkeleton.hip.y - 40,
              backgroundColor: isCorrect ? "#10B981" : "#EF4444",
            },
          ]}
        >
          <Text style={styles.angleText}>{isCorrect ? "45°" : "~30°"}</Text>
        </View>
      </Animated.View>
    )
  }

  const getPhaseColor = () => {
    switch (phase) {
      case "CORRECT":
        return "#10B981"
      case "OVERLAY_SHOWN":
      case "CORRECTING":
        return "#EF4444"
      case "DETECTING":
        return "#F59E0B"
      default:
        return "#6B7280"
    }
  }

  const getPhaseText = () => {
    switch (phase) {
      case "DETECTING":
        return `Mendeteksi... ${countdown}s`
      case "OVERLAY_SHOWN":
        return "Posisi Terdeteksi"
      case "CORRECTING":
        return "Memperbaiki Posisi"
      case "CORRECT":
        return "Posisi Benar!"
      default:
        return "Siap Deteksi"
    }
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#DC2626" />
        </TouchableOpacity>
        <Text style={styles.title}>Deteksi Gerakan Sujud</Text>
        <TouchableOpacity style={styles.resetButton} onPress={resetDetection}>
          <Icon name="refresh" size={24} color="#DC2626" />
        </TouchableOpacity>
      </View>

      {/* Reference Guide */}
      <View style={styles.referenceContainer}>
        <Text style={styles.referenceTitle}>Panduan Sudut Gerakan Shalat</Text>
        <Image source={{ uri: "/prayer-angles.png" }} style={styles.referenceImage} resizeMode="contain" />
        <Text style={styles.referenceNote}>Posisi Sujud: Sudut tubuh 45° dari vertikal</Text>
      </View>

      {/* Camera Detection Area */}
      <View style={styles.cameraContainer}>
        <Animated.View
          style={[
            styles.cameraPreview,
            {
              transform: [{ scale: pulseAnim }],
              borderColor: getPhaseColor(),
            },
          ]}
        >
          {/* Status Indicator */}
          <View style={[styles.statusIndicator, { backgroundColor: getPhaseColor() }]}>
            <Text style={styles.statusText}>{getPhaseText()}</Text>
          </View>

          {/* Camera Simulation */}
          <View style={styles.cameraSimulation}>
            {phase === "READY" && (
              <View style={styles.readyState}>
                <Icon name="videocam" size={60} color="#9CA3AF" />
                <Text style={styles.readyText}>Posisikan tubuh untuk sujud</Text>
                <Text style={styles.readySubtext}>Tekan tombol untuk mulai deteksi</Text>
              </View>
            )}

            {phase === "DETECTING" && (
              <View style={styles.detectingState}>
                <Icon name="person" size={80} color="#F59E0B" />
                <Text style={styles.detectingText}>Mendeteksi posisi tubuh...</Text>
                <View style={styles.countdownCircle}>
                  <Text style={styles.countdownText}>{countdown}</Text>
                </View>
              </View>
            )}

            {/* Skeletal Overlay */}
            {renderSkeletalOverlay()}
          </View>
        </Animated.View>
      </View>

      {/* Feedback */}
      {feedback && (
        <View style={[styles.feedbackContainer, { backgroundColor: getPhaseColor() }]}>
          <Text style={styles.feedbackText}>{feedback}</Text>
        </View>
      )}

      {/* Control Buttons */}
      <View style={styles.controlsContainer}>
        {phase === "READY" && (
          <TouchableOpacity style={styles.startButton} onPress={startDetection}>
            <Icon name="camera-alt" size={24} color="#FFFFFF" />
            <Text style={styles.startButtonText}>Mulai Deteksi Kamera</Text>
          </TouchableOpacity>
        )}

        {phase === "OVERLAY_SHOWN" && (
          <TouchableOpacity style={styles.correctButton} onPress={correctPosture}>
            <Icon name="check-circle" size={24} color="#FFFFFF" />
            <Text style={styles.correctButtonText}>Perbaiki Posisi Sujud</Text>
          </TouchableOpacity>
        )}

        {(phase === "CORRECT" || phase === "CORRECTING") && (
          <TouchableOpacity style={styles.resetButton2} onPress={resetDetection}>
            <Icon name="replay" size={24} color="#FFFFFF" />
            <Text style={styles.resetButtonText}>Deteksi Ulang</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Instructions */}
      <View style={styles.instructionsContainer}>
        <Text style={styles.instructionsTitle}>Cara Penggunaan:</Text>
        <Text style={styles.instructionText}>1. Posisikan tubuh dalam frame kamera</Text>
        <Text style={styles.instructionText}>2. Tekan "Mulai Deteksi Kamera"</Text>
        <Text style={styles.instructionText}>3. Setelah 3 detik, garis skeletal akan muncul</Text>
        <Text style={styles.instructionText}>4. Perbaiki posisi sesuai panduan skeletal</Text>
        <Text style={styles.instructionText}>5. Sistem akan mendeteksi sudut 45° yang benar</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FEF2F2",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: "#FFFFFF",
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#DC2626",
  },
  resetButton: {
    padding: 8,
  },
  referenceContainer: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginVertical: 10,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  referenceTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#DC2626",
    marginBottom: 10,
  },
  referenceImage: {
    width: width - 80,
    height: 120,
    marginBottom: 10,
  },
  referenceNote: {
    fontSize: 12,
    color: "#059669",
    fontWeight: "500",
  },
  cameraContainer: {
    flex: 1,
    padding: 20,
  },
  cameraPreview: {
    flex: 1,
    borderRadius: 15,
    borderWidth: 3,
    backgroundColor: "#F9FAFB",
    overflow: "hidden",
    position: "relative",
  },
  statusIndicator: {
    position: "absolute",
    top: 15,
    left: 15,
    right: 15,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    zIndex: 10,
  },
  statusText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  cameraSimulation: {
    flex: 1,
    position: "relative",
  },
  readyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  readyText: {
    fontSize: 16,
    color: "#374151",
    fontWeight: "600",
    marginTop: 15,
  },
  readySubtext: {
    fontSize: 14,
    color: "#9CA3AF",
    marginTop: 5,
  },
  detectingState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  detectingText: {
    fontSize: 16,
    color: "#F59E0B",
    fontWeight: "600",
    marginTop: 15,
  },
  countdownCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#F59E0B",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  countdownText: {
    fontSize: 24,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  skeletalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  skeletalLine: {
    position: "absolute",
    height: 3,
    borderRadius: 1.5,
    opacity: 0.8,
  },
  jointPoint: {
    position: "absolute",
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
  },
  angleIndicator: {
    position: "absolute",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  angleText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  feedbackContainer: {
    marginHorizontal: 20,
    marginBottom: 10,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  feedbackText: {
    fontSize: 14,
    color: "#FFFFFF",
    fontWeight: "600",
    textAlign: "center",
  },
  controlsContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  startButton: {
    backgroundColor: "#059669",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    borderRadius: 25,
  },
  startButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 8,
  },
  correctButton: {
    backgroundColor: "#10B981",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    borderRadius: 25,
  },
  correctButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 8,
  },
  resetButton2: {
    backgroundColor: "#6B7280",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    borderRadius: 25,
  },
  resetButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 8,
  },
  instructionsContainer: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  instructionsTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#DC2626",
    marginBottom: 8,
  },
  instructionText: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 4,
  },
})
