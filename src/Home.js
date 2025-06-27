import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function Home({ navigation }) {
  const [todaysSessions, setTodaysSessions] = useState(0);
  const [nextTherapyTime, setNextTherapyTime] = useState(null);
  const [canStartTherapy, setCanStartTherapy] = useState(true);

  useEffect(() => {
    checkTodaysSessions();
    checkNextTherapyTime();
  }, []);

  const checkTodaysSessions = async () => {
    try {
      const today = new Date().toDateString();
      const sessions = await AsyncStorage.getItem(`therapy_sessions_${today}`);
      const sessionCount = sessions ? JSON.parse(sessions).length : 0;
      setTodaysSessions(sessionCount);
      setCanStartTherapy(sessionCount < 2);
    } catch (error) {
      console.error('Error checking sessions:', error);
    }
  };

  const checkNextTherapyTime = async () => {
    try {
      const lastSession = await AsyncStorage.getItem('last_therapy_session');
      if (lastSession) {
        const lastTime = new Date(lastSession);
        const nextTime = new Date(lastTime.getTime() + 4 * 60 * 60 * 1000); // 4 hours later
        const now = new Date();
        
        if (now < nextTime) {
          setNextTherapyTime(nextTime);
          setCanStartTherapy(false);
        }
      }
    } catch (error) {
      console.error('Error checking next therapy time:', error);
    }
  };

  const startTherapy = () => {
    if (!canStartTherapy) {
      Alert.alert(
        'Therapy Restricted',
        'You must wait 4 hours between therapy sessions or you have reached the daily limit of 2 sessions.',
        [{ text: 'OK' }]
      );
      return;
    }
    navigation.navigate('TherapySession');
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={{ uri: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2025-06-20_at_02.46.34-removebg-preview-2BbhNKrg1lXqiz2qEuLMtvHeIwmLAV.png' }}
          style={styles.glassesImage}
          resizeMode="contain"
        />
        <Text style={styles.title}>LLRL Therapy Glasses</Text>
        <Text style={styles.subtitle}>Low Level Red Light Therapy</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Icon name="today" size={30} color="#DC2626" />
          <Text style={styles.statNumber}>{todaysSessions}/2</Text>
          <Text style={styles.statLabel}>Today's Sessions</Text>
        </View>
        
        <View style={styles.statCard}>
          <Icon name="schedule" size={30} color="#DC2626" />
          <Text style={styles.statNumber}>
            {nextTherapyTime ? formatTime(nextTherapyTime) : 'Available'}
          </Text>
          <Text style={styles.statLabel}>Next Available</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.therapyButton,
          !canStartTherapy && styles.therapyButtonDisabled
        ]}
        onPress={startTherapy}
        disabled={!canStartTherapy}
      >
        <Icon 
          name="play-circle-filled" 
          size={40} 
          color={canStartTherapy ? "#FFFFFF" : "#9CA3AF"} 
        />
        <Text style={[
          styles.therapyButtonText,
          !canStartTherapy && styles.therapyButtonTextDisabled
        ]}>
          {canStartTherapy ? 'Start Therapy Session' : 'Therapy Unavailable'}
        </Text>
      </TouchableOpacity>

      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('TherapyScheduler')}
        >
          <Icon name="schedule" size={24} color="#DC2626" />
          <Text style={styles.actionText}>Schedule</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('EducationalModule')}
        >
          <Icon name="school" size={24} color="#DC2626" />
          <Text style={styles.actionText}>Learn</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('TherapySettings')}
        >
          <Icon name="settings" size={24} color="#DC2626" />
          <Text style={styles.actionText}>Settings</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEF2F2',
  },
  header: {
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 30,
    backgroundColor: '#FFFFFF',
    marginBottom: 20,
  },
  glassesImage: {
    width: 100,
    height: 70,
    marginBottom: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#DC2626',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#B91C1C',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 10,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#DC2626',
    marginTop: 10,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 5,
  },
  therapyButton: {
    backgroundColor: '#DC2626',
    marginHorizontal: 20,
    paddingVertical: 20,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  therapyButtonDisabled: {
    backgroundColor: '#F3F4F6',
  },
  therapyButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  therapyButtonTextDisabled: {
    color: '#9CA3AF',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  actionButton: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionText: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 8,
  },
});