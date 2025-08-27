import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"

const { width, height } = Dimensions.get("window")

export default function StartScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Background Pattern */}
      <View style={styles.backgroundPattern}>
        <View style={[styles.circle, styles.circle1]} />
        <View style={[styles.circle, styles.circle2]} />
        <View style={[styles.circle, styles.circle3]} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Logo/Icon */}
        <View style={styles.logoContainer}>
          <Icon name="school" size={80} color="#4CAF50" />
          <Text style={styles.appName}>Ludo Literasi</Text>
          <Text style={styles.tagline}>Belajar Sambil Bermain</Text>
        </View>

        {/* Features */}
        <View style={styles.featuresContainer}>
          <View style={styles.featureItem}>
            <Icon name="qr-code-scanner" size={24} color="#4CAF50" />
            <Text style={styles.featureText}>Scan QR Code</Text>
          </View>
          <View style={styles.featureItem}>
            <Icon name="emoji-events" size={24} color="#FF9800" />
            <Text style={styles.featureText}>Kumpulkan Badge</Text>
          </View>
          <View style={styles.featureItem}>
            <Icon name="people" size={24} color="#2196F3" />
            <Text style={styles.featureText}>Kompetisi Seru</Text>
          </View>
        </View>

        {/* Description */}
        <Text style={styles.description}>
          Aplikasi pendamping board game edukatif yang menggabungkan pembelajaran literasi dengan mekanisme poin, badge,
          dan leaderboard.
        </Text>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.startButton} onPress={() => navigation.navigate("Main")}>
            <Text style={styles.startButtonText}>Mulai Bermain</Text>
            <Icon name="arrow-forward" size={20} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate("Login")}>
            <Text style={styles.loginButtonText}>Masuk</Text>
          </TouchableOpacity>
        </View>

        {/* Register Link */}
        <TouchableOpacity style={styles.registerLink} onPress={() => navigation.navigate("Register")}>
          <Text style={styles.registerText}>
            Belum punya akun? <Text style={styles.registerLinkText}>Daftar di sini</Text>
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Wave */}
      <View style={styles.bottomWave} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  backgroundPattern: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  circle: {
    position: "absolute",
    borderRadius: 1000,
    opacity: 0.1,
  },
  circle1: {
    width: 200,
    height: 200,
    backgroundColor: "#4CAF50",
    top: -50,
    right: -50,
  },
  circle2: {
    width: 150,
    height: 150,
    backgroundColor: "#FF9800",
    bottom: 100,
    left: -30,
  },
  circle3: {
    width: 100,
    height: 100,
    backgroundColor: "#2196F3",
    top: "40%",
    right: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  appName: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333",
    marginTop: 15,
  },
  tagline: {
    fontSize: 16,
    color: "#666",
    marginTop: 5,
  },
  featuresContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginBottom: 30,
  },
  featureItem: {
    alignItems: "center",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 15,
    elevation: 2,
    minWidth: 80,
  },
  featureText: {
    fontSize: 12,
    color: "#333",
    marginTop: 8,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 40,
  },
  buttonContainer: {
    width: "100%",
    gap: 15,
  },
  startButton: {
    backgroundColor: "#4CAF50",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
    borderRadius: 25,
    elevation: 3,
    gap: 10,
  },
  startButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  loginButton: {
    backgroundColor: "white",
    alignItems: "center",
    padding: 18,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "#4CAF50",
    elevation: 2,
  },
  loginButtonText: {
    color: "#4CAF50",
    fontSize: 16,
    fontWeight: "bold",
  },
  registerLink: {
    marginTop: 20,
  },
  registerText: {
    fontSize: 14,
    color: "#666",
  },
  registerLinkText: {
    color: "#4CAF50",
    fontWeight: "bold",
  },
  bottomWave: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: "#4CAF50",
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    opacity: 0.1,
  },
})
