"use client"

import { useState, useEffect } from "react"
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  Image,
  Animated,
} from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"

const { width, height } = Dimensions.get("window")

const ProfileProgress = ({ navigation }) => {
  const [selectedPeriod, setSelectedPeriod] = useState("week") // week, month, year
  const [selectedMetric, setSelectedMetric] = useState("accuracy") // accuracy, duration, frequency
  const [fadeAnim] = useState(new Animated.Value(0))

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start()
  }, [])

  const userStats = {
    totalPrayers: 127,
    quranReadingMinutes: 1840,
    tajwidExercises: 89,
    currentStreak: 12,
    bestStreak: 28,
    averageAccuracy: 87.5,
    totalBadges: 15,
    level: 8,
    nextLevelProgress: 65,
  }

  const weeklyProgress = [
    { day: "Sen", accuracy: 85, duration: 25, frequency: 3 },
    { day: "Sel", accuracy: 90, duration: 30, frequency: 4 },
    { day: "Rab", accuracy: 88, duration: 22, frequency: 3 },
    { day: "Kam", accuracy: 92, duration: 35, frequency: 5 },
    { day: "Jum", accuracy: 87, duration: 28, frequency: 4 },
    { day: "Sab", accuracy: 94, duration: 40, frequency: 6 },
    { day: "Min", accuracy: 89, duration: 32, frequency: 4 },
  ]

  const recentActivities = [
    {
      id: 1,
      type: "prayer",
      title: "Latihan Gerakan Rukuk",
      score: 92,
      date: "2 jam lalu",
      icon: "accessibility",
      color: "#10B981",
    },
    {
      id: 2,
      type: "quran",
      title: "QR Scan Al-Kahfi Ayat 1",
      score: 88,
      date: "5 jam lalu",
      icon: "qr-code-scanner",
      color: "#3B82F6",
    },
    {
      id: 3,
      type: "tajwid",
      title: "Latihan Idgham Maal Ghunnah",
      score: 95,
      date: "1 hari lalu",
      icon: "record-voice-over",
      color: "#8B5CF6",
    },
    {
      id: 4,
      type: "prayer",
      title: "Latihan Gerakan Sujud",
      score: 85,
      date: "1 hari lalu",
      icon: "accessibility",
      color: "#10B981",
    },
    {
      id: 5,
      type: "dua",
      title: "Hafalan Doa Sebelum Tidur",
      score: 90,
      date: "2 hari lalu",
      icon: "menu-book",
      color: "#F59E0B",
    },
  ]

  const achievements = [
    {
      id: 1,
      title: "Pemula Istiqamah",
      description: "Latihan 7 hari berturut-turut",
      icon: "emoji-events",
      color: "#F59E0B",
      earned: true,
      date: "3 hari lalu",
    },
    {
      id: 2,
      title: "Ahli Tajwid Pemula",
      description: "Menyelesaikan 5 pelajaran tajwid",
      icon: "school",
      color: "#10B981",
      earned: true,
      date: "1 minggu lalu",
    },
    {
      id: 3,
      title: "Master Rukuk",
      description: "Skor rukuk di atas 90% sebanyak 10x",
      icon: "star",
      color: "#3B82F6",
      earned: true,
      date: "2 minggu lalu",
    },
    {
      id: 4,
      title: "Keluarga Aktif",
      description: "Latihan bersama keluarga 5x",
      icon: "family-restroom",
      color: "#8B5CF6",
      earned: false,
      progress: 60,
    },
    {
      id: 5,
      title: "Hafiz Doa Harian",
      description: "Hafal 20 doa harian",
      icon: "favorite",
      color: "#EF4444",
      earned: false,
      progress: 35,
    },
  ]

  const getMaxValue = () => {
    const values = weeklyProgress.map((item) => item[selectedMetric])
    const maxValue = Math.max(...values)
    // Add 10% buffer to prevent bars from reaching the top
    return Math.ceil(maxValue * 1.1)
  }

  const getMetricLabel = () => {
    switch (selectedMetric) {
      case "accuracy":
        return "Akurasi (%)"
      case "duration":
        return "Durasi (menit)"
      case "frequency":
        return "Frekuensi (kali)"
      default:
        return ""
    }
  }

  const getMetricUnit = () => {
    switch (selectedMetric) {
      case "accuracy":
        return "%"
      case "duration":
        return "m"
      case "frequency":
        return "x"
      default:
        return ""
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D4C55" barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profil & Progress</Text>
        <TouchableOpacity style={styles.shareButton}>
          <Icon name="share" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <Animated.View style={[styles.profileCard, { opacity: fadeAnim }]}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <Image
                source={{ uri: "https://ui-avatars.com/api/?name=Abdul+Qadir&background=0D4C55&color=fff&size=80" }}
                style={styles.avatar}
              />
              <View style={styles.levelBadge}>
                <Text style={styles.levelText}>Lv.{userStats.level}</Text>
              </View>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Abdul Qadir</Text>
              <Text style={styles.profileEmail}>abdul.qadir@email.com</Text>
              <View style={styles.streakContainer}>
                <Icon name="local-fire-department" size={16} color="#F59E0B" />
                <Text style={styles.streakText}>{userStats.currentStreak} hari berturut-turut</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Icon name="edit" size={20} color="#0D4C55" />
            </TouchableOpacity>
          </View>

          {/* Level Progress */}
          <View style={styles.levelProgress}>
            <View style={styles.levelProgressHeader}>
              <Text style={styles.levelProgressTitle}>Progress ke Level {userStats.level + 1}</Text>
              <Text style={styles.levelProgressPercent}>{userStats.nextLevelProgress}%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${userStats.nextLevelProgress}%` }]} />
            </View>
          </View>
        </Animated.View>

        {/* Stats Overview */}
        <Animated.View
          style={[
            styles.statsOverview,
            {
              opacity: fadeAnim,
              transform: [
                {
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>📊 Ringkasan Aktivitas</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: "#10B981" }]}>
                <Icon name="accessibility" size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.statNumber}>{userStats.totalPrayers}</Text>
              <Text style={styles.statLabel}>Latihan Salat</Text>
            </View>
            <View style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: "#3B82F6" }]}>
                <Icon name="menu-book" size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.statNumber}>{Math.floor(userStats.quranReadingMinutes / 60)}h</Text>
              <Text style={styles.statLabel}>Baca Al-Qur'an</Text>
            </View>
            <View style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: "#8B5CF6" }]}>
                <Icon name="record-voice-over" size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.statNumber}>{userStats.tajwidExercises}</Text>
              <Text style={styles.statLabel}>Latihan Tajwid</Text>
            </View>
            <View style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: "#F59E0B" }]}>
                <Icon name="emoji-events" size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.statNumber}>{userStats.totalBadges}</Text>
              <Text style={styles.statLabel}>Lencana</Text>
            </View>
          </View>
        </Animated.View>

        {/* Progress Chart */}
        <View style={styles.chartSection}>
          <View style={styles.chartHeader}>
            <Text style={styles.sectionTitle}>📈 Grafik Perkembangan</Text>
            <View style={styles.chartControls}>
              <TouchableOpacity
                style={[styles.periodButton, selectedPeriod === "week" && styles.periodButtonActive]}
                onPress={() => setSelectedPeriod("week")}
              >
                <Text style={[styles.periodButtonText, selectedPeriod === "week" && styles.periodButtonTextActive]}>
                  Minggu
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.periodButton, selectedPeriod === "month" && styles.periodButtonActive]}
                onPress={() => setSelectedPeriod("month")}
              >
                <Text style={[styles.periodButtonText, selectedPeriod === "month" && styles.periodButtonTextActive]}>
                  Bulan
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Metric Selector */}
          <View style={styles.metricSelector}>
            <TouchableOpacity
              style={[styles.metricButton, selectedMetric === "accuracy" && styles.metricButtonActive]}
              onPress={() => setSelectedMetric("accuracy")}
            >
              <Icon name="trending-up" size={16} color={selectedMetric === "accuracy" ? "#FFFFFF" : "#666"} />
              <Text style={[styles.metricButtonText, selectedMetric === "accuracy" && styles.metricButtonTextActive]}>
                Akurasi
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.metricButton, selectedMetric === "duration" && styles.metricButtonActive]}
              onPress={() => setSelectedMetric("duration")}
            >
              <Icon name="schedule" size={16} color={selectedMetric === "duration" ? "#FFFFFF" : "#666"} />
              <Text style={[styles.metricButtonText, selectedMetric === "duration" && styles.metricButtonTextActive]}>
                Durasi
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.metricButton, selectedMetric === "frequency" && styles.metricButtonActive]}
              onPress={() => setSelectedMetric("frequency")}
            >
              <Icon name="repeat" size={16} color={selectedMetric === "frequency" ? "#FFFFFF" : "#666"} />
              <Text style={[styles.metricButtonText, selectedMetric === "frequency" && styles.metricButtonTextActive]}>
                Frekuensi
              </Text>
            </TouchableOpacity>
          </View>

          {/* Chart */}
          <View style={styles.chartContainer}>
            <View style={styles.chartYAxis}>
              <Text style={styles.yAxisLabel}>
                {Math.ceil(getMaxValue() * 0.9)}
                {getMetricUnit()}
              </Text>
              <Text style={styles.yAxisLabel}>
                {Math.floor(getMaxValue() * 0.7)}
                {getMetricUnit()}
              </Text>
              <Text style={styles.yAxisLabel}>
                {Math.floor(getMaxValue() * 0.5)}
                {getMetricUnit()}
              </Text>
              <Text style={styles.yAxisLabel}>
                {Math.floor(getMaxValue() * 0.3)}
                {getMetricUnit()}
              </Text>
              <Text style={styles.yAxisLabel}>0{getMetricUnit()}</Text>
            </View>
            <View style={styles.chart}>
              {weeklyProgress.map((item, index) => (
                <View key={index} style={styles.chartBar}>
                  <View
                    style={[
                      styles.bar,
                      {
                        height: `${(item[selectedMetric] / getMaxValue()) * 85}%`,
                        backgroundColor: "#0D4C55",
                      },
                    ]}
                  />
                  <Text style={styles.barLabel}>{item.day}</Text>
                  <Text style={styles.barValue}>
                    {item[selectedMetric]}
                    {getMetricUnit()}
                  </Text>
                </View>
              ))}
            </View>
          </View>
          <Text style={styles.chartTitle}>{getMetricLabel()} - 7 Hari Terakhir</Text>
        </View>

        {/* Recent Activities */}
        <View style={styles.activitiesSection}>
          <View style={styles.activitiesHeader}>
            <Text style={styles.sectionTitle}>🕐 Aktivitas Terbaru</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Lihat Semua</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.activitiesList}>
            {recentActivities.map((activity) => (
              <View key={activity.id} style={styles.activityItem}>
                <View style={[styles.activityIcon, { backgroundColor: activity.color }]}>
                  <Icon name={activity.icon} size={20} color="#FFFFFF" />
                </View>
                <View style={styles.activityContent}>
                  <Text style={styles.activityTitle}>{activity.title}</Text>
                  <Text style={styles.activityDate}>{activity.date}</Text>
                </View>
                <View style={styles.activityScore}>
                  <Text style={styles.scoreNumber}>{activity.score}%</Text>
                  <View style={styles.scoreIndicator}>
                    <Icon
                      name={activity.score >= 90 ? "star" : activity.score >= 80 ? "star-half" : "star-border"}
                      size={16}
                      color="#F59E0B"
                    />
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.achievementsSection}>
          <View style={styles.achievementsHeader}>
            <Text style={styles.sectionTitle}>🏆 Pencapaian</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Lihat Semua</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.achievementsList}>
            {achievements.map((achievement) => (
              <View key={achievement.id} style={styles.achievementItem}>
                <View
                  style={[
                    styles.achievementIcon,
                    {
                      backgroundColor: achievement.earned ? achievement.color : "#E5E7EB",
                    },
                  ]}
                >
                  <Icon name={achievement.icon} size={24} color={achievement.earned ? "#FFFFFF" : "#9CA3AF"} />
                </View>
                <View style={styles.achievementContent}>
                  <Text style={[styles.achievementTitle, !achievement.earned && styles.achievementTitleDisabled]}>
                    {achievement.title}
                  </Text>
                  <Text style={styles.achievementDescription}>{achievement.description}</Text>
                  {achievement.earned ? (
                    <Text style={styles.achievementDate}>Diraih {achievement.date}</Text>
                  ) : (
                    <View style={styles.achievementProgress}>
                      <View style={styles.achievementProgressBar}>
                        <View style={[styles.achievementProgressFill, { width: `${achievement.progress}%` }]} />
                      </View>
                      <Text style={styles.achievementProgressText}>{achievement.progress}%</Text>
                    </View>
                  )}
                </View>
                {achievement.earned && (
                  <View style={styles.achievementBadge}>
                    <Icon name="check-circle" size={20} color="#10B981" />
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Export & Share */}
        <View style={styles.exportSection}>
          <Text style={styles.sectionTitle}>📤 Bagikan Progress</Text>
          <View style={styles.exportButtons}>
            <TouchableOpacity style={styles.exportButton}>
              <Icon name="file-download" size={20} color="#0D4C55" />
              <Text style={styles.exportButtonText}>Unduh Laporan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.exportButton}>
              <Icon name="share" size={20} color="#0D4C55" />
              <Text style={styles.exportButtonText}>Bagikan ke Keluarga</Text>
            </TouchableOpacity>
          </View>
        </View>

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
  header: {
    backgroundColor: "#0D4C55",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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
  shareButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  content: {
    flex: 1,
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 25,
    margin: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  avatarContainer: {
    position: "relative",
    marginRight: 15,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  levelBadge: {
    position: "absolute",
    bottom: -5,
    right: -5,
    backgroundColor: "#F59E0B",
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  levelText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  streakContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  streakText: {
    fontSize: 12,
    color: "#F59E0B",
    fontWeight: "600",
  },
  editButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
  },
  levelProgress: {
    marginTop: 10,
  },
  levelProgressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  levelProgressTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0D4C55",
  },
  levelProgressPercent: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#10B981",
  },
  progressBar: {
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#10B981",
    borderRadius: 4,
  },
  statsOverview: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  statCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 18,
    alignItems: "center",
    width: (width - 64) / 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  chartSection: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  chartHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  chartControls: {
    flexDirection: "row",
    gap: 8,
  },
  periodButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    backgroundColor: "#F3F4F6",
  },
  periodButtonActive: {
    backgroundColor: "#0D4C55",
  },
  periodButtonText: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
  periodButtonTextActive: {
    color: "#FFFFFF",
  },
  metricSelector: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  metricButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    gap: 6,
  },
  metricButtonActive: {
    backgroundColor: "#0D4C55",
  },
  metricButtonText: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
  metricButtonTextActive: {
    color: "#FFFFFF",
  },
  chartContainer: {
    flexDirection: "row",
    height: 200,
    marginBottom: 10,
  },
  chartYAxis: {
    width: 40,
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingRight: 8,
  },
  yAxisLabel: {
    fontSize: 10,
    color: "#666",
  },
  chart: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },
  chartBar: {
    alignItems: "center",
    flex: 1,
  },
  bar: {
    width: 20,
    backgroundColor: "#0D4C55",
    borderRadius: 2,
    marginBottom: 8,
  },
  barLabel: {
    fontSize: 10,
    color: "#666",
    marginBottom: 4,
  },
  barValue: {
    fontSize: 9,
    color: "#0D4C55",
    fontWeight: "600",
  },
  chartTitle: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  activitiesSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  activitiesHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  seeAllText: {
    fontSize: 14,
    color: "#0D4C55",
    fontWeight: "600",
  },
  activitiesList: {
    gap: 12,
  },
  activityItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0D4C55",
    marginBottom: 4,
  },
  activityDate: {
    fontSize: 12,
    color: "#666",
  },
  activityScore: {
    alignItems: "center",
    gap: 4,
  },
  scoreNumber: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  scoreIndicator: {
    flexDirection: "row",
  },
  achievementsSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  achievementsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  achievementsList: {
    gap: 12,
  },
  achievementItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 4,
  },
  achievementTitleDisabled: {
    color: "#9CA3AF",
  },
  achievementDescription: {
    fontSize: 12,
    color: "#666",
    marginBottom: 6,
  },
  achievementDate: {
    fontSize: 11,
    color: "#10B981",
    fontWeight: "500",
  },
  achievementProgress: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  achievementProgressBar: {
    flex: 1,
    height: 4,
    backgroundColor: "#E5E7EB",
    borderRadius: 2,
  },
  achievementProgressFill: {
    height: "100%",
    backgroundColor: "#10B981",
    borderRadius: 2,
  },
  achievementProgressText: {
    fontSize: 11,
    color: "#666",
    fontWeight: "500",
  },
  achievementBadge: {
    marginLeft: 10,
  },
  exportSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  exportButtons: {
    flexDirection: "row",
    gap: 12,
  },
  exportButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 2,
    borderColor: "#0D4C55",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  exportButtonText: {
    fontSize: 14,
    color: "#0D4C55",
    fontWeight: "600",
  },
  bottomSpacing: {
    height: 30,
  },
})

export default ProfileProgress
