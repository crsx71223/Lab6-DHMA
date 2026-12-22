import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Cinzel_400Regular, Cinzel_700Bold } from '@expo-google-fonts/cinzel';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import StartButton from './src/components/StartButton';
import { useGameInfo } from './src/hooks/useGameInfo';
import { useOrientationLock } from './src/hooks/useOrientationLock';
import StartScreen from './src/screens/StartScreen';

const GAME_INFO_ASSET = require('./assets/data/game_info.txt');

export default function App() {
  useOrientationLock();

  const [started, setStarted] = useState(false);
  const [fontsLoaded, fontError] = useFonts({
    Cinzel_400Regular,
    Cinzel_700Bold,
  });
  const { info, isLoading, error } = useGameInfo(GAME_INFO_ASSET);

  if ((!fontsLoaded && !fontError) || isLoading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#D4AF37" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      {!started ? (
        <StartScreen
          gameInfo={info}
          fileError={error}
          fontsLoaded={fontsLoaded}
          onStartGame={() => setStarted(true)}
        />
      ) : (
        <SafeAreaView style={styles.gamePlaceholder}>
          <Text
            style={[
              styles.gameHeading,
              fontsLoaded ? { fontFamily: 'Cinzel_700Bold' } : null,
            ]}
          >
            Adventure Begins
          </Text>
          <StartButton
            label="Back to Title"
            fontFamily={fontsLoaded ? 'Cinzel_700Bold' : undefined}
            onPress={() => setStarted(false)}
          />
        </SafeAreaView>
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a120b',
  },
  gamePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a120b',
    gap: 20,
  },
  gameHeading: {
    color: '#D4AF37',
    fontSize: 28,
  },
});