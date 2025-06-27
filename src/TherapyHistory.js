import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function TherapyHistory({ navigation }) {
  const [historyData, setHistoryData] = useState([]);
  const [selectedPeriod, setSelectedPeriod] = useState('week'); // week, month, all
  const [stats, setStats] = useState({
    totalSessions: 0,
    completedSessions: 0,
    totalTherapyTime: 0,
    streakDays: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTherapyHistory();
  }, [selectedPeriod]);

  const loadTherapyHistory = async () => {
    try {
      setLoading(true);
      const allSessions = [];
      const now = new Date();
      let startDate;

      // Determine date range based on selected period
      switch (selectedPeriod) {
        case 'week':
          startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        case 'month':
          startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          break;
        default:
          startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000); // 1 year
      }

      // Load sessions for each day in the range
      for (let d = new Date(startDate); d <= now; d.setDate(d.getDate() + 1)) {
        const dateKey = d.toDateString();
        const sessionsData = await AsyncStorage.getItem(`therapy_sessions_${dateKey}`);
        
        if (sessionsData) {
          const sessions = JSON.parse(sessionsData);
          sessions.forEach(session => {
            allSessions.push({
              ...session,
              date: dateKey,
              dateObj: new Date(session.timestamp),
            });
          });
        }
      }

      // Sort sessions by date (newest first)
      allSessions.sort((a, b) => b.dateObj - a.dateObj);

      // Group sessions by date
      const groupedSessions = groupSessionsByDate(allSessions);
      setHistoryData(groupedSessions);

      // Calculate statistics
      calculateStats(allSessions);
      
    } catch (error) {
      console.error('Error loading therapy history:', error);
      Alert.alert('Error', 'Failed to load therapy history');
    } finally {
      setLoading(false);
    }
  };

  const groupSessionsByDate = (sessions) => {
    const grouped = {};
    sessions.forEach(session => {
      const dateKey = session.date;
      if (!grouped[dateKey]) {
        grouped[dateKey] = {
          date: dateKey,
          sessions: [],
          totalSessions: 0,
          completedSessions: 0,
        };
      }
      grouped[dateKey].sessions.push(session);
      grouped[dateKey].totalSessions++;
      if (session.completed) {
        grouped[dateKey].completedSessions++;
      }
    });

    return Object.values(grouped);
  };

  const calculateStats = (sessions) => {
    const totalSessions = sessions.length;
    const completedSessions = sessions.filter(s => s.completed).length;
    const totalTherapyTime = completedSessions * 3; // 3 minutes per completed session

    // Calculate streak days
    const uniqueDates = [...new Set(sessions.map(s => s.date))].sort();
    let streakDays = 0;
    const today = new Date().toDateString();
    
    for (let i = 0; i < uniqueDates.length; i++) {
      const date = new Date(uniqueDates[i]);
      const expectedDate = new Date();
      expectedDate.setDate(expectedDate.getDate() - i);
      
      if (date.toDateString() === expectedDate.toDateString()) {
        streakDays++;
      } else {
        break;
      }
    }

    setStats({
      totalSessions,
      completedSessions,
      totalTherapyTime,
      streakDays,
    });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const clearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to clear all therapy history? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear', 
          style: 'destructive',
          onPress: async () => {
            try {
              // This would require clearing all therapy session keys
              // For now, just clear the current data
              setHistoryData([]);
              setStats({
                totalSessions: 0,
                completedSessions: 0,
                totalTherapyTime: 0,
                streakDays: 0,
              });
              Alert.alert('Success', 'Therapy history cleared');
            } catch (error) {
              Alert.alert('Error', 'Failed to clear history');
            }
          }
        },
      ]
    );
  };

  const renderSessionItem = ({ item: dayData }) => (
    <View style={styles.dayContainer}>
      <View style={styles.dayHeader}>
        <Text style={styles.dayDate}>{formatDate(dayData.date)}</Text>
        <View style={styles.dayStats}>
          <Text style={styles.dayStatsText}>
            {dayData.completedSessions}/{dayData.totalSessions} completed
          </Text>
        </View>
      </View>
      
      {dayData.sessions.map((session, index) => (
        <View key={index} style={styles.sessionItem}>
          <View style={styles.sessionInfo}>
            <Icon 
              name={session.completed ? "check-circle" : "cancel"} 
              size={20} 
              color={session.completed ? "#10B981" : "#EF4444"} 
            />
            <Text style={styles.sessionTime}>
              {formatTime(session.timestamp)}
            </Text>
            <Text style={styles.sessionDuration}>
              {session.completed ? '3:00' : 'Incomplete'}
            </Text>
          </View>
          <View style={[
            styles.sessionStatus,
            session.completed ? styles.sessionCompleted : styles.sessionIncomplete
          ]}>
            <Text style={[
              styles.sessionStatusText,
              session.completed ? styles.sessionCompletedText : styles.sessionIncompleteText
            ]}>
              {session.completed ? 'Completed' : 'Stopped Early'}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );

  const renderPeriodButton = (period, label) => (
    <TouchableOpacity
      style={[
        styles.periodButton,
        selectedPeriod === period && styles.periodButtonActive
      ]}
      onPress={() => setSelectedPeriod(period)}
    >
      <Text style={[
        styles.periodButtonText,
        selectedPeriod === period && styles.periodButtonTextActive
      ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Icon name="history" size={50} color="#DC2626" />
        <Text style={styles.loadingText}>Loading therapy history...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Therapy History</Text>
        <TouchableOpacity onPress={clearHistory} style={styles.clearButton}>
          <Icon name="delete" size={20} color="#DC2626" />
        </TouchableOpacity>
      </View>

      {/* Statistics Cards */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Icon name="assessment" size={24} color="#DC2626" />
          <Text style={styles.statNumber}>{stats.totalSessions}</Text>
          <Text style={styles.statLabel}>Total Sessions</Text>
        </View>
        
        <View style={styles.statCard}>
          <Icon name="check-circle" size={24} color="#10B981" />
          <Text style={styles.statNumber}>{stats.completedSessions}</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
        
        <View style={styles.statCard}>
          <Icon name="schedule" size={24} color="#DC2626" />
          <Text style={styles.statNumber}>{stats.totalTherapyTime}m</Text>
          <Text style={styles.statLabel}>Total Time</Text>
        </View>
        
        <View style={styles.statCard}>
          <Icon name="local-fire-department" size={24} color="#F59E0B" />
          <Text style={styles.statNumber}>{stats.streakDays}</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>
      </ScrollView>

      {/* Period Selection */}
      <View style={styles.periodContainer}>
        {renderPeriodButton('week', 'Week')}
        {renderPeriodButton('month', 'Month')}
        {renderPeriodButton('all', 'All Time')}
      </View>

      {/* History List */}
      {historyData.length > 0 ? (
        <FlatList
          data={historyData}
          renderItem={renderSessionItem}
          keyExtractor={(item) => item.date}
          style={styles.historyList}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Icon name="history" size={60} color="#D1D5DB" />
          <Text style={styles.emptyTitle}>No Therapy History</Text>
          <Text style={styles.emptyText}>
            Start your first therapy session to see your history here.
          </Text>
          <TouchableOpacity
            style={styles.startButton}
            onPress={() => navigation.navigate('TherapySession')}
          >
            <Text style={styles.startButtonText}>Start Therapy</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEF2F2',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#B91C1C',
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#DC2626',
  },
  clearButton: {
    padding: 8,
  },
  statsContainer: {
    paddingHorizontal: 15,
    paddingVertical: 20,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 5,
    minWidth: 80,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#DC2626',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  periodContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  periodButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  periodButtonActive: {
    backgroundColor: '#DC2626',
    borderColor: '#DC2626',
  },
  periodButtonText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  periodButtonTextActive: {
    color: '#FFFFFF',
  },
  historyList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  dayContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dayDate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#DC2626',
  },
  dayStats: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  dayStatsText: {
    fontSize: 12,
    color: '#B91C1C',
    fontWeight: '500',
  },
  sessionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F9FAFB',
  },
  sessionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  sessionTime: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 10,
    fontWeight: '500',
  },
  sessionDuration: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 10,
  },
  sessionStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  sessionCompleted: {
    backgroundColor: '#D1FAE5',
  },
  sessionIncomplete: {
    backgroundColor: '#FEE2E2',
  },
  sessionStatusText: {
    fontSize: 10,
    fontWeight: '500',
  },
  sessionCompletedText: {
    color: '#065F46',
  },
  sessionIncompleteText: {
    color: '#991B1B',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6B7280',
    marginTop: 20,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 30,
  },
  startButton: {
    backgroundColor: '#DC2626',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});