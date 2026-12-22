import React from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import LottieView from 'lottie-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FlyingDragon from '../components/FlyingDragon';
import StartButton from '../components/StartButton';
import { GameInfo } from '../types/gameInfo';

interface StartScreenProps {
  gameInfo: GameInfo;
  fileError: string | null;
  fontsLoaded: boolean;
  onStartGame: () => void;
}

export default function StartScreen({
  gameInfo,
  fileError,
  fontsLoaded,
  onStartGame,
}: StartScreenProps) {
  const titleFont = fontsLoaded ? 'Cinzel_700Bold' : undefined;
  const bodyFont = fontsLoaded ? 'Cinzel_400Regular' : undefined;

  return (
    <ImageBackground
      source={require('../../assets/images/medieval_wood.jpg')}
      resizeMode="cover"
      style={styles.background}
    >
      <View style={[StyleSheet.absoluteFill, styles.backdropTint]} />
      <FlyingDragon />

      <SafeAreaView style={styles.rowContainer}>
        <LottieView
          source={require('../../assets/animations/torch_animation.json')}
          autoPlay
          loop
          style={styles.torch}
        />

        <View style={styles.centerContent}>
          <Text style={[styles.title, titleFont ? { fontFamily: titleFont } : null]}>
            {gameInfo.title}
          </Text>

          <Text style={[styles.version, bodyFont ? { fontFamily: bodyFont } : null]}>
            v{gameInfo.version}
          </Text>

          {fileError && (
            <View style={styles.warningBox}>
              <Text style={styles.warningText}>
                Using fallback metadata: {fileError}
              </Text>
            </View>
          )}

          <View style={styles.buttonWrap}>
            <StartButton
              label="Start Game"
              fontFamily={titleFont}
              onPress={onStartGame}
            />
          </View>
        </View>

        <LottieView
          source={require('../../assets/animations/torch_animation.json')}
          autoPlay
          loop
          style={styles.torch}
        />
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', height: '100%' },
  backdropTint: {
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    zIndex: 1,
  },
  rowContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    zIndex: 3,
  },
  torch: { width: 64, height: 130 },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  title: {
    color: '#D4AF37',
    fontSize: 30,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.85)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
    marginBottom: 8,
  },
  version: {
    color: '#F5DEB3',
    fontSize: 16,
    marginBottom: 24,
  },
  warningBox: {
    backgroundColor: 'rgba(140, 30, 30, 0.85)',
    borderColor: '#f5b7b1',
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    marginBottom: 18,
  },
  warningText: { color: '#fff', fontSize: 12, textAlign: 'center' },
  buttonWrap: { marginTop: 8 },
});