import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Switch,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialIcons';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function TherapyScheduler({ navigation }) {
  const [scheduleEnabled, setScheduleEnabled] = useState(false);
  const [morningTime, setMorningTime] = useState(new Date());
  const [eveningTime, setEveningTime] = useState(new Date());
  const [showMorningPicker, setShowMorningPicker] = useState(false);
  const [showEveningPicker, setShowEveningPicker] = useState(false);
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [autoSchedule, setAutoSchedule] = useState(false);

  useEffect(() => {
    loadScheduleSettings();
  }, []);

  const loadScheduleSettings = async () => {
    try {
      const settings = await AsyncStorage.getItem('therapy_schedule_settings');
      if (settings) {
        const parsed = JSON.parse(settings);
        setScheduleEnabled(parsed.scheduleEnabled || false);
        setMorningTime(new Date(parsed.morningTime) || new Date());
        setEveningTime(new Date(parsed.eveningTime) || new Date());
        setReminderEnabled(parsed.reminderEnabled !== false);
        setAutoSchedule(parsed.autoSchedule || false);
      }
    } catch (error) {
      console.error('Error loading schedule settings:', error);
    }
  };

  const saveScheduleSettings = async () => {
    try {
      const settings = {
        scheduleEnabled,
        morningTime: morningTime.toISOString(),
        eveningTime: eveningTime.toISOString(),
        reminderEnabled,
        autoSchedule,
      };
      await AsyncStorage.setItem('therapy_schedule_settings', JSON.stringify(settings));
      Alert.alert('Success', 'Schedule settings saved successfully!');
    } catch (error) {
      console.error('Error saving schedule settings:', error);
      Alert.alert('Error', 'Failed to save schedule settings');
    }
  };

  const validateSchedule = () => {
    const timeDiff = Math.abs(eveningTime - morningTime) / (1000 * 60 * 60);
    if (timeDiff < 4) {
      Alert.alert(
        'Invalid Schedule',
        'There must be at least 4 hours between therapy sessions.',
        [{ text: 'OK' }]
      );
      return false;
    }
    return true;
  };

  const handleSaveSchedule = () => {
    if (scheduleEnabled && !validateSchedule()) {
      return;
    }
    saveScheduleSettings();
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getNextScheduledTime = () => {
    if (!scheduleEnabled) return null;
    
    const now = new Date();
    const todayMorning = new Date(now);
    todayMorning.setHours(morningTime.getHours(), morningTime.getMinutes(), 0, 0);
    
    const todayEvening = new Date(now);
    todayEvening.setHours(eveningTime.getHours(), eveningTime.getMinutes(), 0, 0);
    
    if (now < todayMorning) {
      return todayMorning;
    } else if (now < todayEvening) {
      return todayEvening;
    } else {
      const tomorrowMorning = new Date(todayMorning);
      tomorrowMorning.setDate(tomorrowMorning.getDate() + 1);
      return tomorrowMorning;
    }
  };

  const nextScheduled = getNextScheduledTime();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color="#DC2626" />
        </TouchableOpacity>
        <Text style={styles.title}>Therapy Scheduler</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        {/* Schedule Status */}
        <View style={styles.statusCard}>
          <Icon name="schedule" size={30} color="#DC2626" />
          <View style={styles.statusInfo}>
            <Text style={styles.statusTitle}>
              {scheduleEnabled ? 'Schedule Active' : 'Schedule Disabled'}
            </Text>
            {nextScheduled && (
              <Text style={styles.statusSubtitle}>
                Next: {formatTime(nextScheduled)} - {nextScheduled.toDateString()}
              </Text>
            )}
          </View>
        </View>

        {/* Enable Schedule */}
        <View style={styles.settingCard}>
          <View style={styles.settingHeader}>
            <Icon name="event" size={24} color="#DC2626" />
            <Text style={styles.settingTitle}>Enable Automatic Schedule</Text>
          </View>
          <Switch
            value={scheduleEnabled}
            onValueChange={setScheduleEnabled}
            trackColor={{ false: '#D1D5DB', true: '#FCA5A5' }}
            thumbColor={scheduleEnabled ? '#DC2626' : '#9CA3AF'}
          />
        </View>

        {scheduleEnabled && (
          <>
            {/* Morning Schedule */}
            <View style={styles.settingCard}>
              <View style={styles.settingHeader}>
                <Icon name="wb-sunny" size={24} color="#F59E0B" />
                <Text style={styles.settingTitle}>Morning Session</Text>
              </View>
              <TouchableOpacity
                style={styles.timeButton}
                onPress={() => setShowMorningPicker(true)}
              >
                <Text style={styles.timeText}>{formatTime(morningTime)}</Text>
                <Icon name="access-time" size={20} color="#DC2626" />
              </TouchableOpacity>
            </View>

            {/* Evening Schedule */}
            <View style={styles.settingCard}>
              <View style={styles.settingHeader}>
                <Icon name="brightness-3" size={24} color="#6366F1" />
                <Text style={styles.settingTitle}>Evening Session</Text>
              </View>
              <TouchableOpacity
                style={styles.timeButton}
                onPress={() => setShowEveningPicker(true)}
              >
                <Text style={styles.timeText}>{formatTime(eveningTime)}</Text>
                <Icon name="access-time" size={20} color="#DC2626" />
              </TouchableOpacity>
            </View>

            {/* Reminder Settings */}
            <View style={styles.settingCard}>
              <View style={styles.settingHeader}>
                <Icon name="notifications" size={24} color="#DC2626" />
                <Text style={styles.settingTitle}>Therapy Reminders</Text>
              </View>
              <Switch
                value={reminderEnabled}
                onValueChange={setReminderEnabled}
                trackColor={{ false: '#D1D5DB', true: '#FCA5A5' }}
                thumbColor={reminderEnabled ? '#DC2626' : '#9CA3AF'}
              />
            </View>

            {/* Auto Schedule */}
            <View style={styles.settingCard}>
              <View style={styles.settingHeader}>
                <Icon name="auto-awesome" size={24} color="#DC2626" />
                <View style={styles.settingTextContainer}>
                  <Text style={styles.settingTitle}>Smart Scheduling</Text>
                  <Text style={styles.settingDescription}>
                    Automatically adjust schedule based on your therapy history
                  </Text>
                </View>
              </View>
              <Switch
                value={autoSchedule}
                onValueChange={setAutoSchedule}
                trackColor={{ false: '#D1D5DB', true: '#FCA5A5' }}
                thumbColor={autoSchedule ? '#DC2626' : '#9CA3AF'}
              />
            </View>
          </>
        )}

        {/* Schedule Guidelines */}
        <View style={styles.guidelinesCard}>
          <Text style={styles.guidelinesTitle}>Scheduling Guidelines</Text>
          <View style={styles.guideline}>
            <Icon name="info" size={16} color="#DC2626" />
            <Text style={styles.guidelineText}>
              Maintain at least 4 hours between therapy sessions
            </Text>
          </View>
          <View style={styles.guideline}>
            <Icon name="info" size={16} color="#DC2626" />
            <Text style={styles.guidelineText}>
              Maximum 2 therapy sessions per day
            </Text>
          </View>
          <View style={styles.guideline}>
            <Icon name="info" size={16} color="#DC2626" />
            <Text style={styles.guidelineText}>
              Consistent daily schedule improves therapy effectiveness
            </Text>
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSaveSchedule}>
          <Icon name="save" size={24} color="#FFFFFF" />
          <Text style={styles.saveButtonText}>Save Schedule</Text>
        </TouchableOpacity>
      </View>

      {/* Time Pickers */}
      {showMorningPicker && (
        <DateTimePicker
          value={morningTime}
          mode="time"
          is24Hour={false}
          display="default"
          onChange={(event, selectedTime) => {
            setShowMorningPicker(false);
            if (selectedTime) {
              setMorningTime(selectedTime);
            }
          }}
        />
      )}

      {showEveningPicker && (
        <DateTimePicker
          value={eveningTime}
          mode="time"
          is24Hour={false}
          display="default"
          onChange={(event, selectedTime) => {
            setShowEveningPicker(false);
            if (selectedTime) {
              setEveningTime(selectedTime);
            }
          }}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEF2F2',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#DC2626',
  },
  placeholder: {
    width: 40,
  },
  content: {
    padding: 20,
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusInfo: {
    marginLeft: 15,
    flex: 1,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#DC2626',
  },
  statusSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  settingCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginLeft: 12,
  },
  settingTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  settingDescription: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  timeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  timeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#DC2626',
    marginRight: 8,
  },
  guidelinesCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  guidelinesTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#DC2626',
    marginBottom: 15,
  },
  guideline: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  guidelineText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 10,
    flex: 1,
  },
  saveButton: {
    backgroundColor: '#DC2626',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 25,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});