# Student Marketplace - Claude Development Guide

## 🎯 PROJECT OVERVIEW
Student marketplace app built with **React Native + Expo** using **Supabase** backend, featuring the **Violet Bloom** theme inspired by TweakCN design system. Focus is on **premium visual design and smooth animations**, not core functionality.

## 🏗️ CURRENT ARCHITECTURE STATUS

### ✅ IMPLEMENTED FEATURES

#### **Core Technologies**
- **React Native** with Expo SDK
- **React Native Reanimated v3** for animations
- **Expo Linear Gradient** for gradients
- **Expo Blur View** for glassmorphism effects
- **Supabase** for backend (auth, database)
- **React Navigation** for routing

#### **Design System - Violet Bloom Theme**
```javascript
// Primary Colors
primary: '#8B5CF6'      // Main violet
primaryLight: '#A78BFA' // Light violet  
accent: '#E879F9'       // Bright magenta
rose: '#F43F5E'         // Rose accent

// Gradients (CRITICAL - Always use these)
gradients.bloom: ['#8B5CF6', '#E879F9', '#F43F5E']
gradients.accent: ['#E879F9', '#C084FC'] 
gradients.glassmorphism: ['rgba(255,255,255,0.25)', 'rgba(255,255,255,0.05)']
gradients.glassDark: ['rgba(139,92,246,0.25)', 'rgba(139,92,246,0.05)']
```

#### **Animation System Implementation**
1. **HomeScreen Animations** ✅
   - Staggered card entrance (150ms delays)
   - Gentle tilt effects (±3° random rotation)
   - Scroll-based header parallax
   - Glitch-style greeting animation
   - Bloom effect on FAB (pulsing glow)
   - Inertia-based category scroll with snap

2. **LoginScreen Animations** ✅
   - Floating particle background system
   - Sequential form element entrance
   - Logo bounce with spring physics
   - Breathing background bloom effect
   - Glassmorphism form container

#### **UI Components Status**
- **AnimatedListingCard**: Full micro-interactions (scale, tilt, elevation) ✅
- **Glassmorphism Search**: Focus animations with blur effects ✅
- **Gradient Categories**: Selection state transitions ✅
- **Enhanced FAB**: Multi-stage spring bounce ✅
- **Animated Inputs**: Icon positioning with glassmorphism ✅
- **SkeletonCard**: Shimmer loading states for cards ✅ **NEW**
- **AnimatedErrorMessage**: Smooth error/success notifications ✅ **NEW**
- **OptimizedParticleSystem**: Performance-optimized floating particles ✅ **NEW**

#### **Dark Mode Implementation** ✅ **NEW FEATURE**
- **Default Theme**: Dark mode is now the default app experience
- **Dynamic Colors**: All components use theme-aware color system
- **Theme Context**: Centralized theme management with AsyncStorage persistence
- **Violet Bloom Dark Palette**: Optimized color scheme for dark mode
  ```javascript
  // Dark Mode Colors (default)
  background: '#0A0A0F'     // Deep dark with violet tint
  card: '#141420'          // Dark card with violet undertone  
  primary: '#A78BFA'       // Brighter violet for dark
  accent: '#F097FC'        // Brighter magenta for dark
  text.primary: '#F8F8FA'  // Light text
  ```
- **Enhanced Shadows**: More vibrant glows and shadows for dark mode
- **Performance Optimized**: Lazy loading and memoized theme switching

## 🚨 CRITICAL RULES & CONSTRAINTS

### **DO NOT MODIFY**
1. **Color Structure**: Never change the colors.js export structure - causes runtime errors
2. **Animation Imports**: Always import specific animations from react-native-reanimated
3. **Gradient Usage**: Always use colors.gradients.* - never hardcoded gradients
4. **Card Dimensions**: cardWidth = (width - 45) / 2 - maintain spacing consistency

### **ANIMATION PERFORMANCE RULES**
1. **Always use native driver**: withSpring, withTiming for transforms
2. **Limit concurrent animations**: Max 3 animated values per component
3. **Use entering/exiting props**: More performant than useEffect animations
4. **Stagger timing**: 100-200ms delays for sequential entrances

### **Design System Rules**
1. **Glassmorphism**: BlurView intensity 20-50, tint 'light' for backgrounds
2. **Shadow Colors**: Use colors.glitch.* for shadow colors, not black
3. **Border Radius**: 15-30px for modern feel, never sharp corners
4. **Typography**: Bold weights (600-800), letter-spacing for headers

## 🎯 NEXT PHASE PRIORITIES

### **1. SMART FEATURES TO IMPLEMENT**

#### **A. Enhanced Search & Filtering**
```javascript
// Smart search with real-time suggestions
- Debounced search (300ms delay)
- Search history with AsyncStorage
- Category-based filtering with animations
- Price range slider with haptic feedback
- Geolocation-based filtering
```

#### **B. Advanced Animations System**
```javascript
// Gesture-driven interactions
- Pull-to-refresh with custom indicator
- Swipe-to-favorite gesture
- Long-press context menus with haptics
- Card flip animations for details
- Shared element transitions between screens
```

#### **C. AI-Powered Features**
```javascript
// Smart recommendations
- ML-based product suggestions
- Image recognition for auto-categorization
- Price prediction algorithm
- Smart notification scheduling
```

### **2. PERFORMANCE OPTIMIZATIONS**

#### **Image Handling**
```javascript
// Implement lazy loading system
- Progressive image loading
- WebP format conversion
- Cached image management
- Blur-to-sharp transitions
```

#### **Animation Optimizations**
```javascript
// Native driver optimizations
- Reduce animation interpolations
- Use transform only animations
- Implement animation recycling
- Add performance monitoring
```

### **3. ADVANCED UI COMPONENTS**

#### **Interactive Elements**
```javascript
// Next-gen components to build
- Animated bottom sheets with gestures
- Morphing search bar (icon → full width)
- Progress indicators with particle effects  
- Dynamic tab bar with flowing animations
- Voice search with visual feedback
```

#### **Data Visualization**
```javascript
// Analytics & insights
- Animated charts for price trends
- Interactive category performance
- User engagement heatmaps
- Seasonal demand patterns
```

## 🔧 TECHNICAL REQUIREMENTS

### **Performance Targets**
- **60 FPS** animations on all interactions
- **<100ms** response time for gestures  
- **<2MB** bundle size increase per feature
- **<16ms** render time per frame

### **Device Compatibility**
- **iOS 13+** minimum support
- **Android API 23+** minimum support
- **iPhone SE** as minimum screen size
- **Dark mode** support ✅ **IMPLEMENTED** (default theme)

### **Code Quality Standards**
```javascript
// Component structure
const Component = () => {
  // 1. Hooks (useState, useEffect)
  // 2. Animated values (useSharedValue)
  // 3. Handlers & functions
  // 4. Animated styles (useAnimatedStyle)
  // 5. Render methods
  // 6. JSX return
}

// Animation naming convention
const cardScale = useSharedValue(1);        // Good
const animatedValue1 = useSharedValue(1);   // Bad
```

## 📱 SCREEN-SPECIFIC GUIDELINES

### **HomeScreen Refinements Needed**
1. **Card Loading States**: Skeleton screens with shimmer
2. **Empty State Enhancement**: Interactive illustration
3. **Category Icons**: Dynamic icons based on category type
4. **Infinite Scroll**: Smooth pagination with loading indicators

### **LoginScreen Improvements**
1. **Social Login**: Google/Apple with custom buttons
2. **Biometric Auth**: Face ID/Fingerprint integration  
3. **Error States**: Animated error messages
4. **Accessibility**: Screen reader optimization

### **Future Screens Architecture**
```javascript
// Screen hierarchy planning
├── AuthStack
│   ├── LoginScreen ✅
│   ├── SignUpScreen (needs violet theme)
│   └── ForgotPasswordScreen (to implement)
├── MainStack  
│   ├── HomeScreen ✅
│   ├── ListingDetailScreen (needs enhancement)
│   ├── CreateListingScreen (needs complete redesign)
│   ├── ProfileScreen (needs violet theme)
│   └── SearchResultsScreen (to implement)
└── ModalStack
    ├── FilterModal (to implement)
    ├── ImageViewerModal (to implement)
    └── ChatModal (future feature)
```

## 🚀 IMPLEMENTATION PRIORITIES

### **Phase 1: Polish Current Screens**
1. HomeScreen micro-interactions refinement
2. LoginScreen particle system optimization
3. Error handling with animations
4. Loading states with skeleton screens

### **Phase 2: Smart Features**
1. Advanced search with ML suggestions
2. Gesture-driven navigation
3. Haptic feedback integration
4. Voice commands support

### **Phase 3: Advanced Animations**
1. Shared element transitions
2. Physics-based interactions
3. Custom gesture recognizers
4. 3D transformation effects

## ⚠️ COMMON PITFALLS TO AVOID

1. **Never** modify colors.js structure - causes "undefined object" errors
2. **Never** use inline styles for animations - use useAnimatedStyle
3. **Never** animate layout properties without native driver
4. **Never** create more than 5 useSharedValue per component
5. **Always** test animations on physical devices, not simulator
6. **Always** use React.memo for animated components
7. **Always** implement gesture cancellation for better UX

## 📊 SUCCESS METRICS

### **Technical KPIs**
- Animation frame rate: >55 FPS consistently
- App startup time: <3 seconds
- Memory usage: <150MB on average
- Crash rate: <0.1%

### **User Experience KPIs**  
- Time to first interaction: <1 second
- Animation completion rate: >95%
- User retention after first session: >60%
- Feature discovery rate: >40%

---

**IMPORTANT**: This is a design-focused project. Prioritize visual excellence, smooth animations, and modern UI patterns over basic CRUD functionality. The goal is to create a premium, app-store-ready experience that showcases advanced React Native capabilities.