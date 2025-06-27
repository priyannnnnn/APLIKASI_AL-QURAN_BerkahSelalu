"use client"

import { useState } from "react"
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions, StatusBar, Image } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"

const { width, height } = Dimensions.get("window")

const FeaturesPreview = ({ navigation }) => {
  const [selectedFeature, setSelectedFeature] = useState(null)

  const supportingFeatures = [
    {
      id: 1,
      title: "Profil & Pelacakan Progress",
      subtitle: "Pantau perkembangan ibadah harian",
      description: "Lihat statistik latihan, grafik perkembangan, riwayat aktivitas, dan pencapaian lencana",
      icon: "trending-up",
      color: "#10B981",
      bgColor: "#E8F5E8",
      screen: "ProfileProgress",
      features: [
        "📊 Grafik perkembangan mingguan/bulanan",
        "🎯 Statistik akurasi dan durasi latihan",
        "🏆 Sistem lencana dan pencapaian",
        "📈 Level progress dan ranking",
        "📋 Riwayat aktivitas lengkap",
      ],
      preview: "https://via.placeholder.com/300x200/E8F5E8/10B981?text=Profile+%26+Progress",
    },
    {
      id: 2,
      title: "Modul Belajar Tajwid",
      subtitle: "Pelajaran tajwid interaktif",
      description: "Pelajari hukum tajwid dengan contoh ayat, audio pelafalan, dan latihan interaktif",
      icon: "school",
      color: "#3B82F6",
      bgColor: "#E3F2FD",
      screen: "TajwidLearning",
      features: [
        "📚 Pelajaran tajwid bertingkat",
        "🎵 Audio contoh pelafalan",
        "🎨 Visualisasi warna tajwid",
        "📝 Kuis dan latihan",
        "📖 Referensi huruf cepat",
      ],
      preview: "https://via.placeholder.com/300x200/E3F2FD/3B82F6?text=Tajwid+Learning",
    },
    {
      id: 3,
      title: "Doa Harian",
      subtitle: "Koleksi doa sehari-hari",
      description: "Kumpulan doa harian dengan audio, latin, terjemahan, dan sistem hafalan",
      icon: "menu-book",
      color: "#F59E0B",
      bgColor: "#FEF3C7",
      screen: "DailyPrayers",
      features: [
        "🤲 Doa pagi, sore, dan harian",
        "🔊 Audio pelafalan berkualitas",
        "❤️ Sistem favorit dan bookmark",
        "📊 Progress hafalan",
        "🎯 Latihan hafalan interaktif",
      ],
      preview: "https://via.placeholder.com/300x200/FEF3C7/F59E0B?text=Daily+Prayers",
    },
    {
      id: 4,
      title: "Tantangan & Lencana",
      subtitle: "Gamifikasi pembelajaran",
      description: "Sistem tantangan harian/mingguan, lencana pencapaian, dan papan peringkat",
      icon: "emoji-events",
      color: "#8B5CF6",
      bgColor: "#F3E8FF",
      screen: "ChallengesBadges",
      features: [
        "🎯 Tantangan harian dan mingguan",
        "🏆 Sistem lencana Bronze/Silver/Gold",
        "🏅 Papan peringkat komunitas",
        "⭐ Poin reward dan level up",
        "🔥 Streak konsistensi",
      ],
      preview: "https://via.placeholder.com/300x200/F3E8FF/8B5CF6?text=Challenges+%26+Badges",
    },
    {
      id: 5,
      title: "Mode Keluarga",
      subtitle: "Pantau progress anak",
      description: "Kelola multiple profil, pantau progress anak, dan tantangan keluarga",
      icon: "family-restroom",
      color: "#EF4444",
      bgColor: "#FEE2E2",
      screen: "FamilyMode",
      features: [
        "👨‍👩‍👧‍👦 Multiple profil dalam satu akun",
        "📊 Monitoring progress anak",
        "🎯 Tantangan keluarga bersama",
        "💌 Pesan motivasi orang tua",
        "🏆 Pencapaian keluarga",
      ],
      preview: "https://via.placeholder.com/300x200/FEE2E2/EF4444?text=Family+Mode",
    },
    {
      id: 6,
      title: "Pengingat Ibadah",
      subtitle: "Notifikasi latihan rutin",
      description: "Pengingat cerdas untuk latihan harian, jadwal doa, dan konsistensi ibadah",
      icon: "notifications",
      color: "#06B6D4",
      bgColor: "#E0F7FA",
      screen: "WorshipReminders",
      features: [
        "⏰ Notifikasi latihan terjadwal",
        "📅 Pengingat doa harian",
        "🔔 Reminder fleksibel",
        "📊 Tracking konsistensi",
        "🎯 Goal setting personal",
      ],
      preview: "https://via.placeholder.com/300x200/E0F7FA/06B6D4?text=Worship+Reminders",
    },
  ]

  const handleFeaturePress = (feature) => {
    if (feature.screen && navigation) {
      navigation.navigate(feature.screen)
    }
  }

  const handlePreviewPress = (feature) => {
    setSelectedFeature(feature)
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0D4C55" barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Preview Fitur Pendukung</Text>
        <TouchableOpacity style={styles.infoButton}>
          <Icon name="info-outline" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Overview Card */}
        <View style={styles.overviewCard}>
          <View style={styles.overviewHeader}>
            <Text style={styles.overviewTitle}>🚀 Fitur Pendukung MuslimAR</Text>
            <Text style={styles.overviewSubtitle}>
              Fitur-fitur yang memperkuat pembelajaran ibadah dan meningkatkan engagement pengguna
            </Text>
          </View>
          <View style={styles.overviewStats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>6</Text>
              <Text style={styles.statLabel}>Fitur Utama</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>25+</Text>
              <Text style={styles.statLabel}>Sub Fitur</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>100%</Text>
              <Text style={styles.statLabel}>Terintegrasi</Text>
            </View>
          </View>
        </View>

        {/* Features Grid */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>🎯 Fitur Pendukung</Text>
          <View style={styles.featuresGrid}>
            {supportingFeatures.map((feature) => (
              <View key={feature.id} style={[styles.featureCard, { backgroundColor: feature.bgColor }]}>
                {/* Feature Header */}
                <View style={styles.featureHeader}>
                  <View style={[styles.featureIcon, { backgroundColor: feature.color }]}>
                    <Icon name={feature.icon} size={28} color="#FFFFFF" />
                  </View>
                  <View style={styles.featureActions}>
                    <TouchableOpacity style={styles.previewButton} onPress={() => handlePreviewPress(feature)}>
                      <Icon name="visibility" size={16} color={feature.color} />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.openButton, { backgroundColor: feature.color }]}
                      onPress={() => handleFeaturePress(feature)}
                    >
                      <Icon name="open-in-new" size={16} color="#FFFFFF" />
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Feature Content */}
                <View style={styles.featureContent}>
                  <Text style={[styles.featureTitle, { color: feature.color }]}>{feature.title}</Text>
                  <Text style={styles.featureSubtitle}>{feature.subtitle}</Text>
                  <Text style={styles.featureDescription}>{feature.description}</Text>
                </View>

                {/* Feature List */}
                <View style={styles.featureList}>
                  {feature.features.slice(0, 3).map((item, index) => (
                    <View key={index} style={styles.featureListItem}>
                      <Text style={styles.featureListText}>{item}</Text>
                    </View>
                  ))}
                  {feature.features.length > 3 && (
                    <Text style={[styles.moreFeatures, { color: feature.color }]}>
                      +{feature.features.length - 3} fitur lainnya
                    </Text>
                  )}
                </View>

                {/* Feature Footer */}
                <View style={styles.featureFooter}>
                  <View style={styles.statusBadge}>
                    <Icon name="check-circle" size={14} color="#10B981" />
                    <Text style={styles.statusText}>Siap Digunakan</Text>
                  </View>
                  <TouchableOpacity
                    style={[styles.tryButton, { borderColor: feature.color }]}
                    onPress={() => handleFeaturePress(feature)}
                  >
                    <Text style={[styles.tryButtonText, { color: feature.color }]}>Coba</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Integration Info */}
        <View style={styles.integrationSection}>
          <Text style={styles.sectionTitle}>🔗 Integrasi Antar Fitur</Text>
          <View style={styles.integrationCard}>
            <View style={styles.integrationHeader}>
              <Icon name="hub" size={32} color="#0D4C55" />
              <Text style={styles.integrationTitle}>Ekosistem Terintegrasi</Text>
            </View>
            <Text style={styles.integrationDescription}>
              Semua fitur pendukung terhubung dengan fitur utama (AR Prayer Detection, Voice Recognition, QR Tajwid
              Scanner) untuk memberikan pengalaman pembelajaran yang holistik dan komprehensif.
            </Text>
            <View style={styles.integrationFlow}>
              <View style={styles.flowItem}>
                <Icon name="accessibility" size={20} color="#10B981" />
                <Text style={styles.flowText}>Latihan Salat</Text>
              </View>
              <Icon name="arrow-forward" size={16} color="#CCC" />
              <View style={styles.flowItem}>
                <Icon name="trending-up" size={20} color="#3B82F6" />
                <Text style={styles.flowText}>Progress</Text>
              </View>
              <Icon name="arrow-forward" size={16} color="#CCC" />
              <View style={styles.flowItem}>
                <Icon name="emoji-events" size={20} color="#F59E0B" />
                <Text style={styles.flowText}>Lencana</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>⚡ Aksi Cepat</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.quickAction} onPress={() => navigation.navigate("ProfileProgress")}>
              <Icon name="trending-up" size={24} color="#10B981" />
              <Text style={styles.quickActionText}>Lihat Progress</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction} onPress={() => navigation.navigate("ChallengesBadges")}>
              <Icon name="emoji-events" size={24} color="#F59E0B" />
              <Text style={styles.quickActionText}>Tantangan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction} onPress={() => navigation.navigate("TajwidLearning")}>
              <Icon name="school" size={24} color="#3B82F6" />
              <Text style={styles.quickActionText}>Belajar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction} onPress={() => navigation.navigate("DailyPrayers")}>
              <Icon name="menu-book" size={24} color="#8B5CF6" />
              <Text style={styles.quickActionText}>Doa</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Feature Detail Modal */}
      {selectedFeature && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedFeature.title}</Text>
              <TouchableOpacity onPress={() => setSelectedFeature(null)}>
                <Icon name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              {/* Preview Image */}
              <View style={styles.previewContainer}>
                <Image source={{ uri: selectedFeature.preview }} style={styles.previewImage} resizeMode="cover" />
                <View style={styles.previewOverlay}>
                  <Icon name="visibility" size={32} color="#FFFFFF" />
                  <Text style={styles.previewText}>Preview Design</Text>
                </View>
              </View>

              {/* Feature Details */}
              <View style={styles.detailsContainer}>
                <Text style={styles.detailsTitle}>📋 Detail Fitur</Text>
                <Text style={styles.detailsDescription}>{selectedFeature.description}</Text>

                <Text style={styles.featuresListTitle}>✨ Fitur Lengkap:</Text>
                {selectedFeature.features.map((feature, index) => (
                  <View key={index} style={styles.featureDetailItem}>
                    <Text style={styles.featureDetailText}>{feature}</Text>
                  </View>
                ))}
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.closeModalButton} onPress={() => setSelectedFeature(null)}>
                <Text style={styles.closeModalButtonText}>Tutup</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.openModalButton, { backgroundColor: selectedFeature.color }]}
                onPress={() => {
                  setSelectedFeature(null)
                  handleFeaturePress(selectedFeature)
                }}
              >
                <Icon name="open-in-new" size={16} color="#FFFFFF" />
                <Text style={styles.openModalButtonText}>Buka Fitur</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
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
  infoButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  content: {
    flex: 1,
  },
  overviewCard: {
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
  overviewHeader: {
    marginBottom: 20,
  },
  overviewTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 8,
  },
  overviewSubtitle: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  overviewStats: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statItem: {
    alignItems: "center",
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
  featuresSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 15,
  },
  featuresGrid: {
    gap: 20,
  },
  featureCard: {
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  featureHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  featureActions: {
    flexDirection: "row",
    gap: 8,
  },
  previewButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  openButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  featureContent: {
    marginBottom: 15,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  featureSubtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
  },
  featureList: {
    marginBottom: 15,
  },
  featureListItem: {
    marginBottom: 6,
  },
  featureListText: {
    fontSize: 12,
    color: "#666",
    lineHeight: 16,
  },
  moreFeatures: {
    fontSize: 12,
    fontWeight: "600",
    marginTop: 4,
  },
  featureFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    color: "#10B981",
    fontWeight: "500",
  },
  tryButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1,
  },
  tryButtonText: {
    fontSize: 12,
    fontWeight: "600",
  },
  integrationSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  integrationCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  integrationHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  integrationTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  integrationDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
    marginBottom: 15,
  },
  integrationFlow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  flowItem: {
    alignItems: "center",
    gap: 4,
  },
  flowText: {
    fontSize: 10,
    color: "#666",
    fontWeight: "500",
  },
  quickActionsSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  quickActions: {
    flexDirection: "row",
    gap: 12,
  },
  quickAction: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  quickActionText: {
    fontSize: 12,
    color: "#0D4C55",
    fontWeight: "600",
  },
  bottomSpacing: {
    height: 30,
  },

  // Modal Styles
  modalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    width: "100%",
    maxHeight: "85%",
    overflow: "hidden",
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
    flex: 1,
  },
  previewContainer: {
    height: 200,
    position: "relative",
    margin: 20,
    borderRadius: 12,
    overflow: "hidden",
  },
  previewImage: {
    width: "100%",
    height: "100%",
  },
  previewOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  previewText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 8,
  },
  detailsContainer: {
    padding: 20,
  },
  detailsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 8,
  },
  detailsDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
    marginBottom: 15,
  },
  featuresListTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 10,
  },
  featureDetailItem: {
    marginBottom: 8,
  },
  featureDetailText: {
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
  },
  modalFooter: {
    flexDirection: "row",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    gap: 12,
  },
  closeModalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
  },
  closeModalButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  openModalButton: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 12,
    gap: 6,
  },
  openModalButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
})

export default FeaturesPreview
