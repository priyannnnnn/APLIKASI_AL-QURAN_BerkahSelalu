"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from "react-native"
import AsyncStorage from "@react-native-async-storage/async-storage"
import Icon from "react-native-vector-icons/MaterialIcons"
import Svg, { Circle } from "react-native-svg"

const { width } = Dimensions.get("window")

export default function Dashboard({ navigation }) {
  const [userStats, setUserStats] = useState({
    totalPoints: 80,
    maxPoints: 100,
    badges: [],
    recentActivity: [],
    categoryProgress: {
      environment: 0,
      health: 0,
      information: 0,
      math: 0,
      system: 0,
      monitoring: 0,
      localization: 0,
      community: 0,
      premium: 0,
    },
  })

  useEffect(() => {
    loadUserStats()
  }, [])

  const loadUserStats = async () => {
    try {
      const stats = await AsyncStorage.getItem("userStats")
      if (stats) {
        setUserStats(JSON.parse(stats))
      }
    } catch (error) {
      console.error("Error loading user stats:", error)
    }
  }

  const categoryCards = [
    {
      title: "Industrial Impact",
      icon: "business",
      progress: 0,
      description: "Learn about industrial impact on the environment",
    },
    {
      title: "Tree Care",
      icon: "eco",
      progress: 0,
      description: "Learn how to care for and protect trees",
    },
    {
      title: "Mathematics",
      icon: "calculate",
      progress: 0,
      description: "Fun basic mathematics practice",
    },
    {
      title: "Environment",
      icon: "public",
      progress: 0,
      description: "Learn how to protect the surrounding environment",
    },
  ]

  const additionalFeatures = [
    {
      id: "dynamic_qr",
      title: "Dynamic QR Code System",
      icon: "qr-code-scanner",
      description: "QR Code di flashcard tidak menyimpan soal langsung, hanya ID unik",
      tokenReward: 100,
      estimatedTime: "10 menit",
      difficulty: "easy",
      features: ["UpdateableContent", "NoReprint", "DatabaseDriven"],
      category: "system",
    },
    {
      id: "parental_dashboard",
      title: "Parental Dashboard & Monitoring",
      icon: "dashboard",
      description: "Dashboard untuk orang tua berisi progress, analitik, laporan",
      tokenReward: 200,
      estimatedTime: "20 menit",
      difficulty: "medium",
      features: ["ProgressTracking", "Analytics", "Reports"],
      category: "monitoring",
    },
    {
      id: "multi_language",
      title: "Multi-Language Localization",
      icon: "language",
      description: "Konten bisa disesuaikan dengan bahasa & budaya lokal",
      tokenReward: 150,
      estimatedTime: "15 menit",
      difficulty: "medium",
      features: ["i18n", "CulturalAdaptation", "AutoDetect"],
      category: "localization",
    },
    {
      id: "community_platform",
      title: "Community Platform – Parenting Hub",
      icon: "forum",
      description: "Platform sosial untuk orang tua sharing pengalaman parenting",
      tokenReward: 300,
      estimatedTime: "25 menit",
      difficulty: "hard",
      features: ["SocialPlatform", "ForumDiscussion", "ParentingTips"],
      category: "community",
    },
    {
      id: "premium_monetization",
      title: "Premium Monetization – Digital Certificate",
      icon: "verified",
      description: "Anak bisa menukar token dengan sertifikat digital verifiable",
      tokenReward: 500,
      estimatedTime: "30 menit",
      difficulty: "hard",
      features: ["DigitalCertificate", "BlockchainVerify", "TokenSystem"],
      category: "premium",
    },
  ]

  const CircularProgress = ({ progress, total, size = 120 }) => {
    const radius = (size - 20) / 2
    const circumference = 2 * Math.PI * radius
    const strokeDashoffset = circumference - (progress / total) * circumference

    return (
      <View style={styles.circularProgressContainer}>
        <Svg width={size} height={size} style={styles.circularProgressSvg}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="8"
            fill="transparent"
          />
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#ffffff"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </Svg>
        <View style={styles.circularProgressText}>
          <Text style={styles.progressNumber}>
            {progress}/{total}
          </Text>
          <Text style={styles.progressLabel}>KRISTAL</Text>
        </View>
      </View>
    )
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome!</Text>
        <Text style={styles.nameText}>Ludo Literacy Player</Text>
        <View style={styles.progressContainer}>
          <CircularProgress progress={userStats.totalPoints} total={userStats.maxPoints} />
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("QRScanner")}>
          <Icon name="qr-code-scanner" size={32} color="#2ECC71" />
          <Text style={styles.actionText}>Scan QR Code</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("Progress")}>
          <Icon name="emoji-events" size={32} color="#2ECC71" />
          <Text style={styles.actionText}>View Badges</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("Leaderboard")}>
          <Icon name="trending-up" size={32} color="#2ECC71" />
          <Text style={styles.actionText}>Ranking</Text>
        </TouchableOpacity>
      </View>

      {/* Category Cards */}
      <View style={styles.categoriesSection}>
        <Text style={styles.sectionTitle}>Learning Categories</Text>
        <View style={styles.categoriesContainer}>
          {categoryCards.map((category, index) => (
            <View key={index} style={styles.categoryCard}>
              <View style={styles.categoryContent}>
                <View style={styles.categoryIcon}>
                  <Icon name={category.icon} size={24} color="#2ECC71" />
                </View>
                <View style={styles.categoryInfo}>
                  <Text style={styles.categoryTitle}>{category.title}</Text>
                  <Text style={styles.categoryDescription}>{category.description}</Text>
                </View>
                <View style={styles.categoryProgress}>
                  <Text style={styles.progressPercentage}>{category.progress}%</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Additional Features Section */}
      <View style={styles.categoriesSection}>
        <Text style={styles.sectionTitle}>Additional Features</Text>
        <View style={styles.categoriesContainer}>
          {additionalFeatures.map((feature, index) => (
            <TouchableOpacity key={feature.id || index} style={styles.categoryCard}>
              <View style={styles.categoryContent}>
                <View style={styles.categoryIcon}>
                  <Icon name={feature.icon} size={24} color="#2ECC71" />
                </View>
                <View style={styles.categoryInfo}>
                  <Text style={styles.categoryTitle}>{feature.title}</Text>
                  <Text style={styles.categoryDescription}>{feature.description}</Text>
                  <View style={styles.cardFeatures}>
                    <Text style={styles.tokenReward}>🪙 {feature.tokenReward || 0} tokens</Text>
                    <Text style={styles.estimatedTime}>⏱️ {feature.estimatedTime || "15 menit"}</Text>
                  </View>
                  {feature.features && (
                    <View style={styles.featuresList}>
                      {feature.features.slice(0, 2).map((featureTag, idx) => (
                        <Text key={idx} style={styles.featureTag}>
                          #{featureTag}
                        </Text>
                      ))}
                    </View>
                  )}
                </View>
                <View style={styles.categoryProgress}>
                  <Text style={styles.progressPercentage}>{userStats.categoryProgress[feature.category] || 0}%</Text>
                  <Text style={styles.difficultyBadge}>{feature.difficulty || "medium"}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "#2ECC71",
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
    alignItems: "center",
    background: "linear-gradient(135deg, #2ECC71 0%, #27AE60 100%)",
  },
  welcomeText: {
    color: "white",
    fontSize: 18,
    textAlign: "center",
    marginBottom: 5,
  },
  nameText: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },
  progressContainer: {
    alignItems: "center",
  },
  circularProgressContainer: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  circularProgressSvg: {
    transform: [{ rotate: "-90deg" }],
  },
  circularProgressText: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  progressNumber: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  progressLabel: {
    color: "white",
    fontSize: 12,
    letterSpacing: 1,
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: -20,
    gap: 10,
  },
  actionCard: {
    flex: 1,
    backgroundColor: "#E8F5E8",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionText: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
    color: "#333",
  },
  categoriesSection: {
    padding: 20,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
  },
  categoriesContainer: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 5,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  categoryCard: {
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    paddingVertical: 15,
    paddingHorizontal: 15,
  },
  categoryContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  categoryIcon: {
    width: 40,
    height: 40,
    backgroundColor: "#E8F5E8",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  categoryDescription: {
    fontSize: 12,
    color: "#666",
  },
  categoryProgress: {
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 40,
    backgroundColor: "#f8f9fa",
    borderRadius: 20,
  },
  progressPercentage: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#666",
  },
  cardFeatures: {
    flexDirection: "row",
    marginTop: 8,
    gap: 15,
  },
  tokenReward: {
    fontSize: 11,
    color: "#F39C12",
    fontWeight: "600",
  },
  estimatedTime: {
    fontSize: 11,
    color: "#3498DB",
    fontWeight: "600",
  },
  featuresList: {
    flexDirection: "row",
    marginTop: 6,
    gap: 8,
  },
  featureTag: {
    fontSize: 10,
    color: "#2ECC71",
    backgroundColor: "#E8F5E8",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    fontWeight: "500",
  },
  difficultyBadge: {
    fontSize: 10,
    color: "#666",
    marginTop: 4,
    textTransform: "capitalize",
  },
})
