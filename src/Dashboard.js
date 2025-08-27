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
      title: "Dampak Industri",
      icon: "business",
      progress: 0,
      description: "Pelajari dampak industri pada lingkungan",
    },
    {
      title: "Merawat Pohon",
      icon: "eco",
      progress: 0,
      description: "Belajar cara merawat dan menjaga pohon",
    },
    {
      title: "Matematika",
      icon: "calculate",
      progress: 0,
      description: "Latihan matematika dasar yang menyenangkan",
    },
    {
      title: "Lingkungan",
      icon: "public",
      progress: 0,
      description: "Pelajari cara menjaga lingkungan sekitar",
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
        <Text style={styles.welcomeText}>Selamat Datang!</Text>
        <Text style={styles.nameText}>Pemain Ludo Literasi</Text>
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
          <Text style={styles.actionText}>Lihat Badge</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("Leaderboard")}>
          <Icon name="trending-up" size={32} color="#2ECC71" />
          <Text style={styles.actionText}>Ranking</Text>
        </TouchableOpacity>
      </View>

      {/* Category Cards */}
      <View style={styles.categoriesSection}>
        <Text style={styles.sectionTitle}>Kategori Pembelajaran</Text>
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
})
