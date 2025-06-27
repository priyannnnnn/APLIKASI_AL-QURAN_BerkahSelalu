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
} from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"

const { width, height } = Dimensions.get("window")

const DailyPrayers = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState("morning") // morning, evening, daily, special
  const [selectedPrayer, setSelectedPrayer] = useState(null)
  const [audioPlaying, setAudioPlaying] = useState(false)
  const [audioSpeed, setAudioSpeed] = useState("normal")
  const [favoritesPrayers, setFavoritesPrayers] = useState([])
  const [fadeAnim] = useState(new Animated.Value(0))

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start()
  }, [])

  const categories = [
    { id: "morning", name: "Pagi", icon: "wb-sunny", color: "#F59E0B" },
    { id: "evening", name: "Sore", icon: "brightness-3", color: "#8B5CF6" },
    { id: "daily", name: "Harian", icon: "today", color: "#10B981" },
    { id: "special", name: "Khusus", icon: "star", color: "#EF4444" },
  ]

  const morningPrayers = [
    {
      id: 1,
      title: "Doa Bangun Tidur",
      arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
      latin: "Alhamdulillahil-ladzi ahyana ba'da ma amatana wa ilaihin-nusyur",
      meaning:
        "Segala puji bagi Allah yang telah menghidupkan kami setelah mematikan kami dan kepada-Nya kami akan dibangkitkan",
      category: "morning",
      situation: "Saat bangun tidur",
      benefits: "Mengingat nikmat hidup dari Allah",
      favorite: false,
      learned: true,
    },
    {
      id: 2,
      title: "Doa Keluar Rumah",
      arabic: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
      latin: "Bismillahi tawakkaltu 'alallahi wa la hawla wa la quwwata illa billah",
      meaning:
        "Dengan nama Allah, aku bertawakal kepada Allah. Tidak ada daya dan kekuatan kecuali dengan pertolongan Allah",
      category: "morning",
      situation: "Saat keluar rumah",
      benefits: "Mendapat perlindungan Allah",
      favorite: true,
      learned: true,
    },
    {
      id: 3,
      title: "Doa Masuk Masjid",
      arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
      latin: "Allahumma-ftah li abwaba rahmatik",
      meaning: "Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu",
      category: "morning",
      situation: "Saat masuk masjid",
      benefits: "Mendapat rahmat Allah",
      favorite: false,
      learned: false,
    },
  ]

  const eveningPrayers = [
    {
      id: 4,
      title: "Doa Masuk Rumah",
      arabic: "بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
      latin: "Bismillahi walajna wa bismillahi kharajna wa 'alallahi rabbina tawakkalna",
      meaning:
        "Dengan nama Allah kami masuk, dengan nama Allah kami keluar, dan kepada Allah Tuhan kami, kami bertawakal",
      category: "evening",
      situation: "Saat masuk rumah",
      benefits: "Keberkahan dalam rumah",
      favorite: true,
      learned: true,
    },
    {
      id: 5,
      title: "Doa Sebelum Tidur",
      arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
      latin: "Bismika Allahumma amutu wa ahya",
      meaning: "Dengan nama-Mu ya Allah, aku mati dan aku hidup",
      category: "evening",
      situation: "Sebelum tidur",
      benefits: "Perlindungan saat tidur",
      favorite: false,
      learned: true,
    },
  ]

  const dailyPrayers = [
    {
      id: 6,
      title: "Doa Sebelum Makan",
      arabic: "بِسْمِ اللَّهِ",
      latin: "Bismillah",
      meaning: "Dengan nama Allah",
      category: "daily",
      situation: "Sebelum makan",
      benefits: "Keberkahan makanan",
      favorite: true,
      learned: true,
    },
    {
      id: 7,
      title: "Doa Sesudah Makan",
      arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
      latin: "Alhamdulillahil-ladzi ath'amana wa saqana wa ja'alana muslimin",
      meaning:
        "Segala puji bagi Allah yang telah memberi kami makan dan minum serta menjadikan kami orang-orang muslim",
      category: "daily",
      situation: "Sesudah makan",
      benefits: "Syukur atas nikmat makanan",
      favorite: false,
      learned: true,
    },
    {
      id: 8,
      title: "Doa Masuk Kamar Mandi",
      arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
      latin: "Allahumma inni a'udzu bika minal khubutsi wal khaba'its",
      meaning: "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari setan laki-laki dan setan perempuan",
      category: "daily",
      situation: "Masuk kamar mandi",
      benefits: "Perlindungan dari setan",
      favorite: false,
      learned: false,
    },
  ]

  const specialPrayers = [
    {
      id: 9,
      title: "Doa Ketika Hujan",
      arabic: "اللَّهُمَّ صَيِّبًا نَافِعًا",
      latin: "Allahumma shayyiban nafi'a",
      meaning: "Ya Allah, jadikanlah hujan yang bermanfaat",
      category: "special",
      situation: "Saat turun hujan",
      benefits: "Memohon keberkahan hujan",
      favorite: false,
      learned: false,
    },
    {
      id: 10,
      title: "Doa Ketika Sakit",
      arabic: "أَذْهِبِ الْبَاسَ رَبَّ النَّاسِ وَاشْفِ أَنْتَ الشَّافِي لَا شِفَاءَ إِلَّا شِفَاؤُكَ شِفَاءً لَا يُغَادِرُ سَقَمًا",
      latin:
        "Adzhib al-ba'sa rabban-nasi wasyhfi anta asy-syafi la syifa'a illa syifa'uka syifa'an la yughadiru saqama",
      meaning:
        "Hilangkanlah penyakit, wahai Tuhan manusia, sembuhkanlah, Engkau Maha Penyembuh, tidak ada kesembuhan kecuali kesembuhan dari-Mu, kesembuhan yang tidak meninggalkan penyakit",
      category: "special",
      situation: "Ketika sakit",
      benefits: "Memohon kesembuhan",
      favorite: true,
      learned: false,
    },
  ]

  const getCurrentPrayers = () => {
    switch (selectedCategory) {
      case "morning":
        return morningPrayers
      case "evening":
        return eveningPrayers
      case "daily":
        return dailyPrayers
      case "special":
        return specialPrayers
      default:
        return morningPrayers
    }
  }

  const getAllPrayers = () => {
    return [...morningPrayers, ...eveningPrayers, ...dailyPrayers, ...specialPrayers]
  }

  const getFavorites = () => {
    return getAllPrayers().filter((prayer) => prayer.favorite)
  }

  const getProgress = () => {
    const allPrayers = getAllPrayers()
    const learnedPrayers = allPrayers.filter((prayer) => prayer.learned)
    return Math.round((learnedPrayers.length / allPrayers.length) * 100)
  }

  const handlePrayerPress = (prayer) => {
    setSelectedPrayer(prayer)
  }

  const handleAudioPlay = () => {
    setAudioPlaying(!audioPlaying)
    if (!audioPlaying) {
      setTimeout(() => setAudioPlaying(false), 4000)
    }
  }

  const toggleFavorite = (prayerId) => {
    // In real app, this would update the database
    console.log("Toggle favorite for prayer:", prayerId)
  }

  const markAsLearned = (prayerId) => {
    // In real app, this would update the database
    console.log("Mark as learned:", prayerId)
  }

  const renderPrayerCard = (prayer) => (
    <TouchableOpacity key={prayer.id} style={styles.prayerCard} onPress={() => handlePrayerPress(prayer)}>
      <View style={styles.prayerHeader}>
        <View style={styles.prayerInfo}>
          <Text style={styles.prayerTitle}>{prayer.title}</Text>
          <Text style={styles.prayerSituation}>{prayer.situation}</Text>
        </View>
        <View style={styles.prayerActions}>
          <TouchableOpacity
            style={[styles.favoriteButton, prayer.favorite && styles.favoriteButtonActive]}
            onPress={() => toggleFavorite(prayer.id)}
          >
            <Icon
              name={prayer.favorite ? "favorite" : "favorite-border"}
              size={20}
              color={prayer.favorite ? "#EF4444" : "#CCC"}
            />
          </TouchableOpacity>
          {prayer.learned && (
            <View style={styles.learnedBadge}>
              <Icon name="check-circle" size={16} color="#10B981" />
            </View>
          )}
        </View>
      </View>

      <View style={styles.prayerContent}>
        <Text style={styles.arabicText}>{prayer.arabic}</Text>
        <Text style={styles.latinText}>{prayer.latin}</Text>
        <Text style={styles.meaningText}>"{prayer.meaning}"</Text>
      </View>

      <View style={styles.prayerFooter}>
        <View style={styles.benefitsContainer}>
          <Icon name="lightbulb-outline" size={14} color="#F59E0B" />
          <Text style={styles.benefitsText}>{prayer.benefits}</Text>
        </View>
        <TouchableOpacity style={styles.playButton}>
          <Icon name="play-arrow" size={16} color="#0D4C55" />
        </TouchableOpacity>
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
        <Text style={styles.headerTitle}>Doa Harian</Text>
        <TouchableOpacity style={styles.searchButton}>
          <Icon name="search" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Progress Overview */}
        <Animated.View style={[styles.progressOverview, { opacity: fadeAnim }]}>
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>🤲 Progress Hafalan</Text>
              <View style={styles.progressBadge}>
                <Text style={styles.progressPercent}>{getProgress()}%</Text>
              </View>
            </View>
            <View style={styles.progressStats}>
              <View style={styles.progressStat}>
                <Text style={styles.statNumber}>{getAllPrayers().filter((p) => p.learned).length}</Text>
                <Text style={styles.statLabel}>Doa Dikuasai</Text>
              </View>
              <View style={styles.progressStat}>
                <Text style={styles.statNumber}>{getFavorites().length}</Text>
                <Text style={styles.statLabel}>Favorit</Text>
              </View>
              <View style={styles.progressStat}>
                <Text style={styles.statNumber}>{getAllPrayers().length}</Text>
                <Text style={styles.statLabel}>Total Doa</Text>
              </View>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${getProgress()}%` }]} />
            </View>
          </View>
        </Animated.View>

        {/* Quick Access */}
        <View style={styles.quickAccessSection}>
          <Text style={styles.sectionTitle}>⚡ Akses Cepat</Text>
          <View style={styles.quickAccessButtons}>
            <TouchableOpacity style={styles.quickAccessButton}>
              <Icon name="favorite" size={20} color="#EF4444" />
              <Text style={styles.quickAccessText}>Favorit</Text>
              <View style={styles.quickAccessBadge}>
                <Text style={styles.quickAccessBadgeText}>{getFavorites().length}</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAccessButton}>
              <Icon name="schedule" size={20} color="#F59E0B" />
              <Text style={styles.quickAccessText}>Hari Ini</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAccessButton}>
              <Icon name="trending-up" size={20} color="#10B981" />
              <Text style={styles.quickAccessText}>Latihan</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Category Selector */}
        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Pilih Kategori</Text>
          <View style={styles.categoryTabs}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[styles.categoryTab, selectedCategory === category.id && styles.categoryTabActive]}
                onPress={() => setSelectedCategory(category.id)}
              >
                <Icon
                  name={category.icon}
                  size={20}
                  color={selectedCategory === category.id ? "#FFFFFF" : category.color}
                />
                <Text
                  style={[
                    styles.categoryTabText,
                    selectedCategory === category.id && styles.categoryTabTextActive,
                    { color: selectedCategory === category.id ? "#FFFFFF" : category.color },
                  ]}
                >
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Prayers List */}
        <View style={styles.prayersSection}>
          <View style={styles.prayersHeader}>
            <Text style={styles.sectionTitle}>
              {selectedCategory === "morning"
                ? "🌅 Doa Pagi Hari"
                : selectedCategory === "evening"
                  ? "🌙 Doa Sore Hari"
                  : selectedCategory === "daily"
                    ? "📅 Doa Harian"
                    : "⭐ Doa Khusus"}
            </Text>
            <Text style={styles.prayersCount}>{getCurrentPrayers().length} doa</Text>
          </View>
          <View style={styles.prayersList}>{getCurrentPrayers().map(renderPrayerCard)}</View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Prayer Detail Modal */}
      <Modal visible={selectedPrayer !== null} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalTitleContainer}>
                <Text style={styles.modalTitle}>{selectedPrayer?.title}</Text>
                <Text style={styles.modalSituation}>{selectedPrayer?.situation}</Text>
              </View>
              <TouchableOpacity onPress={() => setSelectedPrayer(null)}>
                <Icon name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              {/* Arabic Text */}
              <View style={styles.arabicContainer}>
                <Text style={styles.modalArabicText}>{selectedPrayer?.arabic}</Text>
              </View>

              {/* Latin Text */}
              <View style={styles.latinContainer}>
                <Text style={styles.modalLatinText}>{selectedPrayer?.latin}</Text>
              </View>

              {/* Meaning */}
              <View style={styles.meaningContainer}>
                <Text style={styles.meaningLabel}>Artinya:</Text>
                <Text style={styles.modalMeaningText}>"{selectedPrayer?.meaning}"</Text>
              </View>

              {/* Audio Controls */}
              <View style={styles.audioControls}>
                <View style={styles.audioHeader}>
                  <Icon name="volume-up" size={20} color="#0D4C55" />
                  <Text style={styles.audioTitle}>Audio Pelafalan</Text>
                </View>
                <View style={styles.audioButtons}>
                  <TouchableOpacity style={styles.playButton} onPress={handleAudioPlay}>
                    <Icon name={audioPlaying ? "pause" : "play-arrow"} size={24} color="#FFFFFF" />
                  </TouchableOpacity>
                  <View style={styles.speedControls}>
                    {["slow", "normal", "fast"].map((speed) => (
                      <TouchableOpacity
                        key={speed}
                        style={[styles.speedButton, audioSpeed === speed && styles.speedButtonActive]}
                        onPress={() => setAudioSpeed(speed)}
                      >
                        <Text style={[styles.speedButtonText, audioSpeed === speed && styles.speedButtonTextActive]}>
                          {speed === "slow" ? "Lambat" : speed === "normal" ? "Normal" : "Cepat"}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>

              {/* Benefits */}
              <View style={styles.benefitsSection}>
                <Text style={styles.benefitsTitle}>💡 Manfaat & Keutamaan</Text>
                <Text style={styles.benefitsDescription}>{selectedPrayer?.benefits}</Text>
              </View>

              {/* Practice Section */}
              <View style={styles.practiceSection}>
                <Text style={styles.practiceTitle}>📚 Latihan Hafalan</Text>
                <View style={styles.practiceButtons}>
                  <TouchableOpacity style={styles.practiceButton}>
                    <Icon name="visibility-off" size={20} color="#0D4C55" />
                    <Text style={styles.practiceButtonText}>Latihan Hafalan</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.practiceButton}>
                    <Icon name="record-voice-over" size={20} color="#0D4C55" />
                    <Text style={styles.practiceButtonText}>Latihan Baca</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={[styles.favoriteModalButton, selectedPrayer?.favorite && styles.favoriteModalButtonActive]}
                onPress={() => toggleFavorite(selectedPrayer?.id)}
              >
                <Icon
                  name={selectedPrayer?.favorite ? "favorite" : "favorite-border"}
                  size={20}
                  color={selectedPrayer?.favorite ? "#FFFFFF" : "#EF4444"}
                />
                <Text
                  style={[
                    styles.favoriteModalButtonText,
                    selectedPrayer?.favorite && styles.favoriteModalButtonTextActive,
                  ]}
                >
                  {selectedPrayer?.favorite ? "Hapus Favorit" : "Tambah Favorit"}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.learnedModalButton, selectedPrayer?.learned && styles.learnedModalButtonActive]}
                onPress={() => markAsLearned(selectedPrayer?.id)}
              >
                <Icon
                  name={selectedPrayer?.learned ? "check-circle" : "check-circle-outline"}
                  size={20}
                  color={selectedPrayer?.learned ? "#FFFFFF" : "#10B981"}
                />
                <Text
                  style={[
                    styles.learnedModalButtonText,
                    selectedPrayer?.learned && styles.learnedModalButtonTextActive,
                  ]}
                >
                  {selectedPrayer?.learned ? "Sudah Dikuasai" : "Tandai Dikuasai"}
                </Text>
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
  searchButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  content: {
    flex: 1,
  },
  progressOverview: {
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 25,
  },
  progressCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  progressBadge: {
    backgroundColor: "#E8F5E8",
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  progressPercent: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#10B981",
  },
  progressStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  progressStat: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  progressBar: {
    height: 6,
    backgroundColor: "#E5E7EB",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#10B981",
    borderRadius: 3,
  },
  quickAccessSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 15,
  },
  quickAccessButtons: {
    flexDirection: "row",
    gap: 12,
  },
  quickAccessButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    position: "relative",
  },
  quickAccessText: {
    fontSize: 12,
    color: "#0D4C55",
    fontWeight: "600",
    marginTop: 8,
  },
  quickAccessBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#EF4444",
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 16,
  },
  quickAccessBadgeText: {
    fontSize: 10,
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
  },
  categorySection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  categoryTabs: {
    flexDirection: "row",
    gap: 8,
  },
  categoryTab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    gap: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryTabActive: {
    backgroundColor: "#0D4C55",
  },
  categoryTabText: {
    fontSize: 12,
    fontWeight: "600",
  },
  categoryTabTextActive: {
    color: "#FFFFFF",
  },
  prayersSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  prayersHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  prayersCount: {
    fontSize: 14,
    color: "#666",
  },
  prayersList: {
    gap: 15,
  },
  prayerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  prayerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 15,
  },
  prayerInfo: {
    flex: 1,
  },
  prayerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 4,
  },
  prayerSituation: {
    fontSize: 14,
    color: "#666",
  },
  prayerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  favoriteButton: {
    padding: 6,
  },
  favoriteButtonActive: {
    backgroundColor: "#FEE2E2",
    borderRadius: 15,
  },
  learnedBadge: {
    backgroundColor: "#DCFCE7",
    borderRadius: 12,
    padding: 4,
  },
  prayerContent: {
    marginBottom: 15,
  },
  arabicText: {
    fontSize: 18,
    fontFamily: "serif",
    color: "#0D4C55",
    textAlign: "right",
    marginBottom: 10,
    lineHeight: 28,
  },
  latinText: {
    fontSize: 14,
    color: "#666",
    fontStyle: "italic",
    marginBottom: 8,
    lineHeight: 20,
  },
  meaningText: {
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
  },
  prayerFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  benefitsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    flex: 1,
  },
  benefitsText: {
    fontSize: 12,
    color: "#F59E0B",
    fontWeight: "500",
  },
  playButton: {
    backgroundColor: "#E8F5E8",
    borderRadius: 20,
    padding: 8,
  },
  bottomSpacing: {
    height: 30,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingTop: 20,
    maxHeight: "90%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  modalTitleContainer: {
    flex: 1,
    marginRight: 15,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 4,
  },
  modalSituation: {
    fontSize: 16,
    color: "#666",
  },
  modalBody: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  arabicContainer: {
    backgroundColor: "#F8FFFE",
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
  },
  modalArabicText: {
    fontSize: 24,
    fontFamily: "serif",
    color: "#0D4C55",
    textAlign: "right",
    lineHeight: 36,
  },
  latinContainer: {
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },
  modalLatinText: {
    fontSize: 16,
    color: "#666",
    fontStyle: "italic",
    lineHeight: 24,
  },
  meaningContainer: {
    marginBottom: 20,
  },
  meaningLabel: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 8,
  },
  modalMeaningText: {
    fontSize: 15,
    color: "#666",
    lineHeight: 22,
  },
  audioControls: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  audioHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  audioTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  audioButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  speedControls: {
    flex: 1,
    flexDirection: "row",
    gap: 6,
  },
  speedButton: {
    flex: 1,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 15,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
  },
  speedButtonActive: {
    backgroundColor: "#0D4C55",
  },
  speedButtonText: {
    fontSize: 11,
    color: "#666",
    fontWeight: "500",
  },
  speedButtonTextActive: {
    color: "#FFFFFF",
  },
  benefitsSection: {
    backgroundColor: "#FEF3C7",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  benefitsTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#92400E",
    marginBottom: 8,
  },
  benefitsDescription: {
    fontSize: 13,
    color: "#92400E",
    lineHeight: 18,
  },
  practiceSection: {
    marginBottom: 20,
  },
  practiceTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 12,
  },
  practiceButtons: {
    flexDirection: "row",
    gap: 10,
  },
  practiceButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "#0D4C55",
    gap: 6,
  },
  practiceButtonText: {
    fontSize: 12,
    color: "#0D4C55",
    fontWeight: "600",
  },
  modalFooter: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingBottom: 30,
    gap: 10,
  },
  favoriteModalButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#EF4444",
    gap: 6,
  },
  favoriteModalButtonActive: {
    backgroundColor: "#EF4444",
  },
  favoriteModalButtonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#EF4444",
  },
  favoriteModalButtonTextActive: {
    color: "#FFFFFF",
  },
  learnedModalButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#10B981",
    gap: 6,
  },
  learnedModalButtonActive: {
    backgroundColor: "#10B981",
  },
  learnedModalButtonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#10B981",
  },
  learnedModalButtonTextActive: {
    color: "#FFFFFF",
  },
})

export default DailyPrayers
