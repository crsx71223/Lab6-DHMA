import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';

interface StartButtonProps {
  label: string;
  fontFamily?: string;
  onPress: () => void;
}

export default function StartButton({ label, fontFamily, onPress }: StartButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateScale = (toValue: number) => {
    Animated.spring(scale, {
      toValue,
      useNativeDriver: true,
      speed: 35,
      bounciness: 6,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={() => animateScale(0.93)}
        onPressOut={() => animateScale(1)}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <Text style={[styles.label, fontFamily ? { fontFamily } : null]}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#5c2c16',
    borderColor: '#D4AF37',
    borderWidth: 2,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45,
    shadowRadius: 6,
    elevation: 6,
  },
  buttonPressed: {
    backgroundColor: '#3f1d0e',
    borderColor: '#f5deb3',
  },
  label: {
    color: '#F5DEB3',
    fontSize: 18,
    letterSpacing: 1,
    textAlign: 'center',
  },
});