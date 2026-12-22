import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  Platform,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

const INTERVAL_MS = 5000;
const FLIGHT_DURATION_MS = 3200;
const DRAGON_WIDTH = 200;
const DRAGON_HEIGHT = 120;
const USE_NATIVE_DRIVER = Platform.OS !== 'web';

interface FlightVisual {
  scale: number;
  tiltDeg: string;
}

export default function FlyingDragon() {
  const { width, height } = useWindowDimensions();
  const posX = useRef(new Animated.Value(-DRAGON_WIDTH)).current;
  const posY = useRef(new Animated.Value(120)).current;
  const [visual, setVisual] = useState<FlightVisual>({ scale: 1, tiltDeg: '0deg' });

  useEffect(() => {
    if (width === 0 || height === 0) return;

    let currentAnim: Animated.CompositeAnimation | null = null;

    const launchDragon = () => {
      currentAnim?.stop();

      const minY = height * 0.1;
      const maxY = height * 0.6;
      const randomY = () => minY + Math.random() * (maxY - minY);

      const startY = randomY();
      const endY = randomY();
      const arcOffset = (Math.random() - 0.5) * 140;
      const midY = Math.max(minY, Math.min(maxY, (startY + endY) / 2 + arcOffset));

      const angleRad = Math.atan2(endY - startY, width + DRAGON_WIDTH * 2);
      const clampedDeg = Math.max(-20, Math.min(20, (angleRad * 180) / Math.PI));

      setVisual({
        scale: 0.85 + Math.random() * 0.35,
        tiltDeg: `${clampedDeg.toFixed(1)}deg`,
      });

      posX.setValue(-DRAGON_WIDTH);
      posY.setValue(startY);

      currentAnim = Animated.parallel([
        Animated.timing(posX, {
          toValue: width + DRAGON_WIDTH,
          duration: FLIGHT_DURATION_MS,
          easing: Easing.linear,
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.sequence([
          Animated.timing(posY, {
            toValue: midY,
            duration: FLIGHT_DURATION_MS / 2,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: USE_NATIVE_DRIVER,
          }),
          Animated.timing(posY, {
            toValue: endY,
            duration: FLIGHT_DURATION_MS / 2,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: USE_NATIVE_DRIVER,
          }),
        ]),
      ]);

      currentAnim.start();
    };

    launchDragon();
    const timer = setInterval(launchDragon, INTERVAL_MS);

    return () => {
      clearInterval(timer);
      currentAnim?.stop();
    };
  }, [width, height, posX, posY]);

  return (
    <View style={[StyleSheet.absoluteFill, styles.layer]} pointerEvents="none">
      <Animated.View
        style={[
          styles.dragonBox,
          {
            transform: [{ translateX: posX }, { translateY: posY }],
          },
        ]}
      >
        <View
          style={[
            styles.visualWrap,
            {
              transform: [{ rotate: visual.tiltDeg }, { scale: visual.scale }],
            },
          ]}
        >
          <Image
            source={require('../../assets/images/dragon.png')}
            style={styles.dragonImage}
            resizeMode="contain"
          />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  layer: {
    overflow: 'hidden',
    zIndex: 2,
  },
  dragonBox: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: DRAGON_WIDTH,
    height: DRAGON_HEIGHT,
  },
  visualWrap: {
    width: '100%',
    height: '100%',
  },
  dragonImage: {
    width: '100%',
    height: '100%',
  },
});