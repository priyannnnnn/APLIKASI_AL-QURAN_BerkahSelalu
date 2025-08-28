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
  ScrollView,
  ImageBackground,
} from "react-native"
import { TextInput, Card, Checkbox } from "react-native-paper"
import Icon from "react-native-vector-icons/MaterialIcons"
import auth from "@react-native-firebase/auth"
import database from "@react-native-firebase/database"

export default function Register({ navigation }) {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedRole, setSelectedRole] = useState("")
  const [selectedAvatar, setSelectedAvatar] = useState("")
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    age: "",
    parentEmail: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [loading, setLoading] = useState(false)

  const roles = [
    { id: "orangtua", name: "Orang Tua", icon: "family-restroom", description: "Kelola akun anak" },
    { id: "guru", name: "Guru", icon: "school", description: "Pantau siswa" },
    { id: "murid", name: "Murid/Siswa", icon: "child-care", description: "Belajar sambil bermain" },
  ]

  const avatars = [
    { id: "bear", icon: "pets", color: "#8D6E63" },
    { id: "cat", icon: "pets", color: "#FF7043" },
    { id: "rabbit", icon: "cruelty-free", color: "#AB47BC" },
    { id: "lion", icon: "pets", color: "#FFA726" },
    { id: "panda", icon: "pets", color: "#66BB6A" },
    { id: "fox", icon: "pets", color: "#EF5350" },
  ]

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePassword = (password) => {
    return password && password.length >= 6
  }

  const validateForm = () => {
    const { fullName, email, password, confirmPassword, age } = formData

    if (!fullName.trim()) {
      Alert.alert("Error", "Mohon masukkan nama lengkap")
      return false
    }

    if (!email.trim()) {
      Alert.alert("Error", "Mohon masukkan alamat email")
      return false
    }

    if (!validateEmail(email)) {
      Alert.alert("Error", "Mohon masukkan alamat email yang valid")
      return false
    }

    if (!password) {
      Alert.alert("Error", "Mohon masukkan password")
      return false
    }

    if (!validatePassword(password)) {
      Alert.alert("Error", "Password minimal 6 karakter")
      return false
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Password dan konfirmasi password tidak sama")
      return false
    }

    if (!age.trim()) {
      Alert.alert("Error", "Mohon masukkan umur")
      return false
    }

    if (!selectedRole) {
      Alert.alert("Error", "Mohon pilih peran Anda")
      return false
    }

    if (!selectedAvatar) {
      Alert.alert("Error", "Mohon pilih avatar")
      return false
    }

    if (!agreeTerms) {
      Alert.alert("Error", "Mohon setujui syarat dan ketentuan")
      return false
    }

    return true
  }

  const handleRegister = async () => {
    if (!validateForm()) return

    setLoading(true)

    try {
      // Register user with Firebase Authentication
      const userCredential = await auth().createUserWithEmailAndPassword(formData.email, formData.password)
      const userId = userCredential.user.uid

      // Update user profile with display name
      await userCredential.user.updateProfile({
        displayName: formData.fullName,
      })

      // Save user data to Firebase Realtime Database
      await database()
        .ref(`/users/${userId}`)
        .set({
          name: formData.fullName.trim(),
          email: formData.email.toLowerCase().trim(),
          age: formData.age.trim(),
          role: selectedRole, // guru, orangtua, or murid
          avatar: selectedAvatar,
          parentEmail: formData.parentEmail.trim() || null,
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
          profile: {
            displayName: formData.fullName.trim(),
            photoURL: null,
          },
          settings: {
            notifications: true,
            theme: "light",
          },
          gameData: {
            crystals: 0,
            level: 1,
            badges: [],
            progress: {
              red: 0,
              blue: 0,
              green: 0,
              yellow: 0,
            },
          },
        })

      Alert.alert("Berhasil", "Pendaftaran berhasil! Selamat datang di Ludo Literasi!", [
        {
          text: "OK",
          onPress: () => navigation.navigate("Login"),
        },
      ])
    } catch (error) {
      let errorMessage = "Pendaftaran gagal. Silakan coba lagi."

      if (error.code === "auth/email-already-in-use") {
        errorMessage = "Email ini sudah terdaftar. Silakan gunakan email lain atau coba masuk."
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Mohon masukkan alamat email yang valid."
      } else if (error.code === "auth/weak-password") {
        errorMessage = "Password terlalu lemah. Silakan pilih password yang lebih kuat."
      } else if (error.code === "auth/network-request-failed") {
        errorMessage = "Kesalahan jaringan. Silakan periksa koneksi internet Anda."
      }

      Alert.alert("Error Pendaftaran", errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const nextStep = () => {
    if (currentStep === 2 && !selectedRole) {
      Alert.alert("Error", "Mohon pilih peran Anda")
      return
    }
    if (currentStep === 3 && !selectedAvatar) {
      Alert.alert("Error", "Mohon pilih avatar")
      return
    }
    setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    setCurrentStep(currentStep - 1)
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return renderAccountSetup()
      case 2:
        return renderRoleSelection()
      case 3:
        return renderAvatarSelection()
      case 4:
        return renderConfirmation()
      default:
        return renderAccountSetup()
    }
  }

  const renderAccountSetup = () => (
    <Card style={styles.formCard}>
      <Card.Content>
        <Text style={styles.stepTitle}>Langkah 1: Buat Akun</Text>
        <Text style={styles.stepSubtitle}>Masukkan informasi dasar</Text>

        <View style={styles.inputContainer}>
          <TextInput
            label="Nama Lengkap *"
            value={formData.fullName}
            onChangeText={(value) => handleInputChange("fullName", value)}
            mode="outlined"
            left={<TextInput.Icon icon="account" />}
            style={styles.input}
            theme={{ colors: { primary: "#4CAF50" } }}
          />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            label="Email *"
            value={formData.email}
            onChangeText={(value) => handleInputChange("email", value)}
            mode="outlined"
            keyboardType="email-address"
            autoCapitalize="none"
            left={<TextInput.Icon icon="email" />}
            style={styles.input}
            theme={{ colors: { primary: "#4CAF50" } }}
          />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            label="Umur *"
            value={formData.age}
            onChangeText={(value) => handleInputChange("age", value)}
            mode="outlined"
            keyboardType="numeric"
            left={<TextInput.Icon icon="calendar" />}
            style={styles.input}
            theme={{ colors: { primary: "#4CAF50" } }}
          />
        </View>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>atau daftar dengan</Text>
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
  )

  const renderRoleSelection = () => (
    <Card style={styles.formCard}>
      <Card.Content>
        <Text style={styles.stepTitle}>Langkah 2: Pilih Peran</Text>
        <Text style={styles.stepSubtitle}>Siapa yang akan menggunakan akun ini?</Text>

        <View style={styles.roleContainer}>
          {roles.map((role) => (
            <TouchableOpacity
              key={role.id}
              style={[styles.roleCard, selectedRole === role.id && styles.roleCardSelected]}
              onPress={() => setSelectedRole(role.id)}
            >
              <Icon name={role.icon} size={40} color={selectedRole === role.id ? "#4CAF50" : "#666"} />
              <Text style={[styles.roleName, selectedRole === role.id && styles.roleNameSelected]}>{role.name}</Text>
              <Text style={styles.roleDescription}>{role.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Card.Content>
    </Card>
  )

  const renderAvatarSelection = () => (
    <Card style={styles.formCard}>
      <Card.Content>
        <Text style={styles.stepTitle}>Langkah 3: Pilih Avatar</Text>
        <Text style={styles.stepSubtitle}>Pilih karakter favorit kamu!</Text>

        <View style={styles.avatarContainer}>
          {avatars.map((avatar) => (
            <TouchableOpacity
              key={avatar.id}
              style={[styles.avatarCard, selectedAvatar === avatar.id && styles.avatarCardSelected]}
              onPress={() => setSelectedAvatar(avatar.id)}
            >
              <Icon name={avatar.icon} size={50} color={avatar.color} />
            </TouchableOpacity>
          ))}
        </View>
      </Card.Content>
    </Card>
  )

  const renderConfirmation = () => (
    <Card style={styles.formCard}>
      <Card.Content>
        <Text style={styles.stepTitle}>Langkah 4: Konfirmasi</Text>
        <Text style={styles.stepSubtitle}>Lengkapi pendaftaran</Text>

        <View style={styles.inputContainer}>
          <TextInput
            label="Email Orang Tua (Opsional)"
            value={formData.parentEmail}
            onChangeText={(value) => handleInputChange("parentEmail", value)}
            mode="outlined"
            keyboardType="email-address"
            autoCapitalize="none"
            left={<TextInput.Icon icon="account-supervisor" />}
            style={styles.input}
            theme={{ colors: { primary: "#4CAF50" } }}
          />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            label="Password *"
            value={formData.password}
            onChangeText={(value) => handleInputChange("password", value)}
            mode="outlined"
            secureTextEntry={!showPassword}
            left={<TextInput.Icon icon="lock" />}
            right={
              <TextInput.Icon icon={showPassword ? "eye-off" : "eye"} onPress={() => setShowPassword(!showPassword)} />
            }
            style={styles.input}
            theme={{ colors: { primary: "#4CAF50" } }}
          />
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            label="Konfirmasi Password *"
            value={formData.confirmPassword}
            onChangeText={(value) => handleInputChange("confirmPassword", value)}
            mode="outlined"
            secureTextEntry={!showConfirmPassword}
            left={<TextInput.Icon icon="lock-check" />}
            right={
              <TextInput.Icon
                icon={showConfirmPassword ? "eye-off" : "eye"}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              />
            }
            style={styles.input}
            theme={{ colors: { primary: "#4CAF50" } }}
          />
        </View>

        {/* Terms and Conditions */}
        <View style={styles.checkboxContainer}>
          <Checkbox
            status={agreeTerms ? "checked" : "unchecked"}
            onPress={() => setAgreeTerms(!agreeTerms)}
            color="#4CAF50"
          />
          <Text style={styles.checkboxText}>
            Saya setuju dengan <Text style={styles.linkText}>Syarat dan Ketentuan</Text> serta{" "}
            <Text style={styles.linkText}>Kebijakan Privasi</Text>
          </Text>
        </View>
      </Card.Content>
    </Card>
  )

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
            <Text style={styles.headerTitle}>Daftar</Text>
            <View style={styles.placeholder} />
          </View>

          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            {/* Logo Section */}
            <View style={styles.logoSection}>
              <View style={styles.logoContainer}>
                <Icon name="school" size={60} color="#4CAF50" />
              </View>
              <Text style={styles.appName}>Ludo Literasi</Text>
              <Text style={styles.registerSubtitle}>Bergabung dengan keluarga besar kami!</Text>
            </View>

            <View style={styles.stepIndicator}>
              {[1, 2, 3, 4].map((step) => (
                <View key={step} style={styles.stepIndicatorContainer}>
                  <View style={[styles.stepCircle, currentStep >= step && styles.stepCircleActive]}>
                    <Text style={[styles.stepNumber, currentStep >= step && styles.stepNumberActive]}>{step}</Text>
                  </View>
                  {step < 4 && <View style={[styles.stepLine, currentStep > step && styles.stepLineActive]} />}
                </View>
              ))}
            </View>

            {/* Step Content */}
            {renderStepContent()}

            {/* Navigation Buttons */}
            <View style={styles.navigationButtons}>
              {currentStep > 1 && (
                <TouchableOpacity style={styles.prevButton} onPress={prevStep}>
                  <Icon name="arrow-back" size={20} color="#4CAF50" />
                  <Text style={styles.prevButtonText}>Kembali</Text>
                </TouchableOpacity>
              )}

              {currentStep < 4 ? (
                <TouchableOpacity style={styles.nextButton} onPress={nextStep}>
                  <Text style={styles.nextButtonText}>Lanjut</Text>
                  <Icon name="arrow-forward" size={20} color="white" />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={[styles.registerButton, loading && styles.registerButtonDisabled]}
                  onPress={handleRegister}
                  disabled={loading}
                >
                  {loading ? (
                    <Text style={styles.registerButtonText}>Memproses...</Text>
                  ) : (
                    <>
                      <Text style={styles.registerButtonText}>Selesai</Text>
                      <Icon name="check" size={20} color="white" />
                    </>
                  )}
                </TouchableOpacity>
              )}
            </View>

            {/* Login Link */}
            <View style={styles.loginSection}>
              <Text style={styles.loginText}>Sudah punya akun?</Text>
              <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text style={styles.loginLink}>Masuk di sini</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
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
    paddingVertical: 20,
  },
  logoContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 40,
    padding: 15,
    marginBottom: 10,
  },
  appName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2E7D32",
    marginTop: 10,
    textShadowColor: "rgba(255, 255, 255, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  registerSubtitle: {
    fontSize: 16,
    color: "#2E7D32",
    marginTop: 5,
    textAlign: "center",
    textShadowColor: "rgba(255, 255, 255, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  stepIndicator: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 20,
    paddingHorizontal: 20,
  },
  stepIndicatorContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  stepCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    borderWidth: 2,
    borderColor: "#E0E0E0",
    justifyContent: "center",
    alignItems: "center",
  },
  stepCircleActive: {
    backgroundColor: "#4CAF50",
    borderColor: "#4CAF50",
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#666",
  },
  stepNumberActive: {
    color: "white",
  },
  stepLine: {
    width: 30,
    height: 2,
    backgroundColor: "#E0E0E0",
    marginHorizontal: 5,
  },
  stepLineActive: {
    backgroundColor: "#4CAF50",
  },
  formCard: {
    margin: 20,
    elevation: 5,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 15,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 5,
    textAlign: "center",
  },
  stepSubtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  roleContainer: {
    gap: 15,
  },
  roleCard: {
    padding: 20,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    backgroundColor: "white",
    alignItems: "center",
  },
  roleCardSelected: {
    borderColor: "#4CAF50",
    backgroundColor: "#E8F5E8",
  },
  roleName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#666",
    marginTop: 10,
  },
  roleNameSelected: {
    color: "#4CAF50",
  },
  roleDescription: {
    fontSize: 12,
    color: "#999",
    marginTop: 5,
    textAlign: "center",
  },
  avatarContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 15,
  },
  avatarCard: {
    width: "30%",
    aspectRatio: 1,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarCardSelected: {
    borderColor: "#4CAF50",
    backgroundColor: "#E8F5E8",
  },
  navigationButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  prevButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderWidth: 2,
    borderColor: "#4CAF50",
    borderRadius: 25,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    gap: 8,
  },
  prevButtonText: {
    color: "#4CAF50",
    fontSize: 16,
    fontWeight: "bold",
  },
  nextButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#4CAF50",
    borderRadius: 25,
    gap: 8,
  },
  nextButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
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
    fontSize: 12,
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
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
    paddingRight: 10,
  },
  checkboxText: {
    flex: 1,
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
    marginLeft: 8,
  },
  linkText: {
    color: "#4CAF50",
    fontWeight: "bold",
  },
  registerButton: {
    backgroundColor: "#4CAF50",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
    borderRadius: 25,
    gap: 10,
    marginHorizontal: 20,
  },
  registerButtonDisabled: {
    backgroundColor: "#ccc",
  },
  registerButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  loginSection: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 20,
    gap: 5,
  },
  loginText: {
    fontSize: 16,
    color: "#2E7D32",
    textShadowColor: "rgba(255, 255, 255, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  loginLink: {
    fontSize: 16,
    color: "#FF6B35",
    fontWeight: "bold",
    textShadowColor: "rgba(255, 255, 255, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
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
  scrollView: {
    flex: 1,
  },
})
