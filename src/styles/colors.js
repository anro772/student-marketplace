// 🎨 MODERN DESIGN SYSTEM COLORS
// Complete redesign with design thinking principles
import { designSystem } from './designSystem';

const { palette, gradients, shadows } = designSystem;

// 🌙 UNIFIED DARK THEME (Default)
export const colors = {
  // Core backgrounds
  background: palette.neutrals.darkest,    // #13131A
  surface: palette.neutrals.darker,        // #1A1A23  
  elevated: palette.neutrals.dark,         // #20202C
  overlay: palette.neutrals.medium,        // #2B2B38
  
  // Card & component backgrounds
  card: palette.neutrals.darker,
  input: palette.neutrals.dark,
  border: palette.neutrals.medium,
  divider: palette.neutrals.light,
  
  // Brand colors
  primary: palette.brand[500],     // #8B5CF6
  primaryLight: palette.brand[400], // #A176FF
  primaryDark: palette.brand[600],  // #7C3AED
  primaryForeground: palette.text.primary,
  
  // Accent colors
  accent: palette.accent.pink[500],      // #EC4899
  accentLight: palette.accent.pink[400], // #F472B6
  accentForeground: palette.text.primary,
  
  // State colors
  success: palette.accent.emerald[500],    // #10B981
  successLight: palette.accent.emerald[400], // #34D399
  warning: palette.accent.amber[500],      // #F59E0B
  warningLight: palette.accent.amber[400], // #FBBF24
  error: palette.accent.red[500],          // #EF4444
  errorLight: palette.accent.red[400],     // #F87171
  info: palette.accent.blue[500],          // #3B82F6
  infoLight: palette.accent.blue[400],     // #60A5FA
  
  // Legacy compatibility
  destructive: palette.accent.red[500],
  destructiveForeground: palette.text.primary,
  secondary: palette.neutrals.dark,
  secondaryForeground: palette.text.secondary,
  muted: palette.neutrals.medium,
  mutedForeground: palette.text.tertiary,
  ring: palette.brand[500],
  
  // Text hierarchy
  text: {
    primary: palette.text.primary,     // #F8F9FA - Headlines
    secondary: palette.text.secondary, // #E9ECEF - Body text
    tertiary: palette.text.tertiary,   // #ADB5BD - Supporting
    disabled: palette.text.quaternary, // #6C757D - Disabled
    inverse: palette.text.inverse,     // #212529 - On light bg
    white: '#FFFFFF',
    accent: palette.brand[400],        // Brand colored text
    muted: palette.text.tertiary,     // Legacy compatibility
    light: palette.text.quaternary,   // Legacy compatibility
    violet: palette.brand[400],       // Legacy compatibility
  },
  
  // Enhanced gradients system
  gradients: {
    // Brand gradients
    primary: gradients.brand.primary,     // [#A176FF, #7C3AED]
    brand: gradients.brand.vibrant,       // [#A176FF, #EC4899]
    brandSubtle: gradients.brand.subtle,  // [#8B5CF6, #6D28D9]
    
    // Background gradients
    background: gradients.backgrounds.app,      // Dark to darker
    surface: gradients.backgrounds.card,        // Card gradients
    elevated: gradients.backgrounds.elevated,   // Elevated surfaces
    
    // State gradients
    success: gradients.accents.success,   // [#34D399, #059669]
    warning: gradients.accents.warning,   // [#FBBF24, #D97706]
    error: gradients.accents.error,       // [#F87171, #DC2626]
    danger: gradients.accents.error,      // Legacy compatibility
    info: gradients.accents.info,         // [#60A5FA, #2563EB]
    
    // Accent gradients
    accent: [palette.accent.pink[400], palette.accent.pink[600]], // Pink gradient
    emerald: gradients.accents.success,
    rose: [palette.accent.red[400], palette.accent.red[600]],
    
    // Glass morphism effects
    glass: gradients.glass.light,         // Light glass
    glassmorphism: gradients.glass.light, // Legacy compatibility
    glassDark: gradients.glass.dark,      // Brand glass
    glassAccent: gradients.glass.accent,  // Accent glass
    
    // Overlay gradients
    overlay: gradients.overlays.subtle,   // Subtle overlays
    overlayStrong: gradients.overlays.strong, // Strong overlays
    
    // Legacy compatibility gradients
    primaryLight: [palette.brand[400], palette.brand[500]],
    primaryDark: [palette.brand[600], palette.brand[700]],
    secondary: [palette.neutrals.medium, palette.neutrals.light],
    light: [palette.neutrals.lighter, palette.neutrals.light],
    dark: [palette.neutrals.darker, palette.neutrals.darkest],
    
    // Special bloom effects
    bloom: [palette.brand[400], palette.accent.pink[500], palette.accent.red[400]], // Multi-color bloom
    bloomDark: [palette.brand[600], palette.accent.pink[600], palette.accent.red[600]], // Darker bloom
    rainbow: [palette.brand[400], palette.accent.blue[400], palette.accent.emerald[400], palette.accent.amber[400], palette.accent.pink[400]], // Full spectrum
  },
  
  // Enhanced shadows system
  shadows: {
    // Standard shadow levels
    xs: shadows.xs,
    sm: shadows.sm,
    md: shadows.md,
    lg: shadows.lg,
    xl: shadows.xl,
    '2xl': shadows.xl,
    
    // Colored glows
    bloom: shadows.glows.brand,
    accent: shadows.glows.success,
    brand: shadows.glows.brand,
    error: shadows.glows.error,
  },
  
  // Animation and interaction colors
  glitch: {
    primary: palette.brand[400],        // #A176FF
    secondary: palette.accent.pink[400], // #F472B6
    accent: palette.accent.red[400],    // #F87171
    error: palette.accent.red[500],     // #EF4444
  },
  
  // Chart colors with modern palette
  chart: {
    1: palette.brand[400],           // #A176FF
    2: palette.accent.pink[400],     // #F472B6
    3: palette.accent.blue[400],     // #60A5FA
    4: palette.accent.amber[400],    // #FBBF24
    5: palette.accent.emerald[400],  // #34D399
  },
};

// Export design system for advanced usage
export { designSystem };

// Legacy exports for compatibility
export const lightColors = {
  background: '#FFFFFF',
  surface: '#F8F9FA',
  text: {
    primary: '#212529',
    secondary: '#6C757D',
  }
};

export const darkColors = colors; // Current colors are dark by default