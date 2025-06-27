import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function EducationalModule({ navigation }) {
  const [selectedTopic, setSelectedTopic] = useState(null);

  const educationalTopics = [
    {
      id: 'myopia',
      title: 'Understanding Myopia',
      icon: 'visibility-off',
      color: '#DC2626',
      content: {
        overview: 'Myopia, commonly known as nearsightedness, is a refractive error where distant objects appear blurry while close objects can be seen clearly.',
        causes: [
          'Genetic factors - Family history of myopia',
          'Environmental factors - Excessive near work',
          'Lifestyle factors - Limited outdoor activities',
          'Screen time - Prolonged digital device usage'
        ],
        symptoms: [
          'Difficulty seeing distant objects clearly',
          'Squinting to see better',
          'Eye strain and headaches',
          'Fatigue when driving or playing sports'
        ],
        prevention: [
          'Spend more time outdoors (2+ hours daily)',
          'Follow the 20-20-20 rule for screen time',
          'Maintain proper reading distance',
          'Ensure adequate lighting when reading'
        ]
      }
    },
    {
      id: 'llrl',
      title: 'LLRL Therapy',
      icon: 'lightbulb',
      color: '#EF4444',
      content: {
        overview: 'Low Level Red Light (LLRL) therapy uses specific wavelengths of red light to potentially slow myopia progression and improve eye health.',
        mechanism: [
          'Stimulates mitochondrial function in retinal cells',
          'Improves blood circulation in the eye',
          'Enhances cellular energy production',
          'May influence scleral remodeling'
        ],
        benefits: [
          'Potential to slow myopia progression',
          'Non-invasive treatment option',
          'No known serious side effects',
          'Can be used alongside other treatments'
        ],
        usage: [
          'Use therapy glasses for 3 minutes per session',
          'Maximum 2 sessions per day',
          'Maintain 4-hour interval between sessions',
          'Consistent daily use for best results'
        ]
      }
    },
    {
      id: 'glasses',
      title: 'Using Therapy Glasses',
      icon: 'remove-red-eye',
      color: '#B91C1C',
      content: {
        overview: 'Proper use of LLRL therapy glasses is essential for safe and effective treatment.',
        preparation: [
          'Ensure glasses are clean and charged',
          'Find a comfortable, quiet environment',
          'Remove contact lenses if wearing any',
          'Sit in an upright, relaxed position'
        ],
        during: [
          'Keep eyes open during the session',
          'Look straight ahead, avoid moving eyes',
          'Breathe normally and stay relaxed',
          'Do not look at other bright lights'
        ],
        after: [
          'Remove glasses gently',
          'Clean glasses with provided cloth',
          'Store in protective case',
          'Log your session in the app'
        ]
      }
    },
    {
      id: 'safety',
      title: 'Safety Guidelines',
      icon: 'security',
      color: '#7C2D12',
      content: {
        overview: 'Following safety guidelines ensures effective and safe LLRL therapy treatment.',
        precautions: [
          'Do not exceed recommended session duration',
          'Stop if you experience any discomfort',
          'Consult eye care professional regularly',
          'Keep therapy glasses away from children'
        ],
        contraindications: [
          'Active eye infections or inflammation',
          'Recent eye surgery (within 3 months)',
          'Certain medications that increase light sensitivity',
          'Pregnancy (consult doctor first)'
        ],
        warning: [
          'Discontinue use if you experience pain',
          'Report any unusual symptoms to your doctor',
          'Do not modify or repair glasses yourself',
          'Use only as directed by healthcare provider'
        ]
      }
    }
  ];

  const renderTopicList = () => (
    <ScrollView style={styles.topicList}>
      {educationalTopics.map((topic) => (
        <TouchableOpacity
          key={topic.id}
          style={styles.topicCard}
          onPress={() => setSelectedTopic(topic)}
        >
          <View style={[styles.topicIcon, { backgroundColor: `${topic.color}20` }]}>
            <Icon name={topic.icon} size={30} color={topic.color} />
          </View>
          <View style={styles.topicInfo}>
            <Text style={styles.topicTitle}>{topic.title}</Text>
            <Text style={styles.topicDescription}>
              Learn about {topic.title.toLowerCase()}
            </Text>
          </View>
          <Icon name="chevron-right" size={24} color="#9CA3AF" />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const renderTopicContent = (topic) => (
    <ScrollView style={styles.contentContainer}>
      <View style={styles.contentHeader}>
        <View style={[styles.contentIcon, { backgroundColor: `${topic.color}20` }]}>
          <Icon name={topic.icon} size={40} color={topic.color} />
        </View>
        <Text style={styles.contentTitle}>{topic.title}</Text>
      </View>

      <Text style={styles.overview}>{topic.content.overview}</Text>

      {Object.entries(topic.content).map(([key, value]) => {
        if (key === 'overview') return null;
        
        return (
          <View key={key} style={styles.section}>
            <Text style={styles.sectionTitle}>
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </Text>
            {Array.isArray(value) ? (
              value.map((item, index) => (
                <View key={index} style={styles.listItem}>
                  <View style={styles.bullet} />
                  <Text style={styles.listText}>{item}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.sectionText}>{value}</Text>
            )}
          </View>
        );
      })}
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => selectedTopic ? setSelectedTopic(null) : navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color="#DC2626" />
        </TouchableOpacity>
        <Text style={styles.title}>
          {selectedTopic ? selectedTopic.title : 'Educational Module'}
        </Text>
        <View style={styles.placeholder} />
      </View>

      {!selectedTopic && (
        <View style={styles.welcomeSection}>
          <Image 
            source={{ uri: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2025-06-20_at_02.46.34-removebg-preview-2BbhNKrg1lXqiz2qEuLMtvHeIwmLAV.png' }}
            style={styles.glassesImage}
            resizeMode="contain"
          />
          <Text style={styles.welcomeTitle}>Learn About LLRL Therapy</Text>
          <Text style={styles.welcomeText}>
            Discover how Low Level Red Light therapy can help with myopia management
            and learn best practices for using your therapy glasses.
          </Text>
        </View>
      )}

      {selectedTopic ? renderTopicContent(selectedTopic) : renderTopicList()}

      {!selectedTopic && (
        <View style={styles.quickTips}>
          <Text style={styles.quickTipsTitle}>Quick Tips</Text>
          <View style={styles.tipCard}>
            <Icon name="lightbulb-outline" size={20} color="#F59E0B" />
            <Text style={styles.tipText}>
              Consistency is key - use your therapy glasses daily for best results
            </Text>
          </View>
          <View style={styles.tipCard}>
            <Icon name="schedule" size={20} color="#10B981" />
            <Text style={styles.tipText}>
              Maintain 4-hour intervals between therapy sessions
            </Text>
          </View>
          <View style={styles.tipCard}>
            <Icon name="visibility" size={20} color="#DC2626" />
            <Text style={styles.tipText}>
              Keep your eyes open and relaxed during therapy
            </Text>
          </View>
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
  welcomeSection: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#FFFFFF',
    marginBottom: 20,
  },
  glassesImage: {
    width: 100,
    height: 70,
    marginBottom: 15,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#DC2626',
    marginBottom: 10,
  },
  welcomeText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  topicList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  topicCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  topicIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  topicInfo: {
    flex: 1,
  },
  topicTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 4,
  },
  topicDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  contentHeader: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  contentIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  contentTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#DC2626',
  },
  overview: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 25,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#DC2626',
    marginBottom: 15,
  },
  sectionText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#DC2626',
    marginTop: 7,
    marginRight: 12,
  },
  listText: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
    lineHeight: 20,
  },
  quickTips: {
    padding: 20,
  },
  quickTipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#DC2626',
    marginBottom: 15,
  },
  tipCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  tipText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 12,
    flex: 1,
  },
});