import React, { useMemo } from 'react';
import { View, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../contexts/ThemeContext';

const { width, height } = Dimensions.get('window');

const Particle = React.memo(({ index, colors }) => {
  const translateX = useSharedValue(Math.random() * width);
  const translateY = useSharedValue(Math.random() * height);
  const scale = useSharedValue(0.5 + Math.random() * 0.5);
  const opacity = useSharedValue(0.2 + Math.random() * 0.3);

  // Reduced animation complexity for better performance
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }));

  // Start floating animation with staggered delays
  React.useEffect(() => {
    const startX = translateX.value;
    const startY = translateY.value;
    const duration = 8000 + Math.random() * 4000; // 8-12 seconds
    
    translateX.value = withDelay(
      index * 100,
      withRepeat(
        withTiming(startX + (Math.random() - 0.5) * 200, {
          duration,
          easing: Easing.inOut(Easing.sin),
        }),
        -1,
        true
      )
    );
    
    translateY.value = withDelay(
      index * 150,
      withRepeat(
        withTiming(startY + (Math.random() - 0.5) * 300, {
          duration: duration * 0.8,
          easing: Easing.inOut(Easing.sin),
        }),
        -1,
        true
      )
    );
    
    scale.value = withDelay(
      index * 200,
      withRepeat(
        withTiming(scale.value * 1.5, {
          duration: duration * 0.5,
          easing: Easing.inOut(Easing.sin),
        }),
        -1,
        true
      )
    );
  }, [index]);

  const particleSize = 40 + Math.random() * 20;
  const gradientColors = [
    colors.gradients.bloom[Math.floor(Math.random() * colors.gradients.bloom.length)],
    colors.gradients.accent[Math.floor(Math.random() * colors.gradients.accent.length)],
  ];

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          width: particleSize,
          height: particleSize,
          borderRadius: particleSize / 2,
        },
        animatedStyle,
      ]}
    >
      <LinearGradient
        colors={[gradientColors[0] + '40', gradientColors[1] + '20']}
        style={{
          width: particleSize,
          height: particleSize,
          borderRadius: particleSize / 2,
        }}
      />
    </Animated.View>
  );
});

const OptimizedParticleSystem = ({ particleCount = 8 }) => {
  const { colors } = useTheme();
  
  // Memoize particles to prevent unnecessary re-renders
  const particles = useMemo(() => 
    Array.from({ length: particleCount }, (_, index) => (
      <Particle key={index} index={index} colors={colors} />
    )), [particleCount, colors]
  );

  return (
    <View
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    >
      {particles}
    </View>
  );
};

export default React.memo(OptimizedParticleSystem);