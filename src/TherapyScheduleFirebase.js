"use client"

import { useEffect, useState } from "react"
import { StyleSheet, Text, TextInput, View, TouchableOpacity, ScrollView, Alert, Switch } from "react-native"
import auth from "@react-native-firebase/auth"
import database from "@react-native-firebase/database"
import Icon from "react-native-vector-icons/MaterialIcons"

export default function TherapyScheduleFirebase({ navigation }) {
  const [data, setData] = useState({
    schedule_enabled: false,
    morning_time: "08:00",
    evening_time: "20:00",
    reminder_enabled: true,
    reminder_interval_minutes: 30,
    auto_schedule: false,
  })

  useEffect(() => {
    loadScheduleData()
  }, [])

  const loadScheduleData = async () => {
    const currentUser = auth().currentUser
    if (!currentUser) return

    try {
      const snapshot = await database().ref(`/users/${currentUser.uid}/therapy_schedule`).once("value")

      if (snapshot.exists()) {
        const scheduleData = snapshot.val()
        setData({
          schedule_enabled: scheduleData.schedule_enabled || false,
          morning_time: scheduleData.morning_time || "08:00",
          evening_time: scheduleData.evening_time || "20:00",
          reminder_enabled: scheduleData.reminder_enabled !== false,
          reminder_interval_minutes: scheduleData.reminder_interval_minutes || 30,
          auto_schedule: scheduleData.auto_schedule || false,
        })
      }
    } catch (error) {
      console.error("Error loading schedule:", error)
    }
  }

  const handleSaveData = async () => {
    const currentUser = auth().currentUser

    if (!currentUser) {
      Alert.alert("Error", "You must be logged in to save schedule.")
      return
    }

    // Validate schedule times
    if (data.schedule_enabled) {
      const morningHour = Number.parseInt(data.morning_time.split(":")[0])
      const eveningHour = Number.parseInt(data.evening_time.split(":")[0])

      if (Math.abs(eveningHour - morningHour) < 4) {
        Alert.alert("Invalid Schedule", "There must be at least 4 hours between morning and evening sessions.")
        return
      }
    }

    try {
      const scheduleData = {
        user_id: currentUser.uid,
        schedule_enabled: data.schedule_enabled,
        morning_time: data.morning_time,
        evening_time: data.evening_time,
        reminder_enabled: data.reminder_enabled,
        reminder_interval_minutes: Number.parseInt(data.reminder_interval_minutes),
        auto_schedule: data.auto_schedule,
        updated_at: new Date().toISOString(),
        created_at: new Date().toISOString(),
      }

      // Save to Firebase Realtime Database
      await database().ref(`/users/${currentUser.uid}/therapy_schedule`).set(scheduleData)

      Alert.alert("Success", "Therapy schedule saved successfully!")
    } catch (error) {
      console.error("Error saving schedule:", error)
      Alert.alert("Error", error.message)
    }
  }

  const handleInputChange = (key, value) => {
    setData({ ...data, [key]: value })
  }

  const getNextScheduledTime = () => {
    if (!data.schedule_enabled) return "Schedule disabled"

    const now = new Date()
    const todayMorning = new Date()
    const [morningHour, morningMin] = data.morning_time.split(":")
    todayMorning.setHours(Number.parseInt(morningHour), Number.parseInt(morningMin), 0, 0)

    const todayEvening = new Date()
    const [eveningHour, eveningMin] = data.evening_time.split(":")
    todayEvening.setHours(Number.parseInt(eveningHour), Number.parseInt(eveningMin), 0, 0)

    if (now < todayMorning) {
      return `Today at ${data.morning_time}`
    } else if (now < todayEvening) {
      return `Today at ${data.evening_time}`
    } else {
      return `Tomorrow at ${data.morning_time}`
    }
  }

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={24} color="#DC2626" />
          </TouchableOpacity>
          <Text style={styles.title}>Therapy Schedule</Text>
        </View>

        {/* Schedule Status */}
        <View style={styles.statusCard}>
          <Icon name="schedule" size={30} color="#DC2626" />
          <View style={styles.statusInfo}>
            <Text style={styles.statusTitle}>{data.schedule_enabled ? "Schedule Active" : "Schedule Disabled"}</Text>
            <Text style={styles.statusSubtitle}>Next: {getNextScheduledTime()}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Schedule Settings</Text>

        {/* Enable Schedule */}
        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>Enable Automatic Schedule</Text>
          <Switch
            value={data.schedule_enabled}
            onValueChange={(value) => handleInputChange("schedule_enabled", value)}
            trackColor={{ false: "#D1D5DB", true: "#FCA5A5" }}
            thumbColor={data.schedule_enabled ? "#DC2626" : "#9CA3AF"}
          />
        </View>

        {data.schedule_enabled && (
          <>
            <Text style={styles.inputLabel}>Morning Session Time</Text>
            <TextInput
              style={styles.input}
              placeholder="08:00"
              value={data.morning_time}
              onChangeText={(val) => handleInputChange("morning_time", val)}
            />

            <Text style={styles.inputLabel}>Evening Session Time</Text>
            <TextInput
              style={styles.input}
              placeholder="20:00"
              value={data.evening_time}
              onChangeText={(val) => handleInputChange("evening_time", val)}
            />

            <View style={styles.switchContainer}>
              <Text style={styles.switchLabel}>Enable Reminders</Text>
              <Switch
                value={data.reminder_enabled}
                onValueChange={(value) => handleInputChange("reminder_enabled", value)}
                trackColor={{ false: "#D1D5DB", true: "#FCA5A5" }}
                thumbColor={data.reminder_enabled ? "#DC2626" : "#9CA3AF"}
              />
            </View>

            {data.reminder_enabled && (
              <>
                <Text style={styles.inputLabel}>Reminder Time (minutes before)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="30"
                  value={data.reminder_interval_minutes.toString()}
                  onChangeText={(val) => handleInputChange("reminder_interval_minutes", val)}
                  keyboardType="numeric"
                />
              </>
            )}

            <View style={styles.switchContainer}>
              <Text style={styles.switchLabel}>Smart Auto-Schedule</Text>
              <Switch
                value={data.auto_schedule}
                onValueChange={(value) => handleInputChange("auto_schedule", value)}
                trackColor={{ false: "#D1D5DB", true: "#FCA5A5" }}
                thumbColor={data.auto_schedule ? "#DC2626" : "#9CA3AF"}
              />
            </View>
          </>
        )}

        <Text style={styles.sectionTitle}>Schedule Guidelines</Text>
        <View style={styles.guidelinesCard}>
          <View style={styles.guideline}>
            <Icon name="info" size={16} color="#DC2626" />
            <Text style={styles.guidelineText}>Maintain at least 4 hours between therapy sessions</Text>
          </View>
          <View style={styles.guideline}>
            <Icon name="info" size={16} color="#DC2626" />
            <Text style={styles.guidelineText}>Maximum 2 therapy sessions per day</Text>
          </View>
          <View style={styles.guideline}>
            <Icon name="info" size={16} color="#DC2626" />
            <Text style={styles.guidelineText}>Consistent daily schedule improves therapy effectiveness</Text>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.button} onPress={handleSaveData}>
        <Text style={styles.buttonText}>Save Schedule</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FEF2F2",
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  backButton: {
    marginRight: 15,
    padding: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#DC2626",
  },
  statusCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#FCA5A5",
  },
  statusInfo: {
    marginLeft: 15,
    flex: 1,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#DC2626",
  },
  statusSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    color: "#DC2626",
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: "#FFF",
    padding: 10,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
    borderColor: "#DDD",
    borderWidth: 1,
  },
  switchContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  switchLabel: {
    fontSize: 16,
    color: "#374151",
    flex: 1,
  },
  guidelinesCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  guideline: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  guidelineText: {
    fontSize: 14,
    color: "#6B7280",
    marginLeft: 10,
    flex: 1,
  },
  button: {
    backgroundColor: "#DC2626",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFF",
  },
})
