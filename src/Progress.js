"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, ScrollView, Dimensions } from "react-native"
import { Card, ProgressBar } from "react-native-paper"
import AsyncStorage from "@react-native-async-storage/async-storage"
import Icon from "react-native-vector-icons/MaterialIcons"

const { width } = Dimensions.get("window")

export default function Progress() {
  const [userStats, setUserStats] = useState({
    totalPoints: 0,
    badges: [],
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

  const allBadges = [
    {
      name: "Eco Saver",
      emoji: "🌱",
      description: "Jawab 5 soal lingkungan dengan benar",
      category: "environment",
      threshold: 50,
    },
    {
      name: "Health Hero",
      emoji: "❤️",
      description: "Jawab 5 soal kesehatan dengan benar",
      category: "health",
      threshold: 50,
    },
    {
      name: "Math Master",
      emoji: "🧮",
      description: "Jawab 5 soal matematika dengan benar",
      category: "math",
      threshold: 50,
    },
    {
      name: "Info Detective",
      emoji: "🔍",
      description: "Jawab 5 soal informasi dengan benar",
      category: "information",
      threshold: 50,
    },
    { name: "Super Learner", emoji: "⭐", description: "Kumpulkan 100 poin total", category: "total", threshold: 100 },
    {
      name: "Quiz Champion",
      emoji: "🏆",
      description: "Jawab 20 soal dengan benar",
      category: "total",
      threshold: 200,
    },
  ]

  const categoryData = [
    {
      name: "Dampak Industri",
      key: "environment",
      color: "#F44336",
      icon: "business",
      progress: userStats.categoryProgress.environment,
    },
    {
      name: "Merawat Pohon",
      key: "health",
      color: "#FFC107",
      icon: "eco",
      progress: userStats.categoryProgress.health,
    },
    {
      name: "Matematika",
      key: "math",
      color: "#2196F3",
      icon: "calculate",
      progress: userStats.categoryProgress.math,
    },
    {
      name: "Lingkungan",
      key: "information",
      color: "#4CAF50",
      icon: "public",
      progress: userStats.categoryProgress.information,
    },
  ]

  const getBadgeStatus = (badge) => {
    const earned = userStats.badges.find((b) => b.name === badge.name)
    if (earned) return "earned"

    let currentProgress = 0
    if (badge.category === "total") {
      currentProgress = userStats.totalPoints
    } else {
      currentProgress = userStats.categoryProgress[badge.category] * 100
    }

    return currentProgress >= badge.threshold ? "earned" : "locked"
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Progress & Badge</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Icon name="star" size={24} color="#FFC107" />
            <Text style={styles.statValue}>{userStats.totalPoints}</Text>
            <Text style={styles.statLabel}>Total Poin</Text>
          </View>
          <View style={styles.statItem}>
            <Icon name="emoji-events" size={24} color="#FF9800" />
            <Text style={styles.statValue}>{userStats.badges.length}</Text>
            <Text style={styles.statLabel}>Badge</Text>
          </View>
        </View>
      </View>

      {/* Category Progress */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Progress Kategori</Text>
        {categoryData.map((category, index) => (
          <Card key={index} style={styles.categoryCard}>
            <Card.Content>
              <View style={styles.categoryHeader}>
                <View style={styles.categoryInfo}>
                  <Icon name={category.icon} size={24} color={category.color} />
                  <Text style={styles.categoryName}>{category.name}</Text>
                </View>
                <Text style={styles.categoryPercentage}>{Math.round(category.progress * 100)}%</Text>
              </View>
              <ProgressBar progress={category.progress} color={category.color} style={styles.progressBar} />
            </Card.Content>
          </Card>
        ))}
      </View>

      {/* Badges Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Koleksi Badge</Text>
        <View style={styles.badgesGrid}>
          {allBadges.map((badge, index) => {
            const status = getBadgeStatus(badge)
            return (
              <Card
                key={index}
                style={[styles.badgeCard, status === "earned" ? styles.earnedBadge : styles.lockedBadge]}
              >
                <Card.Content style={styles.badgeContent}>
                  <Text style={[styles.badgeEmoji, status === "locked" && styles.lockedEmoji]}>
                    {status === "locked" ? "🔒" : badge.emoji}
                  </Text>
                  <Text style={[styles.badgeName, status === "locked" && styles.lockedText]}>{badge.name}</Text>
                  <Text style={[styles.badgeDescription, status === "locked" && styles.lockedText]}>
                    {badge.description}
                  </Text>
                  {status === "earned" && (
                    <View style={styles.earnedIndicator}>
                      <Icon name="check-circle" size={20} color="#4CAF50" />
                      <Text style={styles.earnedText}>Diperoleh!</Text>
                    </View>
                  )}
                </Card.Content>
              </Card>
            )
          })}
        </View>
      </View>

      {/* Achievement Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ringkasan Pencapaian</Text>
        <Card style={styles.summaryCard}>
          <Card.Content>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Soal Dijawab Benar:</Text>
              <Text style={styles.summaryValue}>{Math.floor(userStats.totalPoints / 10)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Badge Terkumpul:</Text>
              <Text style={styles.summaryValue}>
                {userStats.badges.length}/{allBadges.length}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Kategori Terfavorit:</Text>
              <Text style={styles.summaryValue}>
                {categoryData.reduce((prev, current) => (prev.progress > current.progress ? prev : current)).name}
              </Text>
            </View>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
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
  },
  headerTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 15,
    borderRadius: 10,
    minWidth: 100,
  },
  statValue: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 5,
  },
  statLabel: {
    color: "white",
    fontSize: 12,
    marginTop: 2,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
  },
  categoryCard: {
    marginBottom: 10,
    elevation: 2,
  },
  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  categoryInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
    color: "#333",
  },
  categoryPercentage: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#666",
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  badgesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  badgeCard: {
    width: (width - 50) / 2,
    marginBottom: 15,
    elevation: 2,
  },
  earnedBadge: {
    borderColor: "#4CAF50",
    borderWidth: 2,
  },
  lockedBadge: {
    opacity: 0.6,
  },
  badgeContent: {
    alignItems: "center",
    minHeight: 120,
  },
  badgeEmoji: {
    fontSize: 30,
    marginBottom: 8,
  },
  lockedEmoji: {
    opacity: 0.5,
  },
  badgeName: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5,
    color: "#333",
  },
  badgeDescription: {
    fontSize: 11,
    textAlign: "center",
    color: "#666",
    marginBottom: 8,
  },
  lockedText: {
    color: "#999",
  },
  earnedIndicator: {
    flexDirection: "row",
    alignItems: "center",
  },
  earnedText: {
    fontSize: 12,
    color: "#4CAF50",
    marginLeft: 5,
    fontWeight: "bold",
  },
  summaryCard: {
    elevation: 2,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  summaryLabel: {
    fontSize: 16,
    color: "#333",
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4CAF50",
  },
})
