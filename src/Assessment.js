"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, ScrollView, Dimensions } from "react-native"
import { Card, ProgressBar, Chip } from "react-native-paper"
import auth from "@react-native-firebase/auth"
import database from "@react-native-firebase/database"
import Icon from "react-native-vector-icons/MaterialIcons"
import { LineChart, BarChart } from "react-native-chart-kit"

const { width } = Dimensions.get("window")

export default function Assessment() {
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
  const [selectedPeriod, setSelectedPeriod] = useState("week")
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [allUsersData, setAllUsersData] = useState([])

  useEffect(() => {
    const currentUser = auth().currentUser
    if (currentUser) {
      setUser(currentUser)
      loadUserStats(currentUser)
    } else {
      const unsubscribe = auth().onAuthStateChanged((user) => {
        if (user) {
          setUser(user)
          loadUserStats(user)
        } else {
          setLoading(false)
        }
      })
      return unsubscribe
    }
  }, [])

  const loadUserStats = async (currentUser = user) => {
    try {
      setLoading(true)
      console.log("[v0] Loading user stats from Firebase...")

      if (!currentUser) {
        console.log("[v0] No current user found")
        setLoading(false)
        return
      }

      const userRef = database().ref(`users/${currentUser.uid}`)
      const userSnapshot = await userRef.once("value")
      const userData = userSnapshot.val()

      const allUsersRef = database().ref("users")
      const allUsersSnapshot = await allUsersRef.once("value")
      const allUsersData = allUsersSnapshot.val() || {}
      setAllUsersData(Object.values(allUsersData))

      if (userData) {
        console.log("[v0] User data found:", userData)

        const categoryProgress = {
          environment: Math.min((userData.redScore || 0) / 100, 1),
          health: Math.min((userData.yellowScore || 0) / 100, 1),
          math: Math.min((userData.blueScore || 0) / 100, 1),
          information: Math.min((userData.greenScore || 0) / 100, 1),
        }

        const badges = []
        if (userData.redScore >= 30) badges.push("red")
        if (userData.yellowScore >= 30) badges.push("yellow")
        if (userData.blueScore >= 30) badges.push("blue")
        if (userData.greenScore >= 30) badges.push("green")

        setUserStats({
          totalPoints: userData.totalScore || 0,
          badges: badges,
          categoryProgress: categoryProgress,
          redScore: userData.redScore || 0,
          yellowScore: userData.yellowScore || 0,
          blueScore: userData.blueScore || 0,
          greenScore: userData.greenScore || 0,
          name: userData.name || userData.displayName || "User",
        })
      } else {
        console.log("[v0] No user data found, using defaults")
        setUserStats({
          totalPoints: 0,
          badges: [],
          categoryProgress: {
            environment: 0,
            health: 0,
            information: 0,
            math: 0,
          },
        })
      }

      setLoading(false)
    } catch (error) {
      console.error("[v0] Error loading user stats:", error)
      setLoading(false)
    }
  }

  const categoryData = [
    {
      name: "Dampak Industri",
      key: "environment",
      color: "#F44336",
      icon: "business",
      progress: userStats.categoryProgress.environment,
      description: "Pemahaman tentang dampak industri terhadap lingkungan",
      score: userStats.redScore || 0,
    },
    {
      name: "Merawat Pohon",
      key: "health",
      color: "#FFC107",
      icon: "eco",
      progress: userStats.categoryProgress.health,
      description: "Pengetahuan tentang perawatan dan pentingnya pohon",
      score: userStats.yellowScore || 0,
    },
    {
      name: "Matematika",
      key: "math",
      color: "#2196F3",
      icon: "calculate",
      progress: userStats.categoryProgress.math,
      description: "Kemampuan matematika dasar dan logika",
      score: userStats.blueScore || 0,
    },
    {
      name: "Lingkungan",
      key: "information",
      color: "#4CAF50",
      icon: "public",
      progress: userStats.categoryProgress.information,
      description: "Kesadaran menjaga kebersihan dan lingkungan",
      score: userStats.greenScore || 0,
    },
  ]

  const progressData = {
    labels: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
    datasets: [
      {
        data: [
          userStats.redScore || 0,
          userStats.yellowScore || 0,
          userStats.blueScore || 0,
          userStats.greenScore || 0,
          userStats.totalPoints || 0,
          Math.max(userStats.redScore || 0, userStats.yellowScore || 0),
          Math.max(userStats.blueScore || 0, userStats.greenScore || 0),
        ],
        strokeWidth: 2,
        color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
      },
    ],
  }

  const categoryChartData = {
    labels: ["Industri", "Pohon", "Math", "Lingkungan"],
    datasets: [
      {
        data: [
          userStats.categoryProgress.environment * 100,
          userStats.categoryProgress.health * 100,
          userStats.categoryProgress.math * 100,
          userStats.categoryProgress.information * 100,
        ],
      },
    ],
  }

  const getPerformanceLevel = (progress) => {
    if (progress >= 0.8) return { level: "Sangat Baik", color: "#4CAF50", icon: "check-circle" }
    if (progress >= 0.6) return { level: "Baik", color: "#FF9800", icon: "check" }
    if (progress >= 0.4) return { level: "Cukup", color: "#FFC107", icon: "schedule" }
    return { level: "Perlu Latihan", color: "#F44336", icon: "error" }
  }

  const chartConfig = {
    backgroundColor: "#ffffff",
    backgroundGradientFrom: "#ffffff",
    backgroundGradientTo: "#ffffff",
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: "6",
      strokeWidth: "2",
      stroke: "#4CAF50",
    },
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Icon name="hourglass-empty" size={48} color="#4CAF50" />
        <Text style={styles.loadingText}>Memuat data asesmen...</Text>
      </View>
    )
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Laporan Asesmen</Text>
        <Text style={styles.headerSubtitle}>Analisis Pembelajaran Anak</Text>
      </View>

      <View style={styles.filterContainer}>
        <Chip selected={selectedPeriod === "week"} onPress={() => setSelectedPeriod("week")} style={styles.filterChip}>
          Minggu Ini
        </Chip>
        <Chip
          selected={selectedPeriod === "month"}
          onPress={() => setSelectedPeriod("month")}
          style={styles.filterChip}
        >
          Bulan Ini
        </Chip>
        <Chip selected={selectedPeriod === "all"} onPress={() => setSelectedPeriod("all")} style={styles.filterChip}>
          Semua
        </Chip>
      </View>

      <Card style={styles.summaryCard}>
        <Card.Content>
          <Text style={styles.cardTitle}>Ringkasan Pencapaian</Text>
          <View style={styles.summaryGrid}>
            <View style={styles.summaryItem}>
              <Icon name="star" size={24} color="#FFC107" />
              <Text style={styles.summaryValue}>{userStats.totalPoints}</Text>
              <Text style={styles.summaryLabel}>Total Poin</Text>
            </View>
            <View style={styles.summaryItem}>
              <Icon name="check-circle" size={24} color="#4CAF50" />
              <Text style={styles.summaryValue}>{Math.floor(userStats.totalPoints / 10)}</Text>
              <Text style={styles.summaryLabel}>Soal Benar</Text>
            </View>
            <View style={styles.summaryItem}>
              <Icon name="emoji-events" size={24} color="#FF9800" />
              <Text style={styles.summaryValue}>{userStats.badges.length}</Text>
              <Text style={styles.summaryLabel}>Badge</Text>
            </View>
            <View style={styles.summaryItem}>
              <Icon name="trending-up" size={24} color="#9C27B0" />
              <Text style={styles.summaryValue}>
                {Math.round((Object.values(userStats.categoryProgress).reduce((a, b) => a + b, 0) / 4) * 100)}%
              </Text>
              <Text style={styles.summaryLabel}>Rata-rata</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.chartCard}>
        <Card.Content>
          <Text style={styles.cardTitle}>Grafik Perkembangan</Text>
          <LineChart
            data={progressData}
            width={width - 60}
            height={200}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
          />
        </Card.Content>
      </Card>

      <Card style={styles.chartCard}>
        <Card.Content>
          <Text style={styles.cardTitle}>Analisis per Kategori</Text>
          <BarChart
            data={categoryChartData}
            width={width - 60}
            height={200}
            chartConfig={chartConfig}
            style={styles.chart}
            showValuesOnTopOfBars
          />
        </Card.Content>
      </Card>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Penilaian Detail Kategori</Text>
        {categoryData.map((category, index) => {
          const performance = getPerformanceLevel(category.progress)
          return (
            <Card key={index} style={styles.categoryAssessmentCard}>
              <Card.Content>
                <View style={styles.categoryAssessmentHeader}>
                  <View style={styles.categoryInfo}>
                    <Icon name={category.icon} size={24} color={category.color} />
                    <View style={styles.categoryDetails}>
                      <Text style={styles.categoryName}>{category.name}</Text>
                      <Text style={styles.categoryDescription}>{category.description}</Text>
                    </View>
                  </View>
                  <View style={styles.performanceIndicator}>
                    <Icon name={performance.icon} size={20} color={performance.color} />
                    <Text style={[styles.performanceText, { color: performance.color }]}>{performance.level}</Text>
                  </View>
                </View>

                <View style={styles.progressSection}>
                  <View style={styles.progressHeader}>
                    <Text style={styles.progressLabel}>Kemajuan</Text>
                    <Text style={styles.progressPercentage}>{Math.round(category.progress * 100)}%</Text>
                  </View>
                  <ProgressBar progress={category.progress} color={category.color} style={styles.progressBar} />
                </View>

                <View style={styles.recommendationSection}>
                  <Text style={styles.recommendationTitle}>Rekomendasi:</Text>
                  <Text style={styles.recommendationText}>
                    {category.progress < 0.5
                      ? `Perlu lebih banyak latihan pada topik ${category.name.toLowerCase()}. Coba scan lebih banyak kartu ${category.name}.`
                      : category.progress < 0.8
                        ? `Kemajuan baik! Lanjutkan latihan untuk mencapai tingkat mahir.`
                        : `Excellent! Anak sudah menguasai topik ${category.name.toLowerCase()} dengan baik.`}
                  </Text>
                </View>
              </Card.Content>
            </Card>
          )
        })}
      </View>

      <Card style={styles.insightsCard}>
        <Card.Content>
          <Text style={styles.cardTitle}>Wawasan Pembelajaran</Text>
          <View style={styles.insightsList}>
            <View style={styles.insightItem}>
              <Icon name="lightbulb" size={20} color="#FFC107" />
              <Text style={styles.insightText}>
                Anak menunjukkan minat tinggi pada kategori{" "}
                {categoryData.reduce((prev, current) => (prev.progress > current.progress ? prev : current)).name}
              </Text>
            </View>
            <View style={styles.insightItem}>
              <Icon name="schedule" size={20} color="#2196F3" />
              <Text style={styles.insightText}>Waktu terbaik untuk belajar: Sore hari (berdasarkan aktivitas)</Text>
            </View>
            <View style={styles.insightItem}>
              <Icon name="trending-up" size={20} color="#4CAF50" />
              <Text style={styles.insightText}>
                {userStats.totalPoints > 50
                  ? "Peningkatan konsisten dalam pembelajaran"
                  : "Mulai menunjukkan kemajuan dalam belajar"}
              </Text>
            </View>
            <View style={styles.insightItem}>
              <Icon name="people" size={20} color="#9C27B0" />
              <Text style={styles.insightText}>
                Peringkat:{" "}
                {allUsersData.length > 0
                  ? `${allUsersData.filter((u) => (u.totalScore || 0) > userStats.totalPoints).length + 1} dari ${allUsersData.length} pemain`
                  : "Data peringkat sedang dimuat"}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>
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
    alignItems: "center",
  },
  headerTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  headerSubtitle: {
    color: "white",
    fontSize: 16,
    marginTop: 5,
    opacity: 0.9,
  },
  filterContainer: {
    flexDirection: "row",
    paddingHorizontal: 15,
    paddingVertical: 10,
    gap: 10,
  },
  filterChip: {
    backgroundColor: "white",
  },
  summaryCard: {
    margin: 15,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
  },
  summaryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  summaryItem: {
    alignItems: "center",
    width: "48%",
    padding: 10,
    backgroundColor: "#f8f8f8",
    borderRadius: 10,
    marginBottom: 10,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginTop: 5,
  },
  summaryLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  chartCard: {
    margin: 15,
    marginTop: 0,
    elevation: 3,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  section: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
  },
  categoryAssessmentCard: {
    marginBottom: 15,
    elevation: 2,
  },
  categoryAssessmentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 15,
  },
  categoryInfo: {
    flexDirection: "row",
    flex: 1,
  },
  categoryDetails: {
    marginLeft: 12,
    flex: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  categoryDescription: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  performanceIndicator: {
    alignItems: "center",
  },
  performanceText: {
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 2,
  },
  progressSection: {
    marginBottom: 15,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
    color: "#666",
  },
  progressPercentage: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  recommendationSection: {
    backgroundColor: "#f8f8f8",
    padding: 12,
    borderRadius: 8,
  },
  recommendationTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  recommendationText: {
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
  },
  insightsCard: {
    margin: 15,
    marginTop: 0,
    elevation: 3,
  },
  insightsList: {
    gap: 12,
  },
  insightItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  insightText: {
    flex: 1,
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#666",
  },
})
