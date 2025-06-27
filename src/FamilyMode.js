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
  Modal,
  Image,
} from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"

const { width, height } = Dimensions.get("window")

const FamilyMode = ({ navigation }) => {
  const [selectedProfile, setSelectedProfile] = useState("parent")
  const [showAddProfile, setShowAddProfile] = useState(false)
  const [fadeAnim] = useState(new Animated.Value(0))

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start()
  }, [])

  const familyProfiles = [
    {
      id: "parent",
      name: "Abdul Qadir",
      role: "Orang Tua",
      age: 35,
      level: 10,
      avatar: "https://ui-avatars.com/api/?name=Abdul+Qadir&background=0D4C55&color=fff",
      totalPrayers: 127,
      accuracy: 87.5,
      streak: 12,
      badges: 15,
      isParent: true,
    },
    {
      id: "child1",
      name: "Aisyah",
      role: "Anak",
      age: 8,
      level: 3,
      avatar: "https://ui-avatars.com/api/?name=Aisyah&background=F59E0B&color=fff",
      totalPrayers: 45,
      accuracy: 78.2,
      streak: 5,
      badges: 6,
      isParent: false,
      parentNotes: "Aisyah sangat antusias belajar gerakan salat. Perlu latihan lebih untuk bacaan.",
    },
    {
      id: "child2",
      name: "Ahmad",
      role: "Anak",
      age: 12,
      level: 6,
      avatar: "https://ui-avatars.com/api/?name=Ahmad&background=10B981&color=fff",
      totalPrayers: 89,
      accuracy: 82.1,
      streak: 8,
      badges: 11,
      isParent: false,
      parentNotes: "Ahmad sudah menguasai gerakan dasar. Mulai belajar tajwid tingkat lanjut.",
    },
  ]

  const familyChallenges = [
    {
      id: 1,
      title: "Salat Berjamaah Keluarga",
      description: "Lakukan salat berjamaah bersama keluarga 5x dalam seminggu",
      progress: 3,
      target: 5,
      participants: ["parent", "child1", "child2"],
      reward: 500,
      timeLeft: "3 hari",
      icon: "family-restroom",
      color: "#8B5CF6",
    },
    {
      id: 2,
      title: "Hafalan Doa Bersama",
      description: "Setiap anggota keluarga hafal 3 doa harian baru",
      progress: 2,
      target: 3,
      participants: ["parent", "child1", "child2"],
      reward: 300,
      timeLeft: "5 hari",
      icon: "menu-book",
      color: "#F59E0B",
    },
  ]

  const getCurrentProfile = () => {
    return familyProfiles.find((profile) => profile.id === selectedProfile)
  }

  const getChildren = () => {
    return familyProfiles.filter((profile) => !profile.isParent)
  }

  const renderProfileCard = (profile) => (
    <TouchableOpacity
      key={profile.id}
      style={[styles.profileCard, selectedProfile === profile.id && styles.profileCardActive]}
      onPress={() => setSelectedProfile(profile.id)}
    >
      <View style={styles.profileHeader}>
        <Image source={{ uri: profile.avatar }} style={styles.profileAvatar} />
        <View style={styles.profileBadge}>
          <Text style={styles.profileLevel}>Lv.{profile.level}</Text>
        </View>
        {profile.isParent && (
          <View style={styles.parentBadge}>
            <Icon name="admin-panel-settings" size={16} color="#FFFFFF" />
          </View>
        )}
      </View>
      <Text style={styles.profileName}>{profile.name}</Text>
      <Text style={styles.profileRole}>
        {profile.role} • {profile.age} tahun
      </Text>
      <View style={styles.profileStats}>
        <View style={styles.profileStat}>
          <Text style={styles.statNumber}>{profile.totalPrayers}</Text>
          <Text style={styles.statLabel}>Latihan</Text>
        </View>
        <View style={styles.profileStat}>
          <Text style={styles.statNumber}>{profile.accuracy}%</Text>
          <Text style={styles.statLabel}>Akurasi</Text>
        </View>
        <View style={styles.profileStat}>
          <Text style={styles.statNumber}>{profile.badges}</Text>
          <Text style={styles.statLabel}>Lencana</Text>
        </View>
      </View>
    </TouchableOpacity>
  )

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D4C55" barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mode Keluarga</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => setShowAddProfile(true)}>
          <Icon name="person-add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Family Overview */}
        <Animated.View style={[styles.familyOverview, { opacity: fadeAnim }]}>
          <View style={styles.overviewCard}>
            <View style={styles.overviewHeader}>
              <Text style={styles.overviewTitle}>👨‍👩‍👧‍👦 Keluarga Qadir</Text>
              <View style={styles.familyStats}>
                <Text style={styles.familyMemberCount}>{familyProfiles.length} anggota</Text>
              </View>
            </View>
            <View style={styles.familyProgress}>
              <View style={styles.progressItem}>
                <Text style={styles.progressNumber}>{familyProfiles.reduce((sum, p) => sum + p.totalPrayers, 0)}</Text>
                <Text style={styles.progressLabel}>Total Latihan</Text>
              </View>
              <View style={styles.progressItem}>
                <Text style={styles.progressNumber}>
                  {Math.round(familyProfiles.reduce((sum, p) => sum + p.accuracy, 0) / familyProfiles.length)}%
                </Text>
                <Text style={styles.progressLabel}>Rata-rata Akurasi</Text>
              </View>
              <View style={styles.progressItem}>
                <Text style={styles.progressNumber}>{familyProfiles.reduce((sum, p) => sum + p.badges, 0)}</Text>
                <Text style={styles.progressLabel}>Total Lencana</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Profile Selector */}
        <View style={styles.profileSection}>
          <Text style={styles.sectionTitle}>👥 Pilih Profil</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.profilesList}>
            {familyProfiles.map(renderProfileCard)}
            <TouchableOpacity style={styles.addProfileCard} onPress={() => setShowAddProfile(true)}>
              <View style={styles.addProfileIcon}>
                <Icon name="add" size={32} color="#0D4C55" />
              </View>
              <Text style={styles.addProfileText}>Tambah Profil</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Selected Profile Details */}
        {getCurrentProfile() && (
          <View style={styles.profileDetailsSection}>
            <Text style={styles.sectionTitle}>📊 Detail {getCurrentProfile().name}</Text>
            <View style={styles.profileDetailsCard}>
              <View style={styles.profileDetailsHeader}>
                <Image source={{ uri: getCurrentProfile().avatar }} style={styles.detailsAvatar} />
                <View style={styles.profileDetailsInfo}>
                  <Text style={styles.detailsName}>{getCurrentProfile().name}</Text>
                  <Text style={styles.detailsRole}>{getCurrentProfile().role}</Text>
                  <View style={styles.streakContainer}>
                    <Icon name="local-fire-department" size={16} color="#F59E0B" />
                    <Text style={styles.streakText}>{getCurrentProfile().streak} hari berturut-turut</Text>
                  </View>
                </View>
                <View style={styles.levelContainer}>
                  <Text style={styles.levelNumber}>Level {getCurrentProfile().level}</Text>
                  <View style={styles.levelProgress}>
                    <View style={styles.levelProgressFill} />
                  </View>
                </View>
              </View>

              {/* Parent Notes for Children */}
              {!getCurrentProfile().isParent && getCurrentProfile().parentNotes && (
                <View style={styles.parentNotesContainer}>
                  <View style={styles.parentNotesHeader}>
                    <Icon name="note" size={16} color="#3B82F6" />
                    <Text style={styles.parentNotesTitle}>Catatan Orang Tua</Text>
                  </View>
                  <Text style={styles.parentNotesText}>{getCurrentProfile().parentNotes}</Text>
                </View>
              )}

              {/* Quick Actions */}
              <View style={styles.quickActionsContainer}>
                <TouchableOpacity style={styles.quickAction}>
                  <Icon name="trending-up" size={20} color="#10B981" />
                  <Text style={styles.quickActionText}>Lihat Progress</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.quickAction}>
                  <Icon name="emoji-events" size={20} color="#F59E0B" />
                  <Text style={styles.quickActionText}>Lencana</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.quickAction}>
                  <Icon name="settings" size={20} color="#666" />
                  <Text style={styles.quickActionText}>Pengaturan</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {/* Family Challenges */}
        <View style={styles.challengesSection}>
          <Text style={styles.sectionTitle}>🎯 Tantangan Keluarga</Text>
          <View style={styles.challengesList}>
            {familyChallenges.map((challenge) => (
              <View key={challenge.id} style={styles.challengeCard}>
                <View style={styles.challengeHeader}>
                  <View style={[styles.challengeIcon, { backgroundColor: challenge.color }]}>
                    <Icon name={challenge.icon} size={24} color="#FFFFFF" />
                  </View>
                  <View style={styles.challengeInfo}>
                    <Text style={styles.challengeTitle}>{challenge.title}</Text>
                    <Text style={styles.challengeDescription}>{challenge.description}</Text>
                  </View>
                  <View style={styles.challengeReward}>
                    <Icon name="stars" size={16} color="#F59E0B" />
                    <Text style={styles.rewardText}>{challenge.reward}</Text>
                  </View>
                </View>

                <View style={styles.challengeProgress}>
                  <View style={styles.progressInfo}>
                    <Text style={styles.progressText}>
                      {challenge.progress}/{challenge.target} selesai
                    </Text>
                    <Text style={styles.timeLeftText}>{challenge.timeLeft} tersisa</Text>
                  </View>
                  <View style={styles.progressBar}>
                    <View
                      style={[
                        styles.progressFill,
                        {
                          width: `${(challenge.progress / challenge.target) * 100}%`,
                          backgroundColor: challenge.color,
                        },
                      ]}
                    />
                  </View>
                </View>

                <View style={styles.participantsContainer}>
                  <Text style={styles.participantsTitle}>Peserta:</Text>
                  <View style={styles.participantsList}>
                    {challenge.participants.map((participantId) => {
                      const participant = familyProfiles.find((p) => p.id === participantId)
                      return (
                        <View key={participantId} style={styles.participantItem}>
                          <Image source={{ uri: participant.avatar }} style={styles.participantAvatar} />
                          <Text style={styles.participantName}>{participant.name}</Text>
                        </View>
                      )
                    })}
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Parent Controls (only visible for parent) */}
        {getCurrentProfile()?.isParent && (
          <View style={styles.parentControlsSection}>
            <Text style={styles.sectionTitle}>👨‍👩‍👧 Kontrol Orang Tua</Text>
            <View style={styles.controlsGrid}>
              <TouchableOpacity style={styles.controlCard}>
                <Icon name="schedule" size={24} color="#3B82F6" />
                <Text style={styles.controlTitle}>Jadwal Latihan</Text>
                <Text style={styles.controlSubtitle}>Atur waktu latihan anak</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.controlCard}>
                <Icon name="notifications" size={24} color="#F59E0B" />
                <Text style={styles.controlTitle}>Pengingat</Text>
                <Text style={styles.controlSubtitle}>Kelola notifikasi</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.controlCard}>
                <Icon name="assessment" size={24} color="#10B981" />
                <Text style={styles.controlTitle}>Laporan</Text>
                <Text style={styles.controlSubtitle}>Lihat progress detail</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.controlCard}>
                <Icon name="security" size={24} color="#8B5CF6" />
                <Text style={styles.controlTitle}>Keamanan</Text>
                <Text style={styles.controlSubtitle}>Kontrol akses</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Add Profile Modal */}
      <Modal visible={showAddProfile} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Tambah Profil Baru</Text>
              <TouchableOpacity onPress={() => setShowAddProfile(false)}>
                <Icon name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>
            <View style={styles.modalBody}>
              <Text style={styles.modalDescription}>
                Tambahkan anggota keluarga baru untuk memantau progress ibadah mereka
              </Text>
              <View style={styles.profileTypeSelector}>
                <TouchableOpacity style={styles.profileTypeCard}>
                  <Icon name="child-care" size={32} color="#F59E0B" />
                  <Text style={styles.profileTypeTitle}>Anak</Text>
                  <Text style={styles.profileTypeSubtitle}>Untuk anak-anak</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.profileTypeCard}>
                  <Icon name="person" size={32} color="#10B981" />
                  <Text style={styles.profileTypeTitle}>Dewasa</Text>
                  <Text style={styles.profileTypeSubtitle}>Untuk orang dewasa</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setShowAddProfile(false)}>
                <Text style={styles.cancelButtonText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.addProfileButton}>
                <Text style={styles.addProfileButtonText}>Lanjutkan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  addButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  content: {
    flex: 1,
  },
  familyOverview: {
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 25,
  },
  overviewCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  overviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  overviewTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  familyStats: {
    backgroundColor: "#E8F5E8",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  familyMemberCount: {
    fontSize: 12,
    fontWeight: "600",
    color: "#10B981",
  },
  familyProgress: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  progressItem: {
    alignItems: "center",
  },
  progressNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 4,
  },
  progressLabel: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  profileSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 15,
  },
  profilesList: {
    paddingRight: 20,
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 15,
    marginRight: 15,
    width: 140,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: "relative",
  },
  profileCardActive: {
    borderWidth: 2,
    borderColor: "#0D4C55",
  },
  profileHeader: {
    position: "relative",
    marginBottom: 10,
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  profileBadge: {
    position: "absolute",
    bottom: -5,
    right: -5,
    backgroundColor: "#F59E0B",
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  profileLevel: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  parentBadge: {
    position: "absolute",
    top: -5,
    left: -5,
    backgroundColor: "#0D4C55",
    borderRadius: 10,
    padding: 4,
  },
  profileName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 4,
    textAlign: "center",
  },
  profileRole: {
    fontSize: 12,
    color: "#666",
    marginBottom: 10,
    textAlign: "center",
  },
  profileStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  profileStat: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  statLabel: {
    fontSize: 9,
    color: "#666",
  },
  addProfileCard: {
    backgroundColor: "#F3F4F6",
    borderRadius: 15,
    padding: 15,
    width: 140,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderStyle: "dashed",
  },
  addProfileIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#E8F5E8",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  addProfileText: {
    fontSize: 12,
    color: "#0D4C55",
    fontWeight: "600",
    textAlign: "center",
  },
  profileDetailsSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  profileDetailsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileDetailsHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  detailsAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  profileDetailsInfo: {
    flex: 1,
  },
  detailsName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 4,
  },
  detailsRole: {
    fontSize: 14,
    color: "#666",
    marginBottom: 6,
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
  levelContainer: {
    alignItems: "center",
  },
  levelNumber: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 4,
  },
  levelProgress: {
    width: 40,
    height: 4,
    backgroundColor: "#E5E7EB",
    borderRadius: 2,
  },
  levelProgressFill: {
    width: "70%",
    height: "100%",
    backgroundColor: "#10B981",
    borderRadius: 2,
  },
  parentNotesContainer: {
    backgroundColor: "#E3F2FD",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },
  parentNotesHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  parentNotesTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#3B82F6",
  },
  parentNotesText: {
    fontSize: 13,
    color: "#1E40AF",
    lineHeight: 18,
  },
  quickActionsContainer: {
    flexDirection: "row",
    gap: 10,
  },
  quickAction: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    gap: 6,
  },
  quickActionText: {
    fontSize: 12,
    color: "#0D4C55",
    fontWeight: "600",
  },
  challengesSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  challengesList: {
    gap: 15,
  },
  challengeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  challengeHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  challengeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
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
  challengeReward: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  rewardText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#F59E0B",
  },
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
    color: "#0D4C55",
    fontWeight: "600",
  },
  timeLeftText: {
    fontSize: 12,
    color: "#666",
  },
  progressBar: {
    height: 6,
    backgroundColor: "#E5E7EB",
    borderRadius: 3,
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
  },
  participantsContainer: {
    marginTop: 10,
  },
  participantsTitle: {
    fontSize: 12,
    color: "#666",
    marginBottom: 8,
  },
  participantsList: {
    flexDirection: "row",
    gap: 8,
  },
  participantItem: {
    alignItems: "center",
    gap: 4,
  },
  participantAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  participantName: {
    fontSize: 10,
    color: "#666",
  },
  parentControlsSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  controlsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  controlCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
    width: (width - 64) / 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  controlTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D4C55",
    marginTop: 8,
    marginBottom: 4,
    textAlign: "center",
  },
  controlSubtitle: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  bottomSpacing: {
    height: 30,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    width: "100%",
    maxHeight: "70%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  modalBody: {
    padding: 20,
  },
  modalDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
    marginBottom: 20,
  },
  profileTypeSelector: {
    flexDirection: "row",
    gap: 15,
  },
  profileTypeCard: {
    flex: 1,
    backgroundColor: "#F8FFFE",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E5E7EB",
  },
  profileTypeTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
    marginTop: 10,
    marginBottom: 4,
  },
  profileTypeSubtitle: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  modalFooter: {
    flexDirection: "row",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  addProfileButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#0D4C55",
    alignItems: "center",
  },
  addProfileButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
})

export default FamilyMode
