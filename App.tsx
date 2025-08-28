import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { Provider } from "react-native-paper"

// Existing components
import Home from "./src/Home"
import Login from "./src/Login"
import Register from "./src/Register"

import StartScreen from "./src/StartScreen"
import Main from "./src/Main"
import Chatbot from "./src/Chatbot"

// LLRL Therapy components
import TherapySession from "./src/TherapySession"
import TherapyHistory from "./src/TherapyHistory"
import TherapyScheduler from "./src/TherapyScheduler"
// import UserProfile from "./src/UserProfile"
import EducationalModule from "./src/EducationalModule"
// import TherapySettings from "./src/TherapySettings"
import MyopiaAssessment from "./src/MyopiaAssessment"
import TherapySessionFirebase from "./src/TherapySessionFirebase"
import TherapyScheduleFirebase from "./src/TherapyScheduleFirebase"
import PrayerMovementDetection from "./src/PrayerMovementDetection"
import PrayerVoiceRecognition from "./src/PrayerVoiceRecognition"
import QRScannerScreen from "./src/QRScannerScreen"
import TajwidDisplayScreen from "./src/TajwidDisplayScreen"
import ARPrayerDetection from "./src/ARPrayerDetection"
import ARPrayerSuccess from "./src/ARPrayerSuccess"
import QRTajwidScanner from "./src/QRTajwidScanner"
import DailyPrayers from "./src/DailyPrayers"
import ChallengesBadges from "./src/ChallengesBadges"
import ProfileProgress from "./src/ProfileProgress"
import TajwidLearning from "./src/TajwidLearning"
import FamilyMode from "./src/FamilyMode"
import PrayerVoiceRecognitionSuccess from "./src/PrayerVoiceRecognitionSuccess"
import YellowQuestions from "./src/YellowQuestions"
import RedQuestions from "./src/RedQuestions"
import BlueQuestions from "./src/BlueQuestions"
import GreenQuestions from "./src/GreenQuestions"

// Define your stack and tab navigators
const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()

// Main App Component
export default function App() {
  return (
    <Provider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{
            headerShown: false,
          }}
        >
          {/* Main screen uses BottomTabs */}
          <Stack.Screen name="Main" component={Main} />

          {/* Existing screens */}
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Register" component={Register} />
          <Stack.Screen name="StartScreen" component={StartScreen} />
          {/* LLRL Therapy screens */}
          {/* <Stack.Screen name="TherapySession" component={TherapySessionFirebase} />
          <Stack.Screen name="TherapyHistory" component={TherapyHistory} />
          <Stack.Screen name="TherapyScheduler" component={TherapyScheduleFirebase} /> */}
          {/* <Stack.Screen name="UserProfile" component={UserProfile} /> */}
          {/* <Stack.Screen name="EducationalModule" component={EducationalModule} /> */}
          {/* <Stack.Screen name="TherapySettings" component={TherapySettings} /> */}
          {/* <Stack.Screen name="MyopiaAssessment" component={MyopiaAssessment} />
          <Stack.Screen name="PrayerMovementDetection" component={PrayerMovementDetection} />
          <Stack.Screen name="PrayerVoiceRecognition" component={PrayerVoiceRecognition} /> */}


          {/* <Stack.Screen name="QRScanner" component={QRScannerScreen} options={{ title: "Scan QR Code" }} />
          <Stack.Screen name="TajwidDisplay" component={TajwidDisplayScreen} options={{ title: "Panduan Tajwid" }} /> */}
           {/* <Stack.Screen name="ARPrayerDetection" component={ARPrayerDetection} />
           <Stack.Screen name="ARPrayerSuccess" component={ARPrayerSuccess} />
           <Stack.Screen name="QRTajwidScanner" component={QRTajwidScanner} />
           <Stack.Screen name="DailyPrayers" component={DailyPrayers} />
           <Stack.Screen name="ChallengesBadges" component={ChallengesBadges} />
           <Stack.Screen name="ProfileProgress" component={ProfileProgress} />
           <Stack.Screen name="TajwidLearning" component={TajwidLearning} />
           <Stack.Screen name="FamilyMode" component={FamilyMode} />
           <Stack.Screen name="PrayerVoiceRecognitionSuccess" component={PrayerVoiceRecognitionSuccess} /> */}

           {/* //hacketon */}
           <Stack.Screen name="YellowQuestions" component={YellowQuestions}/>
           <Stack.Screen name="RedQuestions" component={RedQuestions}/>
           <Stack.Screen name="BlueQuestions" component={BlueQuestions}/>
           <Stack.Screen name="GreenQuestions" component={GreenQuestions}/>
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  )
}
