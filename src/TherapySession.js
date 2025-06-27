import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function TherapySession({ navigation }) {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes in seconds
  const [canStart, setCanStart] = useState(true);

  useEffect(() => {
    checkIfCanStart();
  }, []);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      endTherapy();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const checkIfCanStart = async () => {
    try {
      const today = new Date().toDateString();
      const sessions = await AsyncStorage.getItem(`therapy_sessions_${today}`);
      const sessionCount = sessions ? JSON.parse(sessions).length : 0;
      
      if (sessionCount >= 2) {
        setCanStart(false);
        Alert.alert(
          'Daily Limit Reached',
          'You have completed your 2 therapy sessions for today.',
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
        return;
      }

      const lastSession = await AsyncStorage.getItem('last_therapy_session');
      if (lastSession) {
        const lastTime = new Date(lastSession);
        const now = new Date();
        const timeDiff = now - lastTime;
        const hoursDiff = timeDiff / (1000 * 60 * 60);
        
        if (hoursDiff < 4) {
          setCanStart(false);
          Alert.alert(
            'Wait Required',
            `Please wait ${Math.ceil(4 - hoursDiff)} more hours before your next session.`,
            [{ text: 'OK', onPress: () => navigation.goBack() }]
          );
        }
      }
    } catch (error) {
      console.error('Error checking session availability:', error);
    }
  };

  const startTherapy = async () => {
    if (!canStart) return;
    
    setIsActive(true);
    // Here you would integrate with BLE to turn on the LED glasses
    console.log('Starting LLRL therapy - LED ON');
  };

  const endTherapy = async () => {
    setIsActive(false);
    // Here you would integrate with BLE to turn off the LED glasses
    console.log('Ending LLRL therapy - LED OFF');
    
    // Save therapy session
    try {
      const now = new Date();
      const today = now.toDateString();
      
      // Save to today's sessions
      const existingSessions = await AsyncStorage.getItem(`therapy_sessions_${today}`);
      const sessions = existingSessions ? JSON.parse(existingSessions) : [];
      sessions.push({
        timestamp: now.toISOString(),
        duration: 180,
        completed: timeLeft === 0,
      });
      await AsyncStorage.setItem(`therapy_sessions_${today}`, JSON.stringify(sessions));
      
      // Save last session time
      await AsyncStorage.setItem('last_therapy_session', now.toISOString());
      
      Alert.alert(
        'Therapy Complete',
        'Your 3-minute LLRL therapy session has been completed successfully!',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      console.error('Error saving therapy session:', error);
    }
  };

  const stopTherapy = () => {
    Alert.alert(
      'Stop Therapy?',
      'Are you sure you want to stop the therapy session early?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Stop', onPress: endTherapy },
      ]
    );
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Icon name="arrow-back" size={24} color="#DC2626" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Image 
          source={{ uri: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2025-06-20_at_02.46.34-removebg-preview-2BbhNKrg1lXqiz2qEuLMtvHeIwmLAV.png' }}
          style={[
            styles.glassesImage,
            isActive && styles.glassesImageActive
          ]}
          resizeMode="contain"
        />

        <Text style={styles.title}>LLRL Therapy Session</Text>
        
        <View style={styles.timerContainer}>
          <Text style={styles.timer}>{formatTime(timeLeft)}</Text>
          <Text style={styles.timerLabel}>
            {isActive ? 'Therapy in Progress' : 'Ready to Start'}
          </Text>
        </View>

        {isActive && (
          <View style={styles.activeIndicator}>
            <View style={styles.pulsingDot} />
            <Text style={styles.activeText}>Red Light Therapy Active</Text>
          </View>
        )}

        <View style={styles.instructions}>
          <Text style={styles.instructionTitle}>Instructions:</Text>
          <Text style={styles.instructionText}>
            • Wear the therapy glasses comfortably
          </Text>
          <Text style={styles.instructionText}>
            • Keep your eyes open during the session
          </Text>
          <Text style={styles.instructionText}>
            • Relax and avoid looking at bright lights
          </Text>
          <Text style={styles.instructionText}>
            • The session will automatically end after 3 minutes
          </Text>
        </View>

        {!isActive ? (
          <TouchableOpacity
            style={[styles.controlButton, !canStart && styles.controlButtonDisabled]}
            onPress={startTherapy}
            disabled={!canStart}
          >
            <Icon name="play-arrow" size={30} color="#FFFFFF" />
            <Text style={styles.controlButtonText}>Start Therapy</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.controlButton, styles.stopButton]}
            onPress={stopTherapy}
          >
            <Icon name="stop" size={30} color="#FFFFFF" />
            <Text style={styles.controlButtonText}>Stop Therapy</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEF2F2',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 1,
    backgroundColor: '#FFFFFF',
    padding: 10,
    borderRadius: 25,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  glassesImage: {
    width: 150,
    height: 100,
    marginBottom: 20,
  },
  glassesImageActive: {
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#DC2626',
    marginBottom: 30,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  timer: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#DC2626',
    fontFamily: 'monospace',
  },
  timerLabel: {
    fontSize: 16,
    color: '#B91C1C',
    marginTop: 10,
  },
  activeIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  pulsingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#DC2626',
    marginRight: 10,
  },
  activeText: {
    fontSize: 16,
    color: '#DC2626',
    fontWeight: 'bold',
  },
  instructions: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
    width: '100%',
  },
  instructionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#DC2626',
    marginBottom: 10,
  },
  instructionText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 5,
  },
  controlButton: {
    backgroundColor: '#DC2626',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  controlButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  stopButton: {
    backgroundColor: '#B91C1C',
  },
  controlButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});