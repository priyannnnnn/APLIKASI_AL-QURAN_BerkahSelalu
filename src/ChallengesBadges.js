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
  Animated,
  FlatList,
} from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"

const { width, height } = Dimensions.get("window")

const ChallengesBadges = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState("challenges")
  const [userProgress, setUserProgress] = useState({
    dailyStreak: 7,
    weeklyGoals: 3,
    totalBadges: 5,
    currentLevel: "Pemula Istiqamah",
  })

  // Animation values
  const fadeAnim = new Animated.Value(0)
  const slideAnim = new Animated.Value(50)

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start()
  }, [])

  const dailyChallenges = [
    {
      id: 1,
      title: "Latihan Rukuk 2x Hari Ini",
      description: "Praktikkan gerakan rukuk dengan benar sebanyak 2 kali",
      progress: 1,
      target: 2,
      points: 50,
      icon: "accessibility",
      color: "#10B981",
      completed: false,
      timeLeft: "6 jam lagi",
    },
    {
      id: 2,
      title: "Baca Al-Fatihah dengan Makhraj Jelas",
      description: "Bacakan Al-Fatihah dengan tajwid dan makhraj yang benar",
      progress: 1,
      target: 1,
      points: 75,
      icon: "record-voice-over",
      color: "#3B82F6",
      completed: true,
      timeLeft: "Selesai",
    },
    {
      id: 3,
      title: "Pindai 1 Halaman QR Al-Qur'an",
      description: "Scan QR code pada halaman Al-Qur'an dan pelajari tajwidnya",
      progress: 0,
      target: 1,
      points: 30,
      icon: "qr-code-scanner",
      color: "#F59E0B",
      completed: false,
      timeLeft: "8 jam lagi",
    },
  ]

  const weeklyGoals = [
    {
      id: 1,
      title: "Target Mingguan",
      description: "5 latihan gerakan + 3 bacaan + 1 kuis tajwid",
      progress: {
        movements: { current: 3, target: 5 },
        recitations: { current: 2, target: 3 },
        quizzes: { current: 0, target: 1 },
      },
      points: 200,
      deadline: "3 hari lagi",
      color: "#8B5CF6",
    },
  ]

  const badges = [
    {
      id: 1,
      title: "Pemula Istiqamah",
      description: "Latihan 7 hari berturut-turut",
      icon: "🎖️",
      earned: true,
      earnedDate: "2 hari yang lalu",
      rarity: "Bronze",
      color: "#CD7F32",
    },
    {
      id: 2,
      title: "Ahli Tajwid Pemula",
      description: "Menyelesaikan 5 pelajaran tajwid",
      icon: "🏅",
      earned: true,
      earnedDate: "1 minggu yang lalu",
      rarity: "Silver",
      color: "#C0C0C0",
    },
    {
      id: 3,
      title: "Keluarga Aktif",
      description: "Orang tua & anak latihan bersama",
      icon: "👨‍👩‍👧",
      earned: false,
      progress: 60,
      rarity: "Gold",
      color: "#FFD700",
    },
    {
      id: 4,
      title: "Master Gerakan Salat",
      description: "Sempurnakan semua gerakan salat dengan skor 95%+",
      icon: "🏆",
      earned: false,
      progress: 25,
      rarity: "Platinum",
      color: "#E5E4E2",
    },
    {
      id: 5,
      title: "Hafiz Cilik",
      description: "Hafal 10 surah pendek dengan benar",
      icon: "📿",
      earned: true,
      earnedDate: "3 hari yang lalu",
      rarity: "Gold",
      color: "#FFD700",
    },
  ]

  const leaderboard = [
    { id: 1, name: "Ahmad Fauzi", points: 1250, rank: 1, avatar: "👨", streak: 15 },
    { id: 2, name: "Siti Aminah", points: 1180, rank: 2, avatar: "👩", streak: 12 },
    { id: 3, name: "Muhammad Ali", points: 1050, rank: 3, avatar: "👨", streak: 10 },
    { id: 4, name: "Fatimah", points: 980, rank: 4, avatar: "👩", streak: 8 },
    { id: 5, name: "Anda", points: 850, rank: 5, avatar: "🧑", streak: 7 },
  ]

  const renderChallengeItem = ({ item }) => (
    <Animated.View
      style={[
        styles.challengeCard,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        item.completed && styles.completedCard,
      ]}
    >
      <View style={styles.challengeHeader}>
        <View style={[styles.challengeIcon, { backgroundColor: item.color }]}>
          <Icon name={item.icon} size={24} color="#FFFFFF" />
        </View>
        <View style={styles.challengeInfo}>
          <Text style={styles.challengeTitle}>{item.title}</Text>
          <Text style={styles.challengeDescription}>{item.description}</Text>
        </View>
        <View style={styles.challengePoints}>
          <Text style={styles.pointsText}>{item.points}</Text>
          <Text style={styles.pointsLabel}>poin</Text>
        </View>
      </View>

      <View style={styles.challengeProgress}>
        <View style={styles.progressInfo}>
          <Text style={styles.progressText}>
            Progress: {item.progress}/{item.target}
          </Text>
          <Text style={styles.timeLeft}>{item.timeLeft}</Text>
        </View>
        <View style={styles.progressBarContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${(item.progress / item.target) * 100}%`,
                  backgroundColor: item.color,
                },
              ]}
            />
          </View>
          <Text style={styles.progressPercentage}>{Math.round((item.progress / item.target) * 100)}%</Text>
        </View>
      </View>

      {item.completed ? (
        <View style={styles.completedBadge}>
          <Icon name="check-circle" size={20} color="#10B981" />
          <Text style={styles.completedText}>Selesai!</Text>
        </View>
      ) : (
        <TouchableOpacity style={[styles.startButton, { backgroundColor: item.color }]}>
          <Text style={styles.startButtonText}>Mulai Tantangan</Text>
        </TouchableOpacity>
      )}
    </Animated.View>
  )

  const renderBadgeItem = ({ item }) => (
    <Animated.View
      style={[
        styles.badgeCard,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        !item.earned && styles.lockedBadge,
      ]}
    >
      <View style={styles.badgeHeader}>
        <View style={[styles.badgeIconContainer, { borderColor: item.color }]}>
          <Text style={styles.badgeEmoji}>{item.icon}</Text>
          {!item.earned && (
            <View style={styles.lockOverlay}>
              <Icon name="lock" size={20} color="#666" />
            </View>
          )}
        </View>
        <View style={[styles.rarityBadge, { backgroundColor: item.color }]}>
          <Text style={styles.rarityText}>{item.rarity}</Text>
        </View>
      </View>

      <Text style={[styles.badgeTitle, !item.earned && styles.lockedText]}>{item.title}</Text>
      <Text style={[styles.badgeDescription, !item.earned && styles.lockedText]}>{item.description}</Text>

      {item.earned ? (
        <View style={styles.earnedInfo}>
          <Icon name="check-circle" size={16} color="#10B981" />
          <Text style={styles.earnedText}>Diraih {item.earnedDate}</Text>
        </View>
      ) : (
        <View style={styles.progressInfo}>
          <Text style={styles.progressLabel}>Progress: {item.progress || 0}%</Text>
          <View style={styles.badgeProgressBar}>
            <View
              style={[
                styles.badgeProgressFill,
                {
                  width: `${item.progress || 0}%`,
                  backgroundColor: item.color,
                },
              ]}
            />
          </View>
        </View>
      )}
    </Animated.View>
  )

  const renderLeaderboardItem = ({ item }) => (
    <View style={[styles.leaderboardItem, item.name === "Anda" && styles.currentUserItem]}>
      <View style={styles.rankContainer}>
        <Text style={styles.rankNumber}>#{item.rank}</Text>
        {item.rank <= 3 && (
          <Icon
            name="emoji-events"
            size={20}
            color={item.rank === 1 ? "#FFD700" : item.rank === 2 ? "#C0C0C0" : "#CD7F32"}
          />
        )}
      </View>

      <View style={styles.userInfo}>
        <Text style={styles.userAvatar}>{item.avatar}</Text>
        <View>
          <Text style={[styles.userName, item.name === "Anda" && styles.currentUserName]}>{item.name}</Text>
          <View style={styles.streakInfo}>
            <Icon name="local-fire-department" size={14} color="#F59E0B" />
            <Text style={styles.streakText}>{item.streak} hari</Text>
          </View>
        </View>
      </View>

      <Text style={styles.userPoints}>{item.points} poin</Text>
    </View>
  )

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D4C55" barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tantangan & Lencana</Text>
        <TouchableOpacity style={styles.profileButton}>
          <Icon name="person" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Stats Overview */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Icon name="local-fire-department" size={24} color="#F59E0B" />
          <Text style={styles.statNumber}>{userProgress.dailyStreak}</Text>
          <Text style={styles.statLabel}>Hari Berturut</Text>
        </View>
        <View style={styles.statCard}>
          <Icon name="emoji-events" size={24} color="#FFD700" />
          <Text style={styles.statNumber}>{userProgress.totalBadges}</Text>
          <Text style={styles.statLabel}>Lencana</Text>
        </View>
        <View style={styles.statCard}>
          <Icon name="trending-up" size={24} color="#10B981" />
          <Text style={styles.statNumber}>{userProgress.weeklyGoals}</Text>
          <Text style={styles.statLabel}>Target Mingguan</Text>
        </View>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "challenges" && styles.activeTab]}
          onPress={() => setActiveTab("challenges")}
        >
          <Icon name="assignment" size={20} color={activeTab === "challenges" ? "#0D4C55" : "#666"} />
          <Text style={[styles.tabText, activeTab === "challenges" && styles.activeTabText]}>Tantangan</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === "badges" && styles.activeTab]}
          onPress={() => setActiveTab("badges")}
        >
          <Icon name="military-tech" size={20} color={activeTab === "badges" ? "#0D4C55" : "#666"} />
          <Text style={[styles.tabText, activeTab === "badges" && styles.activeTabText]}>Lencana</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === "leaderboard" && styles.activeTab]}
          onPress={() => setActiveTab("leaderboard")}
        >
          <Icon name="leaderboard" size={20} color={activeTab === "leaderboard" ? "#0D4C55" : "#666"} />
          <Text style={[styles.tabText, activeTab === "leaderboard" && styles.activeTabText]}>Papan Skor</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === "challenges" && (
          <View>
            {/* Daily Challenges */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Tantangan Harian</Text>
              <FlatList
                data={dailyChallenges}
                renderItem={renderChallengeItem}
                keyExtractor={(item) => item.id.toString()}
                scrollEnabled={false}
                showsVerticalScrollIndicator={false}
              />
            </View>

            {/* Weekly Goals */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Target Mingguan</Text>
              {weeklyGoals.map((goal) => (
                <View key={goal.id} style={styles.weeklyGoalCard}>
                  <View style={styles.goalHeader}>
                    <Text style={styles.goalTitle}>{goal.title}</Text>
                    <View style={styles.goalPoints}>
                      <Text style={styles.goalPointsText}>{goal.points} poin</Text>
                    </View>
                  </View>

                  <Text style={styles.goalDescription}>{goal.description}</Text>

                  <View style={styles.goalProgress}>
                    <View style={styles.goalProgressItem}>
                      <Text style={styles.goalProgressLabel}>Gerakan</Text>
                      <Text style={styles.goalProgressValue}>
                        {goal.progress.movements.current}/{goal.progress.movements.target}
                      </Text>
                      <View style={styles.miniProgressBar}>
                        <View
                          style={[
                            styles.miniProgressFill,
                            {
                              width: `${(goal.progress.movements.current / goal.progress.movements.target) * 100}%`,
                            },
                          ]}
                        />
                      </View>
                    </View>

                    <View style={styles.goalProgressItem}>
                      <Text style={styles.goalProgressLabel}>Bacaan</Text>
                      <Text style={styles.goalProgressValue}>
                        {goal.progress.recitations.current}/{goal.progress.recitations.target}
                      </Text>
                      <View style={styles.miniProgressBar}>
                        <View
                          style={[
                            styles.miniProgressFill,
                            {
                              width: `${(goal.progress.recitations.current / goal.progress.recitations.target) * 100}%`,
                            },
                          ]}
                        />
                      </View>
                    </View>

                    <View style={styles.goalProgressItem}>
                      <Text style={styles.goalProgressLabel}>Kuis</Text>
                      <Text style={styles.goalProgressValue}>
                        {goal.progress.quizzes.current}/{goal.progress.quizzes.target}
                      </Text>
                      <View style={styles.miniProgressBar}>
                        <View
                          style={[
                            styles.miniProgressFill,
                            {
                              width: `${(goal.progress.quizzes.current / goal.progress.quizzes.target) * 100}%`,
                            },
                          ]}
                        />
                      </View>
                    </View>
                  </View>

                  <View style={styles.goalFooter}>
                    <Text style={styles.goalDeadline}>⏰ {goal.deadline}</Text>
                    <TouchableOpacity style={styles.continueButton}>
                      <Text style={styles.continueButtonText}>Lanjutkan</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {activeTab === "badges" && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Koleksi Lencana</Text>
            <FlatList
              data={badges}
              renderItem={renderBadgeItem}
              keyExtractor={(item) => item.id.toString()}
              numColumns={2}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
              columnWrapperStyle={styles.badgeRow}
            />
          </View>
        )}

        {activeTab === "leaderboard" && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Papan Skor Keluarga</Text>
            <FlatList
              data={leaderboard}
              renderItem={renderLeaderboardItem}
              keyExtractor={(item) => item.id.toString()}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
            />
          </View>
        )}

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
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  backButton: {
    padding: 10,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    minWidth: 44,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    flex: 1,
    marginHorizontal: 10,
  },
  profileButton: {
    padding: 10,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    minWidth: 44,
    alignItems: "center",
  },

  // Stats Overview
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 15,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0D4C55",
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
    marginTop: 4,
  },

  // Tab Navigation
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 10,
    gap: 6,
  },
  activeTab: {
    backgroundColor: "#E8F5E8",
  },
  tabText: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#0D4C55",
    fontWeight: "600",
  },

  // Content
  content: {
    flex: 1,
    paddingTop: 20,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 15,
  },

  // Challenge Cards
  challengeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    borderLeftWidth: 5,
    borderLeftColor: "#E5E7EB",
  },
  completedCard: {
    borderLeftColor: "#10B981",
    backgroundColor: "#F0FDF4",
  },
  challengeHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 15,
  },
  challengeIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  challengeInfo: {
    flex: 1,
  },
  challengeTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 4,
  },
  challengeDescription: {
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
  },
  challengePoints: {
    alignItems: "center",
  },
  pointsText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#F59E0B",
  },
  pointsLabel: {
    fontSize: 10,
    color: "#666",
  },

  // Challenge Progress
  challengeProgress: {
    marginBottom: 15,
  },
  progressInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  progressText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0D4C55",
  },
  timeLeft: {
    fontSize: 12,
    color: "#F59E0B",
    fontWeight: "500",
  },
  progressBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  progressPercentage: {
    fontSize: 12,
    fontWeight: "600",
    color: "#0D4C55",
    minWidth: 35,
    textAlign: "right",
  },

  // Challenge Actions
  completedBadge: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 10,
  },
  completedText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#10B981",
  },
  startButton: {
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  startButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },

  // Weekly Goals
  weeklyGoalCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    borderLeftWidth: 5,
    borderLeftColor: "#8B5CF6",
  },
  goalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  goalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  goalPoints: {
    backgroundColor: "#8B5CF6",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  goalPointsText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  goalDescription: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
    lineHeight: 20,
  },
  goalProgress: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    gap: 15,
  },
  goalProgressItem: {
    flex: 1,
    alignItems: "center",
  },
  goalProgressLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
  },
  goalProgressValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 8,
  },
  miniProgressBar: {
    width: "100%",
    height: 6,
    backgroundColor: "#E5E7EB",
    borderRadius: 3,
    overflow: "hidden",
  },
  miniProgressFill: {
    height: "100%",
    backgroundColor: "#8B5CF6",
    borderRadius: 3,
  },
  goalFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  goalDeadline: {
    fontSize: 12,
    color: "#F59E0B",
    fontWeight: "500",
  },
  continueButton: {
    backgroundColor: "#8B5CF6",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },

  // Badge Cards
  badgeRow: {
    justifyContent: "space-between",
    marginBottom: 15,
  },
  badgeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    width: (width - 55) / 2,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  lockedBadge: {
    opacity: 0.6,
  },
  badgeHeader: {
    alignItems: "center",
    marginBottom: 15,
    position: "relative",
  },
  badgeIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FFFE",
    position: "relative",
  },
  badgeEmoji: {
    fontSize: 24,
  },
  lockOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(255,255,255,0.8)",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  rarityBadge: {
    position: "absolute",
    bottom: -5,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  rarityText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "600",
  },
  badgeTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D4C55",
    textAlign: "center",
    marginBottom: 6,
  },
  badgeDescription: {
    fontSize: 11,
    color: "#666",
    textAlign: "center",
    lineHeight: 16,
    marginBottom: 12,
  },
  lockedText: {
    color: "#999",
  },
  earnedInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  earnedText: {
    fontSize: 10,
    color: "#10B981",
    fontWeight: "500",
  },
  progressLabel: {
    fontSize: 10,
    color: "#666",
    marginBottom: 4,
  },
  badgeProgressBar: {
    width: "100%",
    height: 4,
    backgroundColor: "#E5E7EB",
    borderRadius: 2,
    overflow: "hidden",
  },
  badgeProgressFill: {
    height: "100%",
    borderRadius: 2,
  },

  // Leaderboard
  leaderboardItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 18,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  currentUserItem: {
    borderWidth: 2,
    borderColor: "#0D4C55",
    backgroundColor: "#F0FDF4",
  },
  rankContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minWidth: 50,
  },
  rankNumber: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  userInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginLeft: 15,
  },
  userAvatar: {
    fontSize: 24,
  },
  userName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0D4C55",
    marginBottom: 2,
  },
  currentUserName: {
    color: "#059669",
  },
  streakInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  streakText: {
    fontSize: 12,
    color: "#F59E0B",
    fontWeight: "500",
  },
  userPoints: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
  },

  // Bottom Spacing
  bottomSpacing: {
    height: 30,
  },
})

export default ChallengesBadges
