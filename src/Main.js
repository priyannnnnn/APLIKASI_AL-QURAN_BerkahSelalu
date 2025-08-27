import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import Icon from "react-native-vector-icons/MaterialIcons"

import Dashboard from "./Dashboard"
import QRScanner from "./QRScanner"
import Progress from "./Progress"
import Leaderboard from "./Leaderboard"
import Assessment from "./Assessment"

const Tab = createBottomTabNavigator()

export default function Main() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName

          if (route.name === "Dashboard") {
            iconName = "home"
          } else if (route.name === "QRScanner") {
            iconName = "qr-code-scanner"
          } else if (route.name === "Progress") {
            iconName = "emoji-events"
          } else if (route.name === "Leaderboard") {
            iconName = "leaderboard"
          } else if (route.name === "Assessment") {
            iconName = "analytics"
          }

          return <Icon name={iconName} size={size} color={color} />
        },
        tabBarActiveTintColor: "#4CAF50",
        tabBarInactiveTintColor: "gray",
        headerShown: false,
      })}
    >
      <Tab.Screen name="Dashboard" component={Dashboard} options={{ tabBarLabel: "Beranda" }} />
      <Tab.Screen name="QRScanner" component={QRScanner} options={{ tabBarLabel: "Scan QR" }} />
      <Tab.Screen name="Progress" component={Progress} options={{ tabBarLabel: "Progress" }} />
      <Tab.Screen name="Leaderboard" component={Leaderboard} options={{ tabBarLabel: "Ranking" }} />
      <Tab.Screen name="Assessment" component={Assessment} options={{ tabBarLabel: "Laporan" }} />
    </Tab.Navigator>
  )
}
