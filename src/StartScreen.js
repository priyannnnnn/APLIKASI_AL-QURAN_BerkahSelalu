import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet, Image, Text } from 'react-native';
import auth from '@react-native-firebase/auth';
import Login from './Login';
import Main from './Main';

function StartScreen({ navigation }) {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState();

  function onAuthStateChanged(user) {
    console.log(user);
    setUser(user);
    if (initializing) setInitializing(false);
  }

  useEffect(() => {
    const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
    return subscriber;
  }, []);

  if (initializing) {
    return (
      <View style={styles.loadingContainer}>
        <Image 
          source={{ uri: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_2025-06-20_at_02.46.34-removebg-preview-2BbhNKrg1lXqiz2qEuLMtvHeIwmLAV.png' }}
          style={styles.glassesImage}
          resizeMode="contain"
        />
        <Text style={styles.appTitle}>LLRL Therapy Glasses</Text>
        <ActivityIndicator size="large" color="#DC2626" />
        <Text style={styles.loadingText}>Initializing therapy system...</Text>
      </View>
    );
  }
  
  if (user) {
    navigation.replace('Main');
    return null;
  }
  
  navigation.replace('Login');
  return null;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
  },
  glassesImage: {
    width: 120,
    height: 80,
    marginBottom: 20,
  },
  appTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#DC2626',
    marginBottom: 30,
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#B91C1C',
  },
});

export default StartScreen;