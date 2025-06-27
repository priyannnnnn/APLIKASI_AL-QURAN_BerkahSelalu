"use client"

import { useState, useRef, useEffect } from "react"
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Animated,
  ActivityIndicator,
  Dimensions,
} from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"
import dayjs from "dayjs"

const { width } = Dimensions.get("window")

const context = `
LLRL Therapy and Eye Health Context:

What is LLRL Therapy:
Low Level Red Light (LLRL) therapy uses specific wavelengths of red light (typically 660-850nm) to potentially slow myopia progression and improve overall eye health through photobiomodulation.

Benefits of LLRL Therapy:
1. Myopia Management:
   - May help slow the progression of nearsightedness
   - Stimulates cellular activity in retinal tissues
   - Improves blood circulation in the eye

2. Eye Health Improvement:
   - Reduces eye strain and fatigue
   - Enhances cellular energy production
   - Supports overall ocular wellness

How LLRL Therapy Works:
1. Photobiomodulation:
   - Red light penetrates eye tissues
   - Stimulates mitochondrial function
   - Enhances cellular repair processes

2. Treatment Protocol:
   - 3-minute sessions twice daily
   - Minimum 4-hour interval between sessions
   - Consistent daily use for optimal results

Safety Guidelines:
1. Usage Limits:
   - Maximum 2 sessions per day
   - Each session lasts exactly 3 minutes
   - Maintain 4-hour gaps between sessions

2. Precautions:
   - Keep eyes open during treatment
   - Do not exceed recommended duration
   - Consult healthcare provider if experiencing discomfort

Myopia Prevention Tips:
1. Outdoor Activities:
   - Spend at least 2 hours outdoors daily
   - Natural light exposure is beneficial
   - Reduces risk of myopia development

2. Screen Time Management:
   - Follow 20-20-20 rule (every 20 minutes, look at something 20 feet away for 20 seconds)
   - Maintain proper reading distance
   - Take regular breaks from close work

3. Proper Lighting:
   - Ensure adequate lighting when reading
   - Avoid reading in dim conditions
   - Use task lighting for detailed work

When to Seek Professional Help:
- Sudden vision changes
- Persistent eye pain or discomfort
- Worsening myopia despite treatment
- Any unusual symptoms during therapy

For any further details about LLRL therapy or eye health, feel free to ask!
`

const getOfflineResponse = (question) => {
  const lowerQuestion = question.toLowerCase()

  // Greetings
  if (lowerQuestion.match(/\b(hello|hi|hey|good morning|good evening|greetings)\b/)) {
    return "Hello! 👋 I'm here to help you with LLRL therapy questions. How can I assist you today?"
  }

  // Goodbyes
  if (lowerQuestion.match(/\b(bye|goodbye|see you|thanks|thank you|that's all)\b/)) {
    return "You're welcome! 😊 Feel free to ask me anytime about LLRL therapy or eye health. Take care of your eyes! 👁️✨"
  }

  // What is LLRL
  if (
    lowerQuestion.match(/\b(what is|what's|define|explain).*(llrl|red light|therapy)\b/) ||
    lowerQuestion.match(/\b(llrl|red light).*(what|definition|meaning)\b/)
  ) {
    return "LLRL (Low Level Red Light) therapy uses specific wavelengths of red light (typically 660-850nm) to potentially slow myopia progression and improve overall eye health through photobiomodulation. It's a non-invasive treatment that stimulates cellular activity in your retinal tissues."
  }

  // How LLRL works
  if (
    lowerQuestion.match(/\b(how does|how).*(llrl|red light|therapy).*(work|function)\b/) ||
    lowerQuestion.match(/\b(mechanism|process|photobiomodulation)\b/)
  ) {
    return "LLRL therapy works through photobiomodulation - the red light penetrates your eye tissues and stimulates mitochondrial function, which enhances cellular repair processes. This helps improve blood circulation in the eye and supports overall ocular wellness."
  }

  // Benefits
  if (
    lowerQuestion.match(/\b(benefit|advantage|help|good|effect|result).*(llrl|red light|therapy)\b/) ||
    lowerQuestion.match(/\b(why use|why should|what does).*(llrl|red light)\b/)
  ) {
    return "The main benefits of LLRL therapy include:\n• May help slow myopia progression\n• Reduces eye strain and fatigue\n• Enhances cellular energy production\n• Improves blood circulation in the eye\n• Supports overall eye health\n• Non-invasive and safe when used properly"
  }

  // Usage frequency
  if (
    lowerQuestion.match(/\b(how often|frequency|how many times|daily|per day)\b/) ||
    lowerQuestion.match(/\b(schedule|routine|when to use)\b/)
  ) {
    return "For optimal results, use LLRL therapy twice daily - once in the morning and once in the evening. Each session should last exactly 3 minutes with at least 4 hours between sessions."
  }

  // Safety
  if (lowerQuestion.match(/\b(safe|safety|side effect|risk|danger|harm)\b/)) {
    return "LLRL therapy is generally safe when used as directed:\n• Maximum 2 sessions per day\n• Each session is exactly 3 minutes\n• Keep eyes open during treatment\n• Don't exceed recommended duration\n• Maintain 4-hour intervals between sessions\n• Consult a healthcare provider if you experience discomfort"
  }

  // Myopia
  if (lowerQuestion.match(/\b(myopia|nearsighted|nearsightedness|short sight)\b/)) {
    return "Myopia, also known as nearsightedness, is a common vision condition where you can see objects near to you clearly, but objects farther away are blurry. LLRL therapy may help slow its progression by stimulating cellular activity in retinal tissues."
  }

  // Screen time
  if (lowerQuestion.match(/\b(screen time|computer|phone|digital|20-20-20)\b/)) {
    return "To protect your eyes from screen strain:\n• Follow the 20-20-20 rule: Every 20 minutes, look at something 20 feet away for 20 seconds\n• Maintain proper distance from screens\n• Take regular breaks\n• Use LLRL therapy to help reduce eye strain"
  }

  // Default response
  return "I'm here to help with LLRL therapy and eye health questions! 😊\n\nI can provide information about:\n• How LLRL therapy works\n• Usage instructions and safety\n• Myopia prevention tips\n• Eye health best practices\n\nWhat specific aspect would you like to know more about?"
}

const ChatbotOffline = ({ navigation }) => {
  const [question, setQuestion] = useState("")
  const [messages, setMessages] = useState([
    {
      id: `msg_${Date.now()}_${Math.random()}`,
      text: "Hello! 👋 I'm your LLRL therapy assistant. How can I help you with your eye health and therapy questions today?",
      sender: "bot",
      timestamp: dayjs().format("HH:mm"),
    },
  ])
  const [isLoading, setIsLoading] = useState(false)
  const [apiStatus, setApiStatus] = useState("connected")
  const flatListRef = useRef(null)
  const fadeAnim = useRef(new Animated.Value(0)).current
  const messageIdCounter = useRef(0)

  // Generate unique message ID
  const generateMessageId = () => {
    messageIdCounter.current += 1
    return `msg_${Date.now()}_${messageIdCounter.current}_${Math.random().toString(36).substr(2, 9)}`
  }

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start()
  }, [])

  const scrollToBottom = () => {
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true })
    }, 100)
  }

  const handleSend = async () => {
    if (!question.trim()) {
      return Alert.alert("Empty Message", "Please type a message before sending.")
    }

    const userMessage = {
      id: generateMessageId(),
      text: question.trim(),
      sender: "user",
      timestamp: dayjs().format("HH:mm"),
    }

    setMessages((prev) => [...prev, userMessage])
    const currentQuestion = question.trim()
    setQuestion("")
    setIsLoading(true)
    scrollToBottom()

    // Simulate thinking time for better UX
    setTimeout(
      () => {
        const botResponse = getOfflineResponse(currentQuestion)
        const botMessage = {
          id: generateMessageId(),
          text: botResponse,
          sender: "bot",
          timestamp: dayjs().format("HH:mm"),
        }

        setMessages((prev) => [...prev, botMessage])
        setIsLoading(false)
        scrollToBottom()
      },
      800 + Math.random() * 1200,
    )
  }

  const clearChat = () => {
    Alert.alert("Clear Chat", "Are you sure you want to clear all messages?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear",
        onPress: () => {
          setMessages([
            {
              id: generateMessageId(),
              text: "Hello! 👋 I'm your LLRL therapy assistant. How can I help you with your eye health and therapy questions today?",
              sender: "bot",
              timestamp: dayjs().format("HH:mm"),
            },
          ])
          setApiStatus("connected")
        },
      },
    ])
  }

  const renderMessage = ({ item, index }) => {
    const isBot = item.sender === "bot"

    return (
      <Animated.View
        style={[
          styles.messageContainer,
          isBot ? styles.botMessageContainer : styles.userMessageContainer,
          { opacity: fadeAnim },
        ]}
      >
        <View style={[styles.messageBubble, isBot ? styles.botBubble : styles.userBubble]}>
          {isBot && (
            <View style={styles.botAvatar}>
              <Icon name="smart-toy" size={16} color="#FFFFFF" />
            </View>
          )}
          <View style={styles.messageContent}>
            <Text style={[styles.messageText, isBot ? styles.botText : styles.userText]}>{item.text}</Text>
            <Text style={[styles.timestamp, isBot ? styles.botTimestamp : styles.userTimestamp]}>{item.timestamp}</Text>
          </View>
        </View>
      </Animated.View>
    )
  }

  const renderTypingIndicator = () => {
    if (!isLoading) return null

    return (
      <View style={[styles.messageContainer, styles.botMessageContainer]}>
        <View style={[styles.messageBubble, styles.botBubble, styles.typingBubble]}>
          <View style={styles.botAvatar}>
            <Icon name="smart-toy" size={16} color="#FFFFFF" />
          </View>
          <View style={styles.typingContainer}>
            <ActivityIndicator size="small" color="#DC2626" />
            <Text style={styles.typingText}>Thinking...</Text>
          </View>
        </View>
      </View>
    )
  }

  const quickQuestions = [
    { id: "q1", text: "How does LLRL therapy work?" },
    { id: "q2", text: "What are the benefits?" },
    { id: "q3", text: "How often should I use it?" },
    { id: "q4", text: "Is it safe for daily use?" },
  ]

  const renderQuickQuestion = (questionItem) => (
    <TouchableOpacity
      key={questionItem.id}
      style={styles.quickQuestionButton}
      onPress={() => setQuestion(questionItem.text)}
    >
      <Text style={styles.quickQuestionText}>{questionItem.text}</Text>
    </TouchableOpacity>
  )

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <View style={styles.headerAvatar}>
            <Icon name="smart-toy" size={24} color="#FFFFFF" />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>LLRL Assistant</Text>
            <View style={styles.statusContainer}>
              <View
                style={[
                  styles.statusDot,
                  apiStatus === "connected"
                    ? styles.statusConnected
                    : apiStatus === "fallback"
                      ? styles.statusFallback
                      : styles.statusError,
                ]}
              />
              <Text style={styles.headerSubtitle}>Offline Mode</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.clearButton} onPress={clearChat}>
          <Icon name="delete-outline" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={scrollToBottom}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
      />

      {/* Typing Indicator */}
      {renderTypingIndicator()}

      {/* Quick Questions */}
      {messages.length <= 1 && (
        <View style={styles.quickQuestionsContainer}>
          <Text style={styles.quickQuestionsTitle}>Quick Questions:</Text>
          <View style={styles.quickQuestionsGrid}>{quickQuestions.map(renderQuickQuestion)}</View>
        </View>
      )}

      {/* Input Container */}
      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.textInput}
            placeholder="Ask me about LLRL therapy..."
            placeholderTextColor="#9CA3AF"
            value={question}
            onChangeText={setQuestion}
            multiline
            maxLength={500}
            editable={!isLoading}
          />
          <TouchableOpacity
            style={[styles.sendButton, (!question.trim() || isLoading) && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={!question.trim() || isLoading}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Icon name="send" size={20} color="#FFFFFF" />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FEF2F2",
  },
  header: {
    backgroundColor: "#DC2626",
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  backButton: {
    marginRight: 15,
    padding: 5,
  },
  headerContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusConnected: {
    backgroundColor: "#10B981",
  },
  statusFallback: {
    backgroundColor: "#F59E0B",
  },
  statusError: {
    backgroundColor: "#EF4444",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
  },
  clearButton: {
    padding: 5,
  },
  messagesList: {
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  messageContainer: {
    marginVertical: 4,
  },
  botMessageContainer: {
    alignItems: "flex-start",
  },
  userMessageContainer: {
    alignItems: "flex-end",
  },
  messageBubble: {
    maxWidth: width * 0.8,
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "flex-end",
  },
  botBubble: {
    backgroundColor: "#FFFFFF",
    borderBottomLeftRadius: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  userBubble: {
    backgroundColor: "#DC2626",
    borderBottomRightRadius: 5,
  },
  typingBubble: {
    paddingVertical: 16,
  },
  botAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#DC2626",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
    marginBottom: 2,
  },
  messageContent: {
    flex: 1,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  botText: {
    color: "#374151",
  },
  userText: {
    color: "#FFFFFF",
  },
  timestamp: {
    fontSize: 11,
    marginTop: 4,
  },
  botTimestamp: {
    color: "#9CA3AF",
  },
  userTimestamp: {
    color: "rgba(255,255,255,0.7)",
  },
  typingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  typingText: {
    marginLeft: 8,
    fontSize: 14,
    color: "#6B7280",
    fontStyle: "italic",
  },
  quickQuestionsContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  quickQuestionsTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#DC2626",
    marginBottom: 10,
  },
  quickQuestionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  quickQuestionButton: {
    backgroundColor: "#FEE2E2",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#FCA5A5",
  },
  quickQuestionText: {
    fontSize: 12,
    color: "#DC2626",
    fontWeight: "500",
  },
  inputContainer: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#F9FAFB",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: "#374151",
    maxHeight: 100,
    paddingVertical: 8,
  },
  sendButton: {
    backgroundColor: "#DC2626",
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  sendButtonDisabled: {
    backgroundColor: "#9CA3AF",
  },
})

export default ChatbotOffline
