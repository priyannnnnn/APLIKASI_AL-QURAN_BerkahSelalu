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

const TajwidLearning = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState("basic") // basic, advanced, practice
  const [selectedLesson, setSelectedLesson] = useState(null)
  const [audioPlaying, setAudioPlaying] = useState(false)
  const [currentExample, setCurrentExample] = useState(0)
  const [fadeAnim] = useState(new Animated.Value(0))

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start()
  }, [])

  const categories = [
    { id: "basic", name: "Dasar", icon: "school", color: "#10B981" },
    { id: "advanced", name: "Lanjutan", icon: "auto-stories", color: "#3B82F6" },
    { id: "practice", name: "Latihan", icon: "quiz", color: "#8B5CF6" },
  ]

  const basicLessons = [
    {
      id: 1,
      title: "Nun Sukun & Tanwin",
      subtitle: "4 Hukum Dasar",
      progress: 100,
      duration: "15 menit",
      difficulty: "Mudah",
      color: "#10B981",
      rules: ["Izhar", "Idgham", "Iqlab", "Ikhfa"],
      completed: true,
    },
    {
      id: 2,
      title: "Mim Sukun",
      subtitle: "3 Hukum Bacaan",
      progress: 75,
      duration: "12 menit",
      difficulty: "Mudah",
      color: "#3B82F6",
      rules: ["Izhar Syafawi", "Idgham Mimi", "Ikhfa Syafawi"],
      completed: false,
    },
    {
      id: 3,
      title: "Qalqalah",
      subtitle: "Huruf Memantul",
      progress: 60,
      duration: "10 menit",
      difficulty: "Mudah",
      color: "#F59E0B",
      rules: ["Qalqalah Sugra", "Qalqalah Kubra"],
      completed: false,
    },
    {
      id: 4,
      title: "Mad (Panjang)",
      subtitle: "Bacaan Panjang",
      progress: 30,
      duration: "18 menit",
      difficulty: "Sedang",
      color: "#EF4444",
      rules: ["Mad Thabi'i", "Mad Wajib", "Mad Jaiz"],
      completed: false,
    },
  ]

  const advancedLessons = [
    {
      id: 5,
      title: "Waqf & Ibtida",
      subtitle: "Tanda Berhenti",
      progress: 0,
      duration: "20 menit",
      difficulty: "Sulit",
      color: "#8B5CF6",
      rules: ["Waqf Tam", "Waqf Kafi", "Waqf Hasan"],
      completed: false,
    },
    {
      id: 6,
      title: "Ghunnah",
      subtitle: "Dengung Sempurna",
      progress: 0,
      duration: "15 menit",
      difficulty: "Sedang",
      color: "#06B6D4",
      rules: ["Ghunnah Kamil", "Ghunnah Naqis"],
      completed: false,
    },
  ]

  const practiceQuizzes = [
    {
      id: 7,
      title: "Kuis Nun Sukun",
      subtitle: "10 Soal",
      progress: 80,
      duration: "5 menit",
      difficulty: "Mudah",
      color: "#10B981",
      type: "quiz",
      questions: 10,
      completed: false,
    },
    {
      id: 8,
      title: "Identifikasi Tajwid",
      subtitle: "Ayat Al-Fatihah",
      progress: 0,
      duration: "8 menit",
      difficulty: "Sedang",
      color: "#3B82F6",
      type: "practice",
      questions: 15,
      completed: false,
    },
  ]

  const getCurrentLessons = () => {
    switch (selectedCategory) {
      case "basic":
        return basicLessons
      case "advanced":
        return advancedLessons
      case "practice":
        return practiceQuizzes
      default:
        return basicLessons
    }
  }

  const tajwidExamples = {
    izhar: {
      title: "Izhar Halqi",
      description: "Nun sukun atau tanwin bertemu huruf halqi, dibaca jelas tanpa dengung",
      letters: ["ء", "ه", "ع", "ح", "غ", "خ"],
      examples: [
        { arabic: "مِنْ أَنْفُسِهِمْ", latin: "min anfusihim", meaning: "dari diri mereka sendiri" },
        { arabic: "مَنْ هَاجَرَ", latin: "man hajara", meaning: "siapa yang berhijrah" },
        { arabic: "مِنْ عِلْمٍ", latin: "min 'ilmin", meaning: "dari ilmu" },
      ],
      color: "#F59E0B",
    },
    idgham: {
      title: "Idgham",
      description: "Nun sukun atau tanwin bertemu huruf idgham, dibaca melebur",
      letters: ["ي", "ر", "م", "ل", "و", "ن"],
      examples: [
        { arabic: "مِنْ يَشَاءُ", latin: "may yasya'u", meaning: "siapa yang dikehendaki" },
        { arabic: "مِنْ رَبِّهِمْ", latin: "mir rabbihim", meaning: "dari Tuhan mereka" },
        { arabic: "غَفُورٌ رَحِيمٌ", latin: "ghafurur rahim", meaning: "Maha Pengampun lagi Maha Penyayang" },
      ],
      color: "#EF4444",
    },
  }

  const handleLessonPress = (lesson) => {
    setSelectedLesson(lesson)
  }

  const handleAudioPlay = () => {
    setAudioPlaying(!audioPlaying)
    if (!audioPlaying) {
      setTimeout(() => setAudioPlaying(false), 3000)
    }
  }

  const renderLessonCard = (lesson) => (
    <TouchableOpacity
      key={lesson.id}
      style={[styles.lessonCard, { borderLeftColor: lesson.color }]}
      onPress={() => handleLessonPress(lesson)}
    >
      <View style={styles.lessonHeader}>
        <View style={styles.lessonInfo}>
          <Text style={styles.lessonTitle}>{lesson.title}</Text>
          <Text style={styles.lessonSubtitle}>{lesson.subtitle}</Text>
          <View style={styles.lessonMeta}>
            <View style={styles.metaItem}>
              <Icon name="schedule" size={14} color="#666" />
              <Text style={styles.metaText}>{lesson.duration}</Text>
            </View>
            <View style={styles.metaItem}>
              <Icon name="signal-cellular-alt" size={14} color="#666" />
              <Text style={styles.metaText}>{lesson.difficulty}</Text>
            </View>
            {lesson.type === "quiz" && (
              <View style={styles.metaItem}>
                <Icon name="quiz" size={14} color="#666" />
                <Text style={styles.metaText}>{lesson.questions} soal</Text>
              </View>
            )}
          </View>
        </View>
        <View style={styles.lessonProgress}>
          <View style={[styles.progressCircle, { borderColor: lesson.color }]}>
            <Text style={[styles.progressText, { color: lesson.color }]}>{lesson.progress}%</Text>
          </View>
          {lesson.completed && (
            <View style={styles.completedBadge}>
              <Icon name="check-circle" size={16} color="#10B981" />
            </View>
          )}
        </View>
      </View>

      {lesson.rules && (
        <View style={styles.rulesContainer}>
          {lesson.rules.map((rule, index) => (
            <View key={index} style={[styles.ruleTag, { backgroundColor: lesson.color + "20" }]}>
              <Text style={[styles.ruleText, { color: lesson.color }]}>{rule}</Text>
            </View>
          ))}
        </View>
      )}

      <View style={styles.lessonFooter}>
        <TouchableOpacity style={[styles.startButton, { backgroundColor: lesson.color }]}>
          <Icon name={lesson.progress > 0 ? "play-arrow" : "play-circle-filled"} size={16} color="#FFFFFF" />
          <Text style={styles.startButtonText}>{lesson.progress > 0 ? "Lanjutkan" : "Mulai"}</Text>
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
        <Text style={styles.headerTitle}>Modul Belajar Tajwid</Text>
        <TouchableOpacity style={styles.searchButton}>
          <Icon name="search" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Progress Overview */}
        <Animated.View style={[styles.progressOverview, { opacity: fadeAnim }]}>
          <View style={styles.overviewCard}>
            <View style={styles.overviewHeader}>
              <Text style={styles.overviewTitle}>📚 Progress Belajar</Text>
              <View style={styles.overallProgress}>
                <Text style={styles.overallProgressText}>68%</Text>
              </View>
            </View>
            <View style={styles.progressStats}>
              <View style={styles.progressStat}>
                <Text style={styles.statNumber}>12</Text>
                <Text style={styles.statLabel}>Pelajaran Selesai</Text>
              </View>
              <View style={styles.progressStat}>
                <Text style={styles.statNumber}>8</Text>
                <Text style={styles.statLabel}>Kuis Lulus</Text>
              </View>
              <View style={styles.progressStat}>
                <Text style={styles.statNumber}>45h</Text>
                <Text style={styles.statLabel}>Total Belajar</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Category Selector */}
        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Pilih Kategori</Text>
          <View style={styles.categoryTabs}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryTab,
                  selectedCategory === category.id && styles.categoryTabActive,
                  { borderColor: category.color },
                ]}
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

        {/* Lessons List */}
        <View style={styles.lessonsSection}>
          <View style={styles.lessonsHeader}>
            <Text style={styles.sectionTitle}>
              {selectedCategory === "basic"
                ? "🎯 Pelajaran Dasar"
                : selectedCategory === "advanced"
                  ? "🚀 Pelajaran Lanjutan"
                  : "📝 Latihan & Kuis"}
            </Text>
            <Text style={styles.lessonsCount}>{getCurrentLessons().length} materi</Text>
          </View>
          <View style={styles.lessonsList}>{getCurrentLessons().map(renderLessonCard)}</View>
        </View>

        {/* Quick Reference */}
        <View style={styles.referenceSection}>
          <Text style={styles.sectionTitle}>📖 Referensi Cepat</Text>
          <View style={styles.referenceCards}>
            <TouchableOpacity style={styles.referenceCard}>
              <View style={[styles.referenceIcon, { backgroundColor: "#F59E0B" }]}>
                <Icon name="visibility" size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.referenceTitle}>Huruf Halqi</Text>
              <Text style={styles.referenceSubtitle}>6 huruf untuk Izhar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.referenceCard}>
              <View style={[styles.referenceIcon, { backgroundColor: "#EF4444" }]}>
                <Icon name="merge-type" size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.referenceTitle}>Huruf Idgham</Text>
              <Text style={styles.referenceSubtitle}>يرملون</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.referenceCard}>
              <View style={[styles.referenceIcon, { backgroundColor: "#10B981" }]}>
                <Icon name="vibration" size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.referenceTitle}>Huruf Qalqalah</Text>
              <Text style={styles.referenceSubtitle}>قطبجد</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.referenceCard}>
              <View style={[styles.referenceIcon, { backgroundColor: "#3B82F6" }]}>
                <Icon name="straighten" size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.referenceTitle}>Mad Thabi'i</Text>
              <Text style={styles.referenceSubtitle}>2 harakat</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Lesson Detail Modal */}
      <Modal visible={selectedLesson !== null} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalTitleContainer}>
                <Text style={styles.modalTitle}>{selectedLesson?.title}</Text>
                <Text style={styles.modalSubtitle}>{selectedLesson?.subtitle}</Text>
              </View>
              <TouchableOpacity onPress={() => setSelectedLesson(null)}>
                <Icon name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              {/* Lesson Info */}
              <View style={styles.lessonInfoCard}>
                <View style={styles.infoRow}>
                  <Icon name="schedule" size={20} color="#666" />
                  <Text style={styles.infoText}>Durasi: {selectedLesson?.duration}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Icon name="signal-cellular-alt" size={20} color="#666" />
                  <Text style={styles.infoText}>Tingkat: {selectedLesson?.difficulty}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Icon name="trending-up" size={20} color="#666" />
                  <Text style={styles.infoText}>Progress: {selectedLesson?.progress}%</Text>
                </View>
              </View>

              {/* Example Content */}
              {selectedLesson?.id === 1 && (
                <View style={styles.exampleContent}>
                  <Text style={styles.exampleTitle}>Contoh Izhar Halqi</Text>
                  <View style={styles.exampleCard}>
                    <View style={styles.arabicExample}>
                      <Text style={styles.arabicText}>مِنْ أَنْفُسِهِمْ</Text>
                      <TouchableOpacity style={styles.audioButton} onPress={handleAudioPlay}>
                        <Icon name={audioPlaying ? "pause" : "play-arrow"} size={20} color="#FFFFFF" />
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.latinText}>min anfusihim</Text>
                    <Text style={styles.meaningText}>"dari diri mereka sendiri"</Text>
                    <View style={styles.explanationBox}>
                      <Text style={styles.explanationText}>
                        Nun sukun (نْ) bertemu huruf hamzah (أ), sehingga dibaca jelas tanpa dengung.
                      </Text>
                    </View>
                  </View>
                </View>
              )}

              {/* Rules List */}
              {selectedLesson?.rules && (
                <View style={styles.rulesSection}>
                  <Text style={styles.rulesTitle}>Hukum yang Dipelajari:</Text>
                  {selectedLesson.rules.map((rule, index) => (
                    <View key={index} style={styles.ruleItem}>
                      <View style={[styles.ruleNumber, { backgroundColor: selectedLesson.color }]}>
                        <Text style={styles.ruleNumberText}>{index + 1}</Text>
                      </View>
                      <Text style={styles.ruleItemText}>{rule}</Text>
                    </View>
                  ))}
                </View>
              )}
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.previewButton}>
                <Icon name="visibility" size={20} color="#0D4C55" />
                <Text style={styles.previewButtonText}>Preview</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.startLessonButton, { backgroundColor: selectedLesson?.color || "#0D4C55" }]}
              >
                <Icon name="play-circle-filled" size={20} color="#FFFFFF" />
                <Text style={styles.startLessonButtonText}>
                  {selectedLesson?.progress > 0 ? "Lanjutkan" : "Mulai Belajar"}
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
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
  },
  overallProgress: {
    backgroundColor: "#E8F5E8",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  overallProgressText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#10B981",
  },
  progressStats: {
    flexDirection: "row",
    justifyContent: "space-between",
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
  categorySection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 15,
  },
  categoryTabs: {
    flexDirection: "row",
    gap: 12,
  },
  categoryTab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    gap: 8,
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
    fontSize: 14,
    fontWeight: "600",
  },
  categoryTabTextActive: {
    color: "#FFFFFF",
  },
  lessonsSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  lessonsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  lessonsCount: {
    fontSize: 14,
    color: "#666",
  },
  lessonsList: {
    gap: 15,
  },
  lessonCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 18,
    borderLeftWidth: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lessonHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  lessonInfo: {
    flex: 1,
    marginRight: 15,
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 4,
  },
  lessonSubtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  lessonMeta: {
    flexDirection: "row",
    gap: 15,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: "#666",
  },
  lessonProgress: {
    alignItems: "center",
    position: "relative",
  },
  progressCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 3,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  progressText: {
    fontSize: 12,
    fontWeight: "bold",
  },
  completedBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 2,
  },
  rulesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 15,
  },
  ruleTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ruleText: {
    fontSize: 12,
    fontWeight: "500",
  },
  lessonFooter: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  startButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  startButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  referenceSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  referenceCards: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  referenceCard: {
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
  referenceIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  referenceTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 4,
    textAlign: "center",
  },
  referenceSubtitle: {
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
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingTop: 20,
    maxHeight: "85%",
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
  modalSubtitle: {
    fontSize: 16,
    color: "#666",
  },
  modalBody: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  lessonInfoCard: {
    backgroundColor: "#F8FFFE",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: "#666",
  },
  exampleContent: {
    marginBottom: 20,
  },
  exampleTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 12,
  },
  exampleCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  arabicExample: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  arabicText: {
    fontSize: 24,
    fontFamily: "serif",
    color: "#0D4C55",
    textAlign: "right",
  },
  audioButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#10B981",
    justifyContent: "center",
    alignItems: "center",
  },
  latinText: {
    fontSize: 16,
    color: "#666",
    fontStyle: "italic",
    marginBottom: 8,
  },
  meaningText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 12,
  },
  explanationBox: {
    backgroundColor: "#FEF3C7",
    borderRadius: 8,
    padding: 12,
  },
  explanationText: {
    fontSize: 13,
    color: "#92400E",
    lineHeight: 18,
  },
  rulesSection: {
    marginBottom: 20,
  },
  rulesTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0D4C55",
    marginBottom: 12,
  },
  ruleItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
  },
  ruleNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  ruleNumberText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  ruleItemText: {
    fontSize: 14,
    color: "#0D4C55",
    flex: 1,
  },
  modalFooter: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingBottom: 30,
    gap: 12,
  },
  previewButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#0D4C55",
    gap: 8,
  },
  previewButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0D4C55",
  },
  startLessonButton: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  startLessonButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
})

export default TajwidLearning
