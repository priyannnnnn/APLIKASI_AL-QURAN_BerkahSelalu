"use client"

import { useState, useEffect } from "react"
import { View, Text, StyleSheet, ScrollView, RefreshControl } from "react-native"
import { Card, Avatar, Chip } from "react-native-paper"
import AsyncStorage from "@react-native-async-storage/async-storage"
import Icon from "react-native-vector-icons/MaterialIcons"

export default function Leaderboard() {
  const [leaderboardData, setLeaderboardData] = useState([])
  const [currentUserRank, setCurrentUserRank] = useState(null)
  const [refreshing, setRefreshing] = useState(false)
  const [filter, setFilter] = useState("global") // 'global' or 'local'

  useEffect(() => {
    loadLeaderboardData()
  }, [])

  const loadLeaderboardData = async () => {
    try {
      // In a real app, this would fetch from a backend
      // For demo purposes, we'll create sample data
      const sampleData = [
        { id: 1, name: "Ahmad Rizki", points: 250, badges: 4, avatar: "A" },
        { id: 2, name: "Siti Nurhaliza", points: 230, badges: 3, avatar: "S" },
        { id: 3, name: "Budi Santoso", points: 210, badges: 3, avatar: "B" },
        { id: 4, name: "Dewi Lestari", points: 190, badges: 2, avatar: "D" },
        { id: 5, name: "Eko Prasetyo", points: 180, badges: 2, avatar: "E" },
        { id: 6, name: "Fitri Handayani", points: 170, badges: 2, avatar: "F" },
        { id: 7, name: "Gilang Ramadhan", points: 160, badges: 1, avatar: "G" },
        { id: 8, name: "Hani Kusuma", points: 150, badges: 1, avatar: "H" },
        { id: 9, name: "Indra Wijaya", points: 140, badges: 1, avatar: "I" },
        { id: 10, name: "Joko Widodo", points: 130, badges: 1, avatar: "J" },
      ]

      // Get current user's stats
      const userStats = await AsyncStorage.getItem("userStats")
      const currentUserPoints = userStats ? JSON.parse(userStats).totalPoints : 0

      // Add current user to the list
      const currentUser = {
        id: "current",
        name: "Kamu",
        points: currentUserPoints,
        badges: userStats ? JSON.parse(userStats).badges.length : 0,
        avatar: "K",
        isCurrentUser: true,
      }

      // Combine and sort by points
      const allUsers = [...sampleData, currentUser].sort((a, b) => b.points - a.points)

      // Find current user's rank
      const userRank = allUsers.findIndex((user) => user.isCurrentUser) + 1

      setLeaderboardData(allUsers)
      setCurrentUserRank(userRank)
    } catch (error) {
      console.error("Error loading leaderboard:", error)
    }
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
        {leaderboardData.map((user, index) => {
          const rank = index + 1
          const rankIcon = getRankIcon(rank)

          return (
            <Card
              key={user.id}
              style={[styles.leaderboardCard, getRankStyle(rank), user.isCurrentUser && styles.currentUserHighlight]}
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
                      label={user.avatar}
                      style={[styles.avatar, user.isCurrentUser && styles.currentUserAvatar]}
                    />
                    <View style={styles.userDetails}>
                      <Text style={[styles.userName, user.isCurrentUser && styles.currentUserName]}>{user.name}</Text>
                      <View style={styles.userStats}>
                        <View style={styles.statBadge}>
                          <Icon name="star" size={16} color="#FFC107" />
                          <Text style={styles.statBadgeText}>{user.points}</Text>
                        </View>
                        <View style={styles.statBadge}>
                          <Icon name="emoji-events" size={16} color="#FF9800" />
                          <Text style={styles.statBadgeText}>{user.badges}</Text>
                        </View>
                      </View>
                    </View>
                  </View>

                  {/* Points */}
                  <View style={styles.pointsContainer}>
                    <Text style={styles.pointsText}>{user.points}</Text>
                    <Text style={styles.pointsLabel}>poin</Text>
                  </View>
                </View>
              </Card.Content>
            </Card>
          )
        })}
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
})
