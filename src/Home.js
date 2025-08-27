import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"

const { width } = Dimensions.get("window")

export default function Home({ navigation }) {
  const categories = [
    {
      title: "Dampak Industri",
      description: "Pelajari dampak industri pada lingkungan",
      icon: "factory",
      progress: 0,
    },
    {
      title: "Merawat Pohon",
      description: "Belajar cara merawat dan menjaga pohon",
      icon: "eco",
      progress: 0,
    },
    {
      title: "Matematika",
      description: "Latihan matematika dasar yang menyenangkan",
      icon: "calculate",
      progress: 0,
    },
    {
      title: "Lingkungan",
      description: "Pelajari cara menjaga lingkungan sekitar",
      icon: "park",
      progress: 0,
    },
  ]

  const renderCircularProgress = (progress) => {
    return (
      <View style={styles.circularProgress}>
        <Text style={styles.circularProgressText}>{progress}%</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Selamat Datang!</Text>
        <Text style={styles.playerText}>Pemain Ludo Literasi</Text>

        <View style={styles.progressContainer}>
          <View style={styles.arcProgress}>
            <View style={styles.arcInner}>
              <Text style={styles.progressNumber}>80/100</Text>
              <Text style={styles.progressLabel}>KRISTAL</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.actionCards}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate("Main", { screen: "QRScanner" })}
        >
          <Icon name="qr-code-scanner" size={28} color="#2E7D32" />
          {/* <Text style={styles.actionCardText}>Scan QR</Text> */}
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("Main", { screen: "Progress" })}>
          <Icon name="emoji-events" size={28} color="#2E7D32" />
          <Text style={styles.actionCardText}>Lihat Badge</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate("Main", { screen: "Leaderboard" })}
        >
          <Icon name="bar-chart" size={28} color="#2E7D32" />
          <Text style={styles.actionCardText}>Ranking</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.categoriesSection}>
        <Text style={styles.categoriesTitle}>Kategori Pembelajaran</Text>

        {categories.map((category, index) => (
          <View key={index} style={styles.categoryCard}>
            <View style={styles.categoryIcon}>
              <Icon name={category.icon} size={26} color="#2ECC71" />
            </View>
            <View style={styles.categoryContent}>
              <Text style={styles.categoryTitle}>{category.title}</Text>
              <Text style={styles.categoryDescription}>{category.description}</Text>
            </View>
            <View style={styles.categoryProgressContainer}>{renderCircularProgress(category.progress)}</View>
          </View>
        ))}
      </View>

      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
          <Icon name="home" size={24} color="#2ECC71" />
          <Text style={[styles.navText, styles.activeNavText]}>Beranda</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate("Main", { screen: "QRScanner" })}>
          <Icon name="qr-code-scanner" size={24} color="#9E9E9E" />
          <Text style={styles.navText}>Scan QR</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate("Main", { screen: "Progress" })}>
          <Icon name="emoji-events" size={24} color="#9E9E9E" />
          <Text style={styles.navText}>Progress</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate("Main", { screen: "Leaderboard" })}>
          <Icon name="bar-chart" size={24} color="#9E9E9E" />
          <Text style={styles.navText}>Ranking</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate("Main", { screen: "Assessment" })}>
          <Icon name="description" size={24} color="#9E9E9E" />
          <Text style={styles.navText}>Laporan</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "#2ECC71",
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: "center",
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  welcomeText: {
    color: "white",
    fontSize: 20,
    fontWeight: "400",
    marginBottom: 5,
  },
  playerText: {
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
  },
  progressContainer: {
    alignItems: "center",
  },
  arcProgress: {
    width: 160,
    height: 80,
    position: "relative",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  arcInner: {
    alignItems: "center",
    marginTop: 10,
  },
  progressNumber: {
    color: "white",
    fontSize: 36,
    fontWeight: "bold",
  },
  progressLabel: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    marginTop: 2,
    letterSpacing: 1.5,
  },
  actionCards: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 25,
    gap: 15,
  },
  actionCard: {
    flex: 1,
    backgroundColor: "#C8E6C9",
    borderRadius: 20,
    padding: 22,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  actionCardText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2E7D32",
    marginTop: 10,
    textAlign: "center",
  },
  categoriesSection: {
    backgroundColor: "#F1F8E9",
    margin: 20,
    marginTop: 0,
    marginBottom: 100,
    borderRadius: 25,
    padding: 25,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  categoriesTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1B5E20",
    marginBottom: 20,
  },
  categoryCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
    paddingHorizontal: 8,
    marginBottom: 8,
    backgroundColor: "rgba(255,255,255,0.7)",
    borderRadius: 15,
  },
  categoryIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(46, 204, 113, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 18,
  },
  categoryContent: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1B5E20",
    marginBottom: 6,
  },
  categoryDescription: {
    fontSize: 14,
    color: "#424242",
    lineHeight: 20,
  },
  categoryProgressContainer: {
    alignItems: "center",
  },
  circularProgress: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "rgba(46, 204, 113, 0.1)",
    borderWidth: 3,
    borderColor: "#C8E6C9",
    justifyContent: "center",
    alignItems: "center",
  },
  circularProgressText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#2ECC71",
  },
  bottomNavigation: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "white",
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },
  activeNavItem: {
    backgroundColor: "rgba(46, 204, 113, 0.1)",
    borderRadius: 12,
  },
  navText: {
    fontSize: 12,
    color: "#9E9E9E",
    marginTop: 4,
    fontWeight: "500",
  },
  activeNavText: {
    color: "#2ECC71",
    fontWeight: "600",
  },
})
