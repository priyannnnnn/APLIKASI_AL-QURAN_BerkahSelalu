"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, ScrollView, RefreshControl } from "react-native"
import { Card, Avatar, Chip } from "react-native-paper"
import Icon from "react-native-vector-icons/MaterialIcons"
import auth from "@react-native-firebase/auth"
import database from "@react-native-firebase/database"

export default function Leaderboard() {
  const [leaderboardData, setLeaderboardData] = useState([])
  const [currentUserRank, setCurrentUserRank] = useState(null)
  const [refreshing, setRefreshing] = useState(false)
  const [filter, setFilter] = useState("global") // 'global' or 'local'
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const currentUser = auth().currentUser
    if (currentUser) {
      setUser(currentUser)
      loadLeaderboardData(currentUser)
    } else {
      const unsubscribe = auth().onAuthStateChanged((user) => {
        if (user) {
          setUser(user)
          loadLeaderboardData(user)
        }
      })
      return unsubscribe
    }
  }, [])

  const loadLeaderboardData = async (currentUser = user) => {
    try {
      setLoading(true)
      console.log("[v0] Starting to load leaderboard data...")
      console.log("[v0] Current user:", currentUser?.uid)

      // Try to access leaderboard node first
      let leaderboardSnapshot = null
      let dataSource = "leaderboard"

      try {
        console.log("[v0] Attempting to access leaderboard node...")
        const leaderboardRef = database().ref("leaderboard")
        const snapshot = await leaderboardRef.once("value")
        leaderboardSnapshot = snapshot.val()
        console.log("[v0] Leaderboard data exists:", !!leaderboardSnapshot)

        if (leaderboardSnapshot) {
          console.log("[v0] Leaderboard keys:", Object.keys(leaderboardSnapshot))
        }
      } catch (leaderboardError) {
        console.log("[v0] Leaderboard node access failed:", leaderboardError.message)
        console.log("[v0] Leaderboard error code:", leaderboardError.code)
      }

      // If leaderboard doesn't exist or is empty, try users node
      if (!leaderboardSnapshot) {
        console.log("[v0] Trying to access users node...")
        try {
          const usersRef = database().ref("users")
          const snapshot = await usersRef.once("value")
          leaderboardSnapshot = snapshot.val()
          dataSource = "users"
          console.log("[v0] Users data exists:", !!leaderboardSnapshot)

          if (leaderboardSnapshot) {
            console.log("[v0] Users keys:", Object.keys(leaderboardSnapshot))
          }
        } catch (usersError) {
          console.log("[v0] Users node access failed:", usersError.message)
          console.log("[v0] Users error code:", usersError.code)
        }
      }

      if (!leaderboardSnapshot) {
        console.log("[v0] No data found in either leaderboard or users node")
        setLeaderboardData([])
        setCurrentUserRank(null)
        setLoading(false)
        return
      }

      console.log("[v0] Data source:", dataSource)
      console.log("[v0] Data keys:", Object.keys(leaderboardSnapshot))

      // Convert Firebase object to array and sort by totalScore
      const leaderboardArray = Object.keys(leaderboardSnapshot).map((uid) => {
        const userData = leaderboardSnapshot[uid]
        console.log(`[v0] Processing user ${uid}:`, {
          name: userData.name,
          totalScore: userData.totalScore,
          redScore: userData.redScore,
          yellowScore: userData.yellowScore,
          blueScore: userData.blueScore,
          greenScore: userData.greenScore,
        })

        return {
          id: uid,
          name: userData.name || userData.displayName || "Unknown User",
          points: userData.totalScore || 0,
          badges: calculateBadges(userData),
          avatar: (userData.name || userData.displayName || "U").charAt(0).toUpperCase(),
          isCurrentUser: currentUser ? uid === currentUser.uid : false,
          redScore: userData.redScore || 0,
          yellowScore: userData.yellowScore || 0,
          blueScore: userData.blueScore || 0,
          greenScore: userData.greenScore || 0,
        }
      })

      // Sort by total score (highest first)
      const sortedLeaderboard = leaderboardArray.sort((a, b) => b.points - a.points)

      // Find current user's rank
      const userRank = currentUser
        ? sortedLeaderboard.findIndex((userData) => userData.id === currentUser.uid) + 1
        : null

      setLeaderboardData(sortedLeaderboard)
      setCurrentUserRank(userRank > 0 ? userRank : null)
      setLoading(false)

      console.log("[v0] Leaderboard processed successfully")
      console.log("[v0] Total users:", sortedLeaderboard.length)
      console.log("[v0] Current user rank:", userRank)
    } catch (error) {
      console.error("[v0] Error loading leaderboard:", error)
      console.error("[v0] Error code:", error.code)
      console.error("[v0] Error message:", error.message)

      // Fallback to empty data on error
      setLeaderboardData([])
      setCurrentUserRank(null)
      setLoading(false)
    }
  }

  const calculateBadges = (userData) => {
    let badges = 0
    if (userData.redScore && userData.redScore >= 30) badges++
    if (userData.yellowScore && userData.yellowScore >= 30) badges++
    if (userData.blueScore && userData.blueScore >= 30) badges++
    if (userData.greenScore && userData.greenScore >= 30) badges++
    return badges
  }

  const onRefresh = async () => {
    setRefreshing(true)
    await loadLeaderboardData()
    setRefreshing(false)
  }

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return { name: "emoji-events", color: "#FFD700" }
      case 2:
        return { name: "military-tech", color: "#C0C0C0" }
      case 3:
        return { name: "military-tech", color: "#CD7F32" }
      default:
        return { name: "person", color: "#666" }
    }
  }

  const getRankStyle = (rank) => {
    switch (rank) {
      case 1:
        return styles.firstPlace
      case 2:
        return styles.secondPlace
      case 3:
        return styles.thirdPlace
      default:
        return styles.regularPlace
    }
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Icon name="hourglass-empty" size={48} color="#4CAF50" />
        <Text style={styles.loadingText}>Memuat papan peringkat...</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Papan Peringkat</Text>
        <Text style={styles.headerSubtitle}>Kompetisi Ludo Literasi</Text>
      </View>

      {/* Current User Rank */}
      {currentUserRank && (
        <Card style={styles.currentUserCard}>
          <Card.Content>
            <View style={styles.currentUserContent}>
              <View style={styles.rankInfo}>
                <Text style={styles.currentRankLabel}>Peringkat Kamu</Text>
                <Text style={styles.currentRankNumber}>#{currentUserRank}</Text>
              </View>
              <View style={styles.currentUserStats}>
                <View style={styles.statItem}>
                  <Icon name="star" size={20} color="#FFC107" />
                  <Text style={styles.statText}>{leaderboardData.find((u) => u.isCurrentUser)?.points || 0}</Text>
                </View>
                <View style={styles.statItem}>
                  <Icon name="emoji-events" size={20} color="#FF9800" />
                  <Text style={styles.statText}>{leaderboardData.find((u) => u.isCurrentUser)?.badges || 0}</Text>
                </View>
              </View>
            </View>
          </Card.Content>
        </Card>
      )}

      {/* Filter Chips */}
      <View style={styles.filterContainer}>
        <Chip selected={filter === "global"} onPress={() => setFilter("global")} style={styles.filterChip}>
          Global
        </Chip>
        <Chip selected={filter === "local"} onPress={() => setFilter("local")} style={styles.filterChip}>
          Kelas
        </Chip>
      </View>

      {/* Leaderboard List */}
      <ScrollView
        style={styles.leaderboardContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {leaderboardData.length === 0 ? (
          <View style={styles.emptyState}>
            <Icon name="leaderboard" size={64} color="#ccc" />
            <Text style={styles.emptyStateText}>Belum ada data peringkat</Text>
            <Text style={styles.emptyStateSubtext}>Selesaikan kuis untuk muncul di leaderboard!</Text>
          </View>
        ) : (
          leaderboardData.map((userData, index) => {
            const rank = index + 1
            const rankIcon = getRankIcon(rank)

            return (
              <Card
                key={userData.id}
                style={[
                  styles.leaderboardCard,
                  getRankStyle(rank),
                  userData.isCurrentUser && styles.currentUserHighlight,
                ]}
              >
                <Card.Content>
                  <View style={styles.leaderboardItem}>
                    {/* Rank */}
                    <View style={styles.rankContainer}>
                      <Icon name={rankIcon.name} size={24} color={rankIcon.color} />
                      <Text style={styles.rankText}>#{rank}</Text>
                    </View>

                    {/* User Info */}
                    <View style={styles.userInfo}>
                      <Avatar.Text
                        size={40}
                        label={userData.avatar}
                        style={[styles.avatar, userData.isCurrentUser && styles.currentUserAvatar]}
                      />
                      <View style={styles.userDetails}>
                        <Text style={[styles.userName, userData.isCurrentUser && styles.currentUserName]}>
                          {userData.name}
                        </Text>
                        <View style={styles.userStats}>
                          <View style={styles.statBadge}>
                            <Icon name="star" size={16} color="#FFC107" />
                            <Text style={styles.statBadgeText}>{userData.points}</Text>
                          </View>
                          <View style={styles.statBadge}>
                            <Icon name="emoji-events" size={16} color="#FF9800" />
                            <Text style={styles.statBadgeText}>{userData.badges}</Text>
                          </View>
                        </View>
                      </View>
                    </View>

                    {/* Points */}
                    <View style={styles.pointsContainer}>
                      <Text style={styles.pointsText}>{userData.points}</Text>
                      <Text style={styles.pointsLabel}>poin</Text>
                    </View>
                  </View>
                </Card.Content>
              </Card>
            )
          })
        )}
      </ScrollView>

      {/* Bottom Info */}
      <View style={styles.bottomInfo}>
        <Text style={styles.infoText}>🏆 Kumpulkan poin dengan menjawab soal dengan benar!</Text>
      </View>
    </View>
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
  currentUserCard: {
    margin: 15,
    elevation: 3,
    backgroundColor: "#E8F5E8",
  },
  currentUserContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  rankInfo: {
    alignItems: "center",
  },
  currentRankLabel: {
    fontSize: 14,
    color: "#666",
  },
  currentRankNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4CAF50",
  },
  currentUserStats: {
    flexDirection: "row",
    gap: 15,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  statText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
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
  leaderboardContainer: {
    flex: 1,
    paddingHorizontal: 15,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#666",
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: "#999",
    marginTop: 8,
    textAlign: "center",
  },
  leaderboardCard: {
    marginBottom: 8,
    elevation: 2,
  },
  firstPlace: {
    borderLeftWidth: 4,
    borderLeftColor: "#FFD700",
  },
  secondPlace: {
    borderLeftWidth: 4,
    borderLeftColor: "#C0C0C0",
  },
  thirdPlace: {
    borderLeftWidth: 4,
    borderLeftColor: "#CD7F32",
  },
  regularPlace: {
    borderLeftWidth: 4,
    borderLeftColor: "transparent",
  },
  currentUserHighlight: {
    backgroundColor: "#E8F5E8",
    borderColor: "#4CAF50",
    borderWidth: 2,
  },
  leaderboardItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rankContainer: {
    alignItems: "center",
    minWidth: 50,
  },
  rankText: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginLeft: 10,
  },
  avatar: {
    backgroundColor: "#4CAF50",
  },
  currentUserAvatar: {
    backgroundColor: "#2E7D32",
  },
  userDetails: {
    marginLeft: 12,
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  currentUserName: {
    color: "#2E7D32",
  },
  userStats: {
    flexDirection: "row",
    marginTop: 4,
    gap: 10,
  },
  statBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    gap: 2,
  },
  statBadgeText: {
    fontSize: 12,
    color: "#666",
  },
  pointsContainer: {
    alignItems: "center",
  },
  pointsText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4CAF50",
  },
  pointsLabel: {
    fontSize: 12,
    color: "#666",
  },
  bottomInfo: {
    backgroundColor: "white",
    padding: 15,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  infoText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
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
