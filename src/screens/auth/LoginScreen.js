import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Dimensions,
  StatusBar,
} from 'react-native';
import Animated, {
  FadeInDown,
  FadeInUp,
  ZoomIn,
  BounceIn,
  SlideInRight,
  FlipInEasyX,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withRepeat,
  withSequence,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useAuth } from '../../contexts/AuthContext';
import { colors } from '../../styles/colors';

const { width, height } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { signIn } = useAuth();

  // Animation values
  const bloomEffect = useSharedValue(0);
  const glitchOffset = useSharedValue(0);
  const logoScale = useSharedValue(0.8);
  const formOpacity = useSharedValue(0);

  useEffect(() => {
    // Start entrance animations
    logoScale.value = withSpring(1, { damping: 15, stiffness: 100 });
    formOpacity.value = withTiming(1, { duration: 800, easing: Easing.out(Easing.cubic) });

    // Continuous bloom effect
    bloomEffect.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 3000, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 3000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    // Occasional glitch effect
    const startGlitch = () => {
      glitchOffset.value = withSequence(
        withTiming(2, { duration: 100, easing: Easing.linear }),
        withTiming(-1, { duration: 50, easing: Easing.linear }),
        withTiming(0, { duration: 100, easing: Easing.linear })
      );
    };

    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.7) startGlitch();
    }, 5000);

    return () => clearInterval(glitchInterval);
  }, []);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Eroare', 'Te rugăm să completezi toate câmpurile');
      return;
    }

    setLoading(true);
    const result = await signIn(email, password);
    setLoading(false);

    if (!result.success) {
      Alert.alert('Eroare', result.error);
    }
  };

  // Animated styles
  const bloomAnimatedStyle = useAnimatedStyle(() => ({
    shadowOpacity: interpolate(
      bloomEffect.value,
      [0, 1],
      [0.3, 0.9],
      'clamp'
    ),
    shadowRadius: interpolate(
      bloomEffect.value,
      [0, 1],
      [20, 50],
      'clamp'
    ),
  }));

  const glitchAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(
          glitchOffset.value,
          [-1, 0, 1, 2],
          [-4, 0, 3, -2],
          'clamp'
        ),
      },
    ],
  }));

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
  }));

  const formAnimatedStyle = useAnimatedStyle(() => ({
    opacity: formOpacity.value,
  }));

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="light-content" />
      
      {/* Animated Background with Violet Bloom */}
      <LinearGradient
        colors={colors.gradients.bloom}
        style={[styles.background, bloomAnimatedStyle]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Floating Particles Background */}
        <Animated.View style={styles.particlesContainer}>
          {[...Array(6)].map((_, i) => (
            <Animated.View
              key={i}
              entering={FadeInUp.delay(i * 200).springify()}
              style={[
                styles.particle,
                { 
                  top: `${10 + Math.random() * 80}%`,
                  left: `${10 + Math.random() * 80}%`,
                }
              ]}
            >
              <LinearGradient
                colors={colors.gradients.glassAccent}
                style={styles.particleGradient}
              />
            </Animated.View>
          ))}
        </Animated.View>

        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Animated Logo Section */}
          <Animated.View 
            style={[styles.logoContainer, logoAnimatedStyle]}
            entering={BounceIn.delay(200)}
          >
            <LinearGradient
              colors={colors.gradients.glassmorphism}
              style={styles.logoBackground}
            >
              <BlurView intensity={30} tint="light" style={styles.logoBlur}>
                <Ionicons name="storefront" size={60} color={colors.text.white} />
              </BlurView>
            </LinearGradient>
            
            <Animated.Text 
              style={[styles.logoText, glitchAnimatedStyle]}
              entering={SlideInRight.delay(400)}
            >
              Student Market
            </Animated.Text>
            <Animated.Text 
              style={styles.logoSubtext}
              entering={FadeInUp.delay(600)}
            >
              Conectează, Cumpără, Vinde
            </Animated.Text>
          </Animated.View>

          {/* Animated Form Container */}
          <Animated.View 
            style={[styles.formContainer, formAnimatedStyle]}
            entering={FadeInDown.delay(800).springify()}
          >
            <BlurView intensity={20} tint="light" style={styles.formBlur}>
              <LinearGradient
                colors={colors.gradients.glassmorphism}
                style={styles.formGradient}
              >
                <Animated.Text 
                  style={styles.welcomeText}
                  entering={FadeInDown.delay(1000)}
                >
                  Bun venit înapoi! 👋
                </Animated.Text>
                <Animated.Text 
                  style={styles.subtitleText}
                  entering={FadeInDown.delay(1100)}
                >
                  Conectează-te pentru a continua
                </Animated.Text>

                {/* Email Input */}
                <Animated.View 
                  style={styles.inputContainer}
                  entering={FadeInDown.delay(1200)}
                >
                  <LinearGradient
                    colors={colors.gradients.glassmorphism}
                    style={styles.inputGradient}
                  >
                    <Ionicons name="mail-outline" size={20} color={colors.primary} style={styles.inputIcon} />
                    <TextInput
                      style={styles.textInput}
                      placeholder="Email"
                      placeholderTextColor={colors.text.muted}
                      value={email}
                      onChangeText={setEmail}
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </LinearGradient>
                </Animated.View>

                {/* Password Input */}
                <Animated.View 
                  style={styles.inputContainer}
                  entering={FadeInDown.delay(1300)}
                >
                  <LinearGradient
                    colors={colors.gradients.glassmorphism}
                    style={styles.inputGradient}
                  >
                    <Ionicons name="lock-closed-outline" size={20} color={colors.primary} style={styles.inputIcon} />
                    <TextInput
                      style={styles.textInput}
                      placeholder="Parola"
                      placeholderTextColor={colors.text.muted}
                      value={password}
                      onChangeText={setPassword}
                      secureTextEntry={!showPassword}
                    />
                    <TouchableOpacity 
                      onPress={() => setShowPassword(!showPassword)}
                      style={styles.eyeIcon}
                    >
                      <Ionicons 
                        name={showPassword ? "eye" : "eye-off"} 
                        size={20} 
                        color={colors.primary} 
                      />
                    </TouchableOpacity>
                  </LinearGradient>
                </Animated.View>

                {/* Login Button */}
                <Animated.View 
                  style={styles.buttonContainer}
                  entering={FadeInDown.delay(1400)}
                >
                  <TouchableOpacity 
                    onPress={handleLogin} 
                    disabled={loading}
                    style={styles.loginButton}
                  >
                    <LinearGradient
                      colors={loading ? colors.gradients.light : colors.gradients.accent}
                      style={styles.loginGradient}
                    >
                      {loading ? (
                        <ActivityIndicator size="small" color={colors.text.white} />
                      ) : (
                        <Text style={styles.loginButtonText}>Conectează-te</Text>
                      )}
                    </LinearGradient>
                  </TouchableOpacity>
                </Animated.View>

                {/* Sign Up Link */}
                <Animated.View 
                  style={styles.signupContainer}
                  entering={FadeInUp.delay(1500)}
                >
                  <Text style={styles.signupText}>
                    Nu ai cont?{' '}
                    <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                      <Text style={styles.signupLink}>Înregistrează-te</Text>
                    </TouchableOpacity>
                  </Text>
                </Animated.View>
              </LinearGradient>
            </BlurView>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    shadowColor: colors.glitch.primary,
    shadowOffset: { width: 0, height: 0 },
    elevation: 20,
  },
  particlesContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  particle: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    opacity: 0.3,
  },
  particleGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  
  // Logo Styles
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoBackground: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    overflow: 'hidden',
  },
  logoBlur: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text.white,
    marginBottom: 8,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: -1,
  },
  logoSubtext: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    fontWeight: '500',
  },
  
  // Form Styles
  formContainer: {
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: colors.glitch.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  formBlur: {
    borderRadius: 30,
    overflow: 'hidden',
  },
  formGradient: {
    padding: 30,
    borderRadius: 30,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text.white,
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  subtitleText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginBottom: 30,
    fontWeight: '500',
  },
  
  // Input Styles
  inputContainer: {
    marginBottom: 20,
  },
  inputGradient: {
    borderRadius: 15,
    overflow: 'hidden',
  },
  textInput: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 50,
    fontSize: 16,
    color: colors.text.primary,
    fontWeight: '500',
    backgroundColor: 'rgba(255,255,255,0.95)',
  },
  inputIcon: {
    position: 'absolute',
    left: 15,
    top: 15,
    zIndex: 1,
  },
  eyeIcon: {
    position: 'absolute',
    right: 15,
    top: 15,
    zIndex: 1,
    padding: 5,
  },
  
  // Button Styles
  buttonContainer: {
    marginTop: 10,
    marginBottom: 20,
  },
  loginButton: {
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: colors.glitch.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  loginGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonText: {
    color: colors.text.white,
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  
  // Signup Link Styles
  signupContainer: {
    alignItems: 'center',
  },
  signupText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  signupLink: {
    color: colors.text.white,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});

export default LoginScreen;