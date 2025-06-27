"use client"

import { useState, useEffect } from "react"
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions, StatusBar, Alert, Image } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"
import auth from "@react-native-firebase/auth"

const { width, height } = Dimensions.get("window")

const Main = ({ navigation }) => {
  const [user, setUser] = useState(null)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const currentUser = auth().currentUser
    setUser(currentUser)

    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          try {
            await auth().signOut()
            navigation.replace("Login")
          } catch (error) {
            Alert.alert("Error", "Failed to logout")
          }
        },
      },
    ])
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
  }

  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    })
  }

  const mainFeatures = [
    {
      id: 1,
      title: "Deteksi Gerakan Salat AR",
      subtitle: "Panduan gerakan salat dengan teknologi AR",
      icon: "visibility",
      bgColor: "#E8F5E8",
      textColor: "#0D4C55",
      iconBg: "#0D4C55",
      description: "Menggunakan AR untuk mendeteksi posisi tubuh saat salat",
      screen: "ARPrayerSuccess",
    },
    {
      id: 2,
      title: "Pengenalan Suara Bacaan",
      subtitle: "Analisis bacaan Al-Fatihah dan Tajwid",
      icon: "mic",
      bgColor: "#E3F2FD",
      textColor: "#30676E",
      iconBg: "#30676E",
      description: "Speech recognition untuk penilaian makhraj dan kelancaran",
      screen: "PrayerVoiceRecognition",
    },
    {
      id: 3,
      title: "QR Scan Al-Qur'an Tajwid",
      subtitle: "Panduan tajwid interaktif dengan QR code",
      icon: "qr-code-scanner",
      bgColor: "#F0F8FF",
      textColor: "#4C94A0",
      iconBg: "#4C94A0",
      description: "Scan mushaf untuk panduan tajwid dan audio pelafalan",
      screen: "QRScanner",
    },
    // {
    //   id: 4,
    //   title: "PrayerVoiceRecognitionSuccess",
    //   subtitle: "Panduan tajwid interaktif dengan QR code",
    //   icon: "qr-code-scanner",
    //   bgColor: "#F0F8FF",
    //   textColor: "#4C94A0",
    //   iconBg: "#4C94A0",
    //   description: "Scan mushaf untuk panduan tajwid dan audio pelafalan",
    //   screen: "PrayerVoiceRecognitionSuccess",
    // },
  ]

  const supportingFeatures = [
    {
      id: 1,
      title: "Profil & Pelacakan",
      subtitle: "Progres ibadah harian",
      icon: "trending-up",
      color: "#0D4C55",
      screen: "ProfileProgress",
    },
    {
      id: 2,
      title: "Modul Belajar Tajwid",
      subtitle: "Doa harian & hukum bacaan",
      icon: "school",
      color: "#30676E",
      screen: "TajwidLearning",
    },
    {
      id: 3,
      title: "Doa Harian",
      subtitle: "Koleksi doa sehari-hari",
      icon: "menu-book",
      color: "#4C94A0",
      screen: "DailyPrayers",
    },
    {
      id: 4,
      title: "Tantangan & Lencana",
      subtitle: "Sistem gamifikasi harian",
      icon: "emoji-events",
      color: "#0D4C55",
      screen: "ChallengesBadges",
    },
    {
      id: 5,
      title: "Mode Keluarga",
      subtitle: "Pantau progres anak",
      icon: "family-restroom",
      color: "#30676E",
      screen: "FamilyMode",
    },
    {
      id: 6,
      title: "Preview Fitur",
      subtitle: "Lihat semua fitur pendukung",
      icon: "preview",
      color: "#4C94A0",
      screen: "ARPrayerDetection",
    },
  ]

  const handleFeaturePress = (feature) => {
    if (feature.screen === "ARPrayerDetection") {
      // Randomly show success or analysis screen for demo
      const showSuccess = Math.random() > 0.5
      if (showSuccess) {
        navigation.navigate("ARPrayerSuccess")
      } else {
        navigation.navigate("ARPrayerDetection")
      }
    } else if (feature.screen === "QRScanner") {
      navigation.navigate("QRTajwidScanner")
    }  else if (feature.screen) {
      navigation.navigate(feature.screen)
    } else {
      Alert.alert(feature.title, feature.description)
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D4C55" barStyle="light-content" />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Enhanced Prayer Time Header */}
        <View style={styles.prayerTimeHeader}>
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.backButton}>
              <Icon name="arrow-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>LLRL Therapy Glasses</Text>
            <TouchableOpacity style={styles.menuButton} onPress={handleLogout}>
              <Icon name="more-vert" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.locationContainer}>
            <Icon name="location-on" size={16} color="#FFFFFF" />
            <Text style={styles.locationText}>Jakarta, Indonesia</Text>
            <Icon name="keyboard-arrow-down" size={16} color="#FFFFFF" />
          </View>

          {/* Enhanced Main Prayer Card */}
          <View style={styles.mainPrayerCard}>
            <View style={styles.prayerCardContent}>
              <View style={styles.prayerCardLeft}>
                <Text style={styles.hijriDate}>Dhu'l-Qi'dah 25</Text>
                <Text style={styles.gregorianDate}>{formatDate(currentTime)}</Text>
                <Text style={styles.currentPrayerTime}>Dzuhur 11:40</Text>
                <View style={styles.nextPrayerInfo}>
                  <Icon name="schedule" size={16} color="#FFFFFF" />
                  <Text style={styles.nextPrayerText}>Ashar dalam 3 jam 19 menit</Text>
                </View>
              </View>
              <View style={styles.prayerCardRight}>
                <Image source={require("./image/logooo.png")} style={styles.mosqueImage} resizeMode="contain" />
              </View>
            </View>
          </View>

          {/* Enhanced Daily Worship Reminder */}
          <View style={styles.reminderCard}>
            <View style={styles.reminderIconContainer}>
              <Icon name="notifications-active" size={20} color="#0D4C55" />
            </View>
            <Text style={styles.reminderText}>Pengingat Ibadah Harian</Text>
            <View style={styles.reminderBadge}>
              <Text style={styles.reminderBadgeText}>3</Text>
            </View>
          </View>
        </View>

        {/* Find Mosque Button */}
        <TouchableOpacity style={styles.findMosqueButton}>
          <View style={styles.findMosqueIconContainer}>
            <Icon name="place" size={20} color="#FFFFFF" />
          </View>
          <Text style={styles.findMosqueText}>Find nearest mosque</Text>
          <Icon name="chevron-right" size={20} color="#4C94A0" />
        </TouchableOpacity>

        {/* Main Features Section (Replacing Prayer Times Grid) */}
        <View style={styles.mainFeaturesSection}>
          <Text style={styles.sectionTitle}>Fitur Utama</Text>
          <View style={styles.mainFeaturesGrid}>
            {mainFeatures.map((feature, index) => (
              <TouchableOpacity
                key={feature.id}
                style={[
                  styles.mainFeatureCard,
                  { backgroundColor: feature.bgColor },
                  index === 0 && styles.activeFeatureCard,
                ]}
                onPress={() => handleFeaturePress(feature)}
              >
                <View style={styles.featureCardHeader}>
                  <Text style={[styles.featureCardTitle, { color: feature.textColor }]}>{feature.title}</Text>
                  <View style={[styles.featureIconContainer, { backgroundColor: feature.iconBg }]}>
                    <Icon name={feature.icon} size={24} color="#FFFFFF" />
                  </View>
                </View>
                <Text style={[styles.featureCardSubtitle, { color: feature.textColor }]}>{feature.subtitle}</Text>
                <View style={styles.featureCardFooter}>
                  <View style={styles.progressIndicator}>
                    <View style={[styles.progressBar, { backgroundColor: feature.iconBg }]} />
                  </View>
                  <Text style={[styles.progressText, { color: feature.textColor }]}>75%</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Supporting Features Section */}
        <View style={styles.featuresSection}>
          <View style={styles.featuresHeader}>
            <Text style={styles.sectionTitle}>Fitur Pendukung</Text>
            <TouchableOpacity style={styles.previewAllButton} onPress={() => navigation.navigate("FeaturesPreview")}>
              <Text style={styles.previewAllText}>Preview Semua</Text>
              <Icon name="visibility" size={16} color="#0D4C55" />
            </TouchableOpacity>
          </View>
          <View style={styles.supportingFeaturesGrid}>
            {supportingFeatures.map((feature) => (
              <TouchableOpacity
                key={feature.id}
                style={[styles.supportingFeatureCard, { borderLeftColor: feature.color }]}
                onPress={() => handleFeaturePress(feature)}
              >
                <View style={[styles.supportingIconContainer, { backgroundColor: feature.color }]}>
                  <Icon name={feature.icon} size={20} color="#FFFFFF" />
                </View>
                <View style={styles.supportingFeatureText}>
                  <Text style={styles.supportingFeatureTitle}>{feature.title}</Text>
                  <Text style={styles.supportingFeatureSubtitle}>{feature.subtitle}</Text>
                </View>
                <Icon name="chevron-right" size={16} color="#CCC" />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* User Greeting */}
        <View style={styles.userSection}>
          <View style={styles.userAvatar}>
            <Icon name="person" size={32} color="#0D4C55" />
          </View>
          <Text style={styles.greeting}>Assalamualaikum,</Text>
          <Text style={styles.userName}>{user?.displayName || "Abdul Qadir"}</Text>
          <Text style={styles.motivationText}>Semoga ibadah hari ini berkah dan diterima Allah SWT</Text>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FFFE",
  },
  content: {
    flex: 1,
  },
  // Enhanced Prayer Time Header
  prayerTimeHeader: {
    backgroundColor: "#0D4C55",
    paddingTop: 50,
    paddingBottom: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: "#0D4C55",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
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
  menuButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 25,
    alignSelf: "center",
  },
  locationText: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "500",
  },
  mainPrayerCard: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  prayerCardContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  prayerCardLeft: {
    flex: 1,
  },
  hijriDate: {
    fontSize: 14,
    color: "#FFFFFF",
    opacity: 0.9,
    marginBottom: 4,
  },
  gregorianDate: {
    fontSize: 12,
    color: "#FFFFFF",
    opacity: 0.8,
    marginBottom: 12,
  },
  currentPrayerTime: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  nextPrayerInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  nextPrayerText: {
    fontSize: 12,
    color: "#FFFFFF",
    opacity: 0.9,
  },
  prayerCardRight: {
    marginLeft: 20,
  },
  mosqueImage: {
    width: 60,
    height: 60,
    tintColor: "#FFFFFF",
    opacity: 0.8,
  },
  reminderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  reminderIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E8F5E8",
    justifyContent: "center",
    alignItems: "center",
  },
  reminderText: {
    flex: 1,
    fontSize: 16,
    color: "#0D4C55",
    fontWeight: "600",
  },
  reminderBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#DC2626",
    justifyContent: "center",
    alignItems: "center",
  },
  reminderBadgeText: {
    fontSize: 12,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  findMosqueButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 18,
    margin: 20,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  findMosqueIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#4C94A0",
    justifyContent: "center",
    alignItems: "center",
  },
  findMosqueText: {
    flex: 1,
    fontSize: 16,
    color: "#0D4C55",
    fontWeight: "600",
  },
  // Main Features Section (Replacing Prayer Times)
  mainFeaturesSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 15,
  },
  mainFeaturesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 15,
  },
  mainFeatureCard: {
    width: (width - 70) / 2,
    borderRadius: 18,
    padding: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    minHeight: 140,
  },
  activeFeatureCard: {
    borderWidth: 2,
    borderColor: "#0D4C55",
    shadowOpacity: 0.2,
  },
  featureCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  featureCardTitle: {
    fontSize: 14,
    fontWeight: "bold",
    flex: 1,
    marginRight: 8,
    lineHeight: 18,
  },
  featureIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  featureCardSubtitle: {
    fontSize: 11,
    opacity: 0.8,
    marginBottom: 15,
    lineHeight: 14,
  },
  featureCardFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: "auto",
  },
  progressIndicator: {
    flex: 1,
    height: 4,
    backgroundColor: "rgba(0,0,0,0.1)",
    borderRadius: 2,
  },
  progressBar: {
    width: "75%",
    height: "100%",
    borderRadius: 2,
  },
  progressText: {
    fontSize: 12,
    fontWeight: "600",
  },
  featuresSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  featuresHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  previewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#E8F5E8",
    borderRadius: 15,
  },
  previewAllText: {
    fontSize: 12,
    color: "#0D4C55",
    fontWeight: "600",
  },
  supportingFeaturesGrid: {
    gap: 12,
  },
  supportingFeatureCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    borderLeftWidth: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  supportingIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  supportingFeatureText: {
    flex: 1,
  },
  supportingFeatureTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 2,
  },
  supportingFeatureSubtitle: {
    fontSize: 12,
    color: "#666",
  },
  userSection: {
    paddingHorizontal: 20,
    paddingVertical: 25,
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  userAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#E8F5E8",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  greeting: {
    fontSize: 16,
    color: "#666",
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 8,
  },
  motivationText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    lineHeight: 20,
  },
  bottomSpacing: {
    height: 30,
  },
})

export default Main
