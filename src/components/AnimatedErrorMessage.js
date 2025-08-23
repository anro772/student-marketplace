import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence,
  withDelay,
  runOnJS,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

const AnimatedErrorMessage = ({ 
  message, 
  visible = false, 
  onDismiss, 
  duration = 4000, 
  type = 'error' // 'error', 'success', 'warning', 'info'
}) => {
  const { colors } = useTheme();
  const translateY = useSharedValue(-100);
  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0);
  const shakeOffset = useSharedValue(0);

  const getTypeConfig = () => {
    switch (type) {
      case 'success':
        return {
          gradient: colors.gradients.success,
          icon: 'checkmark-circle',
          shadowColor: colors.success,
        };
      case 'warning':
        return {
          gradient: colors.gradients.warning,
          icon: 'warning',
          shadowColor: colors.warning,
        };
      case 'info':
        return {
          gradient: colors.gradients.info,
          icon: 'information-circle',
          shadowColor: colors.primary,
        };
      default: // error
        return {
          gradient: colors.gradients.danger,
          icon: 'close-circle',
          shadowColor: colors.destructive,
        };
    }
  };

  const typeConfig = getTypeConfig();

  useEffect(() => {
    if (visible) {
      // Entrance animation
      translateY.value = withSpring(0, { 
        damping: 15, 
        stiffness: 200 
      });
      scale.value = withSpring(1, { 
        damping: 15, 
        stiffness: 300 
      });
      opacity.value = withTiming(1, { 
        duration: 300, 
        easing: Easing.out(Easing.cubic) 
      });

      // Shake animation for error type
      if (type === 'error') {
        shakeOffset.value = withSequence(
          withDelay(200, withTiming(10, { duration: 100 })),
          withTiming(-10, { duration: 100 }),
          withTiming(8, { duration: 100 }),
          withTiming(-8, { duration: 100 }),
          withTiming(0, { duration: 100 })
        );
      }

      // Auto dismiss
      const dismissTimer = withDelay(duration, withTiming(0, { duration: 300 }, (finished) => {
        if (finished && onDismiss) {
          runOnJS(onDismiss)();
        }
      }));
      
      translateY.value = withDelay(duration, withSpring(-100, { damping: 15, stiffness: 200 }));
      scale.value = withDelay(duration, withSpring(0.8, { damping: 15, stiffness: 300 }));
      opacity.value = dismissTimer;
    } else {
      // Exit animation
      translateY.value = withSpring(-100, { damping: 15, stiffness: 200 });
      scale.value = withSpring(0.8, { damping: 15, stiffness: 300 });
      opacity.value = withTiming(0, { duration: 300 });
    }
  }, [visible, type, duration, onDismiss]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { scale: scale.value },
      { translateX: shakeOffset.value },
    ],
    opacity: opacity.value,
  }));

  if (!visible && opacity.value === 0) {
    return null;
  }

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          top: 60,
          left: 20,
          right: 20,
          zIndex: 1000,
          borderRadius: 20,
          overflow: 'hidden',
          shadowColor: typeConfig.shadowColor,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.3,
          shadowRadius: 15,
          elevation: 10,
        },
        animatedStyle,
      ]}
    >
      <LinearGradient
        colors={typeConfig.gradient}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingVertical: 16,
        }}
      >
        <Ionicons 
          name={typeConfig.icon} 
          size={24} 
          color={colors.text.white} 
          style={{ marginRight: 12 }}
        />
        <Text
          style={{
            flex: 1,
            color: colors.text.white,
            fontSize: 16,
            fontWeight: '600',
            textShadowColor: 'rgba(0,0,0,0.3)',
            textShadowOffset: { width: 0, height: 1 },
            textShadowRadius: 2,
          }}
          numberOfLines={2}
        >
          {message}
        </Text>
      </LinearGradient>
    </Animated.View>
  );
};

export default AnimatedErrorMessage;