"use client"

import { useState } from "react"
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
  ActivityIndicator,
} from "react-native"
import { TextInput, Card } from "react-native-paper"
import Icon from "react-native-vector-icons/MaterialIcons"
import auth from "@react-native-firebase/auth"
import database from "@react-native-firebase/database"

export default function Login({ navigation }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [emailError, setEmailError] = useState("")
  const [passwordError, setPasswordError] = useState("")

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validateForm = () => {
    let isValid = true
    setEmailError("")
    setPasswordError("")

    if (!email.trim()) {
      setEmailError("Email wajib diisi")
      isValid = false
    } else if (!validateEmail(email)) {
      setEmailError("Masukkan alamat email yang valid")
      isValid = false
    }

    if (!password) {
      setPasswordError("Password wajib diisi")
      isValid = false
    } else if (password.length < 6) {
      setPasswordError("Password minimal 6 karakter")
      isValid = false
    }

    return isValid
  }

  const handleLogin = async () => {
    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      // Sign in with Firebase Auth
      const userCredential = await auth().signInWithEmailAndPassword(email.toLowerCase().trim(), password)

      // Update last login time
      const userId = userCredential.user.uid
      await database().ref(`/users/${userId}`).update({
        lastLogin: new Date().toISOString(),
      })

      Alert.alert("Selamat Datang!", "Anda berhasil masuk.", [
        {
          text: "Lanjutkan",
          onPress: () => navigation.navigate("Main"),
        },
      ])
    } catch (error) {
      let errorMessage = "Login gagal. Silakan coba lagi."

      switch (error.code) {
        case "auth/user-not-found":
          errorMessage = "Tidak ada akun dengan email ini. Periksa email atau buat akun baru."
          break
        case "auth/wrong-password":
          errorMessage = "Password salah. Silakan coba lagi."
          break
        case "auth/invalid-email":
          errorMessage = "Masukkan alamat email yang valid."
          break
        case "auth/user-disabled":
          errorMessage = "Akun ini telah dinonaktifkan. Hubungi dukungan."
          break
        case "auth/too-many-requests":
          errorMessage = "Terlalu banyak percobaan login gagal. Coba lagi nanti."
          break
        case "auth/network-request-failed":
          errorMessage = "Kesalahan jaringan. Periksa koneksi internet Anda."
          break
        default:
          errorMessage = error.message
      }

      Alert.alert("Kesalahan Login", errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      Alert.alert("Email Diperlukan", "Masukkan email Anda terlebih dahulu, lalu ketuk 'Lupa password?' lagi.")
      return
    }

    if (!validateEmail(email)) {
      Alert.alert("Email Tidak Valid", "Masukkan alamat email yang valid.")
      return
    }

    try {
      await auth().sendPasswordResetEmail(email.toLowerCase().trim())
      Alert.alert(
        "Email Reset Password Terkirim",
        "Kami telah mengirim tautan reset password ke email Anda. Periksa kotak masuk dan ikuti petunjuknya.",
      )
    } catch (error) {
      let errorMessage = "Gagal mengirim email reset password."

      if (error.code === "auth/user-not-found") {
        errorMessage = "Tidak ada akun dengan email ini."
      }

      Alert.alert("Kesalahan", errorMessage)
    }
  }

  const handleQRLogin = () => {
    Alert.alert("QR Login", "Scan QR code dari papan permainan untuk masuk otomatis!", [
      {
        text: "Batal",
        style: "cancel",
      },
      {
        text: "Buka Scanner",
        onPress: () => navigation.navigate("QRScanner"),
      },
    ])
  }

  return (
    <ImageBackground
      source={require("./image/background.png")}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : "height"}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Icon name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Masuk</Text>
            <View style={styles.placeholder} />
          </View>

          {/* Logo Section */}
          <View style={styles.logoSection}>
            <View style={styles.logoContainer}>
              <Icon name="school" size={80} color="#4CAF50" />
            </View>
            <Text style={styles.appName}>Ludo Literasi</Text>
            <Text style={styles.loginSubtitle}>Masuk ke akun kamu</Text>
          </View>

          {/* QR Login option for kids */}
          {/* <TouchableOpacity style={styles.qrLoginButton} onPress={handleQRLogin}>
            <Icon name="qr-code-scanner" size={32} color="white" />
            <Text style={styles.qrLoginText}>Masuk dengan QR Code</Text>
            <Text style={styles.qrLoginSubtext}>Untuk anak-anak</Text>
          </TouchableOpacity> */}

          {/* Login Form */}
          <Card style={styles.formCard}>
            <Card.Content>
              <View style={styles.inputContainer}>
                <TextInput
                  label="Email"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text)
                    if (emailError) setEmailError("")
                  }}
                  mode="outlined"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  left={<TextInput.Icon icon="email" />}
                  style={styles.input}
                  theme={{ colors: { primary: "#4CAF50" } }}
                  error={!!emailError}
                  disabled={loading}
                />
                {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
              </View>

              <View style={styles.inputContainer}>
                <TextInput
                  label="Password"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text)
                    if (passwordError) setPasswordError("")
                  }}
                  mode="outlined"
                  secureTextEntry={!showPassword}
                  left={<TextInput.Icon icon="lock" />}
                  right={
                    <TextInput.Icon
                      icon={showPassword ? "lock" : "lock"}
                      onPress={() => setShowPassword(!showPassword)}
                    />
                  }
                  style={styles.input}
                  theme={{ colors: { primary: "#4CAF50" } }}
                  error={!!passwordError}
                  disabled={loading}
                />
                {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}
              </View>

              <TouchableOpacity style={styles.forgotPassword} onPress={handleForgotPassword}>
                <Text style={styles.forgotPasswordText}>Lupa password?</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.loginButton, loading && styles.loginButtonDisabled]}
                onPress={handleLogin}
                disabled={loading}
              >
                {loading ? (
                  <View style={styles.loadingContainer}>
                    <ActivityIndicator size="small" color="#FFFFFF" />
                    <Text style={styles.loginButtonText}>Memproses...</Text>
                  </View>
                ) : (
                  <>
                    <Text style={styles.loginButtonText}>Masuk</Text>
                    <Icon name="arrow-forward" size={20} color="white" />
                  </>
                )}
              </TouchableOpacity>

              {/* Social login options */}
              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>atau</Text>
                <View style={styles.dividerLine} />
              </View>

              <View style={styles.socialButtons}>
                <TouchableOpacity style={styles.socialButton}>
                  <Icon name="g-translate" size={20} color="#DB4437" />
                  <Text style={styles.socialButtonText}>Google</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton}>
                  <Icon name="apple" size={20} color="#000" />
                  <Text style={styles.socialButtonText}>Apple</Text>
                </TouchableOpacity>
              </View>
            </Card.Content>
          </Card>

          {/* Register Link */}
          <View style={styles.registerSection}>
            <Text style={styles.registerText}>Belum punya akun?</Text>
            <TouchableOpacity onPress={() => navigation.navigate("Register")}>
              <Text style={styles.registerLink}>Daftar di sini</Text>
            </TouchableOpacity>
          </View>

          {/* Guest Access */}
          <TouchableOpacity style={styles.guestButton} onPress={() => navigation.navigate("Main")}>
            <Icon name="person" size={20} color="#4CAF50" />
            <Text style={styles.guestButtonText}>Lanjut sebagai Tamu</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </View>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  errorText: {
    fontSize: 12,
    color: "#F44336",
    marginTop: 5,
    marginLeft: 5,
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: "rgba(76, 175, 80, 0.9)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  logoSection: {
    alignItems: "center",
    paddingVertical: 30,
  },
  logoContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 50,
    padding: 20,
    marginBottom: 15,
  },
  appName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2E7D32",
    marginTop: 10,
    textShadowColor: "rgba(255, 255, 255, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  loginSubtitle: {
    fontSize: 16,
    color: "#2E7D32",
    marginTop: 5,
    textShadowColor: "rgba(255, 255, 255, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  qrLoginButton: {
    backgroundColor: "#FF6B35",
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  qrLoginText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 8,
  },
  qrLoginSubtext: {
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: 14,
    marginTop: 4,
  },
  formCard: {
    margin: 20,
    elevation: 5,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 15,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E0E0E0",
  },
  dividerText: {
    marginHorizontal: 15,
    color: "#666",
    fontSize: 14,
  },
  socialButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  socialButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 10,
    backgroundColor: "white",
    gap: 8,
  },
  socialButtonText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  inputContainer: {
    marginBottom: 15,
  },
  input: {
    backgroundColor: "white",
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginBottom: 20,
  },
  forgotPasswordText: {
    color: "#4CAF50",
    fontSize: 14,
  },
  loginButton: {
    backgroundColor: "#4CAF50",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
    borderRadius: 25,
    gap: 10,
  },
  loginButtonDisabled: {
    backgroundColor: "#ccc",
  },
  loginButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  registerSection: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
    gap: 5,
  },
  registerText: {
    fontSize: 16,
    color: "#2E7D32",
    textShadowColor: "rgba(255, 255, 255, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  registerLink: {
    fontSize: 16,
    color: "#FF6B35",
    fontWeight: "bold",
    textShadowColor: "rgba(255, 255, 255, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  guestButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    margin: 20,
    padding: 15,
    borderWidth: 2,
    borderColor: "#4CAF50",
    borderRadius: 25,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    gap: 10,
  },
  guestButtonText: {
    color: "#4CAF50",
    fontSize: 16,
    fontWeight: "bold",
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  placeholder: {
    width: 34,
  },
})
