// Violet Bloom Theme - TweakCN inspired color palette
export const colors = {
  // Core violet bloom colors
  background: '#FAFAFA', // Soft white background
  foreground: '#0F0F23', // Deep violet-black text
  card: '#FFFFFF',
  cardForeground: '#0F0F23',
  popover: '#FFFFFF',
  
  // Primary violet gradients
  primary: '#8B5CF6', // Main violet
  primaryLight: '#A78BFA', // Lighter violet
  primaryDark: '#7C3AED', // Darker violet
  primaryForeground: '#FFFFFF',
  
  // Secondary colors
  secondary: '#F1F5F9',
  secondaryForeground: '#1E293B',
  
  // Muted colors
  muted: '#F8FAFC',
  mutedForeground: '#64748B',
  
  // Accent colors - complementary to violet
  accent: '#E879F9', // Bright magenta
  accentLight: '#F3E8FF', // Very light violet
  accentForeground: '#7C3AED',
  
  // Status colors
  success: '#10B981', // Emerald
  warning: '#F59E0B', // Amber
  destructive: '#EF4444', // Red
  destructiveForeground: '#FFFFFF',
  
  // UI elements
  border: '#E2E8F0',
  input: '#F8FAFC',
  ring: '#8B5CF6',
  
  // Enhanced gradients for violet bloom theme
  gradients: {
    // Main violet gradients
    primary: ['#8B5CF6', '#7C3AED'], // Purple gradient
    primaryLight: ['#A78BFA', '#8B5CF6'], // Light purple
    primaryDark: ['#7C3AED', '#6D28D9'], // Dark purple
    
    // Complementary gradients
    secondary: ['#EC4899', '#F97316'], // Pink to orange
    accent: ['#E879F9', '#C084FC'], // Bright magenta gradient
    rose: ['#F43F5E', '#E11D48'], // Rose gradient
    
    // Utility gradients
    success: ['#10B981', '#34D399'], // Emerald
    warning: ['#F59E0B', '#FBBF24'], // Amber
    danger: ['#EF4444', '#F87171'], // Red
    info: ['#3B82F6', '#60A5FA'], // Blue
    
    // Background gradients
    light: ['#F8FAFC', '#F1F5F9'], // Very light
    dark: ['#1E293B', '#0F172A'], // Dark theme
    
    // Special effects
    glassmorphism: ['rgba(255, 255, 255, 0.25)', 'rgba(255, 255, 255, 0.05)'],
    glassDark: ['rgba(139, 92, 246, 0.25)', 'rgba(139, 92, 246, 0.05)'], // Violet glass
    glassAccent: ['rgba(232, 121, 249, 0.25)', 'rgba(232, 121, 249, 0.05)'], // Magenta glass
    
    // Bloom effects
    bloom: ['#8B5CF6', '#E879F9', '#F43F5E'], // Violet bloom
    bloomDark: ['#7C3AED', '#C084FC', '#E11D48'], // Dark bloom
    rainbow: ['#8B5CF6', '#E879F9', '#F43F5E', '#F59E0B', '#10B981'], // Full spectrum
  },
  
  // Text colors with violet theme
  text: {
    primary: '#0F0F23', // Deep violet-black
    secondary: '#475569', // Slate
    muted: '#64748B', // Slate 500
    light: '#94A3B8', // Slate 400
    accent: '#8B5CF6', // Primary violet
    white: '#FFFFFF',
    violet: '#7C3AED', // Dark violet for highlights
  },
  
  // Enhanced shadows for depth
  shadows: {
    xs: '0px 1px 2px 0px rgba(139, 92, 246, 0.05)',
    sm: '0px 1px 3px 0px rgba(139, 92, 246, 0.1), 0px 1px 2px 0px rgba(139, 92, 246, 0.06)',
    md: '0px 4px 6px -1px rgba(139, 92, 246, 0.1), 0px 2px 4px -1px rgba(139, 92, 246, 0.06)',
    lg: '0px 10px 15px -3px rgba(139, 92, 246, 0.1), 0px 4px 6px -2px rgba(139, 92, 246, 0.05)',
    xl: '0px 20px 25px -5px rgba(139, 92, 246, 0.1), 0px 10px 10px -5px rgba(139, 92, 246, 0.04)',
    '2xl': '0px 25px 50px -12px rgba(139, 92, 246, 0.25)',
    bloom: '0px 0px 50px 0px rgba(139, 92, 246, 0.3)', // Glowing effect
    accent: '0px 0px 30px 0px rgba(232, 121, 249, 0.4)', // Magenta glow
  },
  
  // Animation and interaction colors
  glitch: {
    primary: '#8B5CF6', // Main violet
    secondary: '#E879F9', // Bright magenta
    accent: '#F43F5E', // Rose
    error: '#EF4444', // Red for glitch effect
  },
  
  // Chart colors with violet theme
  chart: {
    1: '#8B5CF6', // Primary violet
    2: '#E879F9', // Magenta
    3: '#F43F5E', // Rose
    4: '#F59E0B', // Amber
    5: '#10B981', // Emerald
  },
};