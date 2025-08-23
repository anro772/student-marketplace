import React, { useEffect } from 'react';
import { View, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  interpolate,
  Easing,
  FadeInDown,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../contexts/ThemeContext';

const { width } = Dimensions.get('window');
const cardWidth = (width - 45) / 2;

const SkeletonCard = ({ index = 0 }) => {
  const { colors } = useTheme();
  const shimmerOpacity = useSharedValue(0.3);

  useEffect(() => {
    shimmerOpacity.value = withRepeat(
      withSequence(
        withTiming(0.8, { duration: 1000, easing: Easing.inOut(Easing.sin) }),
        withTiming(0.3, { duration: 1000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
  }, []);

  const shimmerStyle = useAnimatedStyle(() => ({
    opacity: shimmerOpacity.value,
  }));

  const baseSkeletonColor = colors.muted;
  const shimmerColors = [
    baseSkeletonColor,
    colors.secondary,
    baseSkeletonColor,
  ];

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 100).springify().damping(15)}
      style={{
        width: cardWidth,
        height: 240,
        marginBottom: 15,
        marginLeft: index % 2 === 0 ? 0 : 15,
        borderRadius: 20,
        backgroundColor: colors.card,
        overflow: 'hidden',
        shadowColor: colors.glitch.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 4,
      }}
    >
      {/* Image skeleton */}
      <View style={{ flex: 1, position: 'relative' }}>
        <Animated.View style={[{ flex: 1 }, shimmerStyle]}>
          <LinearGradient
            colors={shimmerColors}
            style={{ flex: 1 }}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          />
        </Animated.View>
        
        {/* Price tag skeleton */}
        <View
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            width: 60,
            height: 24,
            borderRadius: 12,
            backgroundColor: colors.secondary,
          }}
        />
        
        {/* Favorite button skeleton */}
        <View
          style={{
            position: 'absolute',
            top: 10,
            right: 10,
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: colors.secondary,
          }}
        />
        
        {/* Bottom overlay with title and category */}
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: 12,
            backgroundColor: 'rgba(0,0,0,0.3)',
          }}
        >
          {/* Title skeleton */}
          <Animated.View style={[shimmerStyle]}>
            <LinearGradient
              colors={shimmerColors}
              style={{
                height: 16,
                borderRadius: 4,
                marginBottom: 8,
                width: '80%',
              }}
            />
          </Animated.View>
          
          {/* Category skeleton */}
          <Animated.View style={[shimmerStyle]}>
            <LinearGradient
              colors={shimmerColors}
              style={{
                height: 12,
                borderRadius: 4,
                width: '40%',
              }}
            />
          </Animated.View>
        </View>
      </View>
    </Animated.View>
  );
};

export default SkeletonCard;