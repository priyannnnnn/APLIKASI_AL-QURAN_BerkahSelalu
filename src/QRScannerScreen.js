"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, Alert, TouchableOpacity, Dimensions, PermissionsAndroid, Platform } from "react-native"
import QRCodeScanner from "react-native-qrcode-scanner"
import Icon from "react-native-vector-icons/Ionicons"
import LinearGradient from "react-native-linear-gradient"
import { request, PERMISSIONS, RESULTS } from "react-native-permissions"

const { width, height } = Dimensions.get("window")

const QRScannerScreen = ({ navigation }) => {
  const [hasPermission, setHasPermission] = useState(null)
  const [flashOn, setFlashOn] = useState(false)
  const [scanned, setScanned] = useState(false)

  useEffect(() => {
    requestCameraPermission()
  }, [])

  const requestCameraPermission = async () => {
    try {
      if (Platform.OS === "android") {
        const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA, {
          title: "Camera Permission",
          message: "App needs camera permission to scan QR codes",
          buttonNeutral: "Ask Me Later",
          buttonNegative: "Cancel",
          buttonPositive: "OK",
        })
        setHasPermission(granted === PermissionsAndroid.RESULTS.GRANTED)
      } else {
        const result = await request(PERMISSIONS.IOS.CAMERA)
        setHasPermission(result === RESULTS.GRANTED)
      }
    } catch (err) {
      console.warn(err)
      setHasPermission(false)
    }
  }

  const onSuccess = (e) => {
    if (scanned) return

    setScanned(true)
    const data = e.data

    // Simulasi data QR code yang berisi informasi halaman/ayat
    if (data.startsWith("quran:")) {
      const qrData = data.split(":")
      const pageInfo = {
        surah: qrData[1] || "Al-Falaq",
        ayah: qrData[2] || "4",
        page: qrData[3] || "604",
      }

      navigation.navigate("TajwidDisplay", { pageInfo })
    } else {
      Alert.alert("QR Code Tidak Valid", "Silakan pindai QR code yang terdapat pada mushaf Al-Qur'an.", [
        {
          text: "OK",
          onPress: () => setScanned(false),
        },
      ])
    }
  }

  const handleDemoScan = () => {
    onSuccess({
      data: "quran:Al-Falaq:4:604",
    })
  }

  if (hasPermission === null) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Meminta izin kamera...</Text>
      </View>
    )
  }

  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Tidak ada akses ke kamera</Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestCameraPermission}>
          <Text style={styles.permissionButtonText}>Berikan Izin Kamera</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <QRCodeScanner
        onRead={onSuccess}
        flashMode={flashOn ? QRCodeScanner.Constants.FlashMode.torch : QRCodeScanner.Constants.FlashMode.off}
        topContent={
          <View style={styles.topContent}>
            <Text style={styles.instructionText}>Arahkan kamera ke QR code pada halaman mushaf</Text>
          </View>
        }
        bottomContent={
          <View style={styles.bottomContent}>
            <LinearGradient colors={["transparent", "rgba(0,0,0,0.8)"]} style={styles.instructionContainer}>
              <View style={styles.controlsContainer}>
                <TouchableOpacity style={styles.controlButton} onPress={() => setFlashOn(!flashOn)}>
                  <Icon name={flashOn ? "flash" : "flash-off"} size={24} color="#fff" />
                  <Text style={styles.controlText}>Flash</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.controlButton} onPress={handleDemoScan}>
                  <Icon name="scan" size={24} color="#fff" />
                  <Text style={styles.controlText}>Demo Scan</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
        }
        cameraStyle={styles.camera}
        markerStyle={styles.marker}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  camera: {
    height: height,
  },
  marker: {
    borderColor: "#4CAF50",
    borderWidth: 2,
  },
  topContent: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  bottomContent: {
    flex: 1,
    backgroundColor: "transparent",
  },
  instructionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  instructionText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
  },
  controlsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
  controlButton: {
    alignItems: "center",
    padding: 15,
  },
  controlText: {
    color: "#fff",
    fontSize: 12,
    marginTop: 5,
  },
  text: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
  },
  permissionButton: {
    backgroundColor: "#4CAF50",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 20,
  },
  permissionButtonText: {
    color: "#fff",
    fontSize: 16,
  },
})

export default QRScannerScreen
