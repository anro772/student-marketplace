// 🎨 Modern Dark Design System - Student Marketplace
// Inspired by: GitHub Dark, Discord, Modern Banking Apps
// Philosophy: Contrast, Hierarchy, Emotion, Accessibility

const palette = {
  // 🌙 DARK FOUNDATION
  neutrals: {
    black: '#0D0D12',        // Pure dark base
    darkest: '#13131A',      // Main background
    darker: '#1A1A23',       // Card backgrounds
    dark: '#20202C',         // Input/component backgrounds
    medium: '#2B2B38',       // Borders, dividers
    light: '#3A3A4A',        // Disabled states
    lighter: '#4A4A5C',      // Placeholder text
    lightest: '#6B6B82',     // Secondary text
  },

  // 🟣 BRAND VIOLETS (Primary)
  brand: {
    50: '#F4F0FF',
    100: '#E8DEFF', 
    200: '#D6C7FF',
    300: '#BFA4FF',
    400: '#A176FF',
    500: '#8B5CF6',  // Main brand
    600: '#7C3AED',  // Darker brand
    700: '#6D28D9',
    800: '#5B21B6',
    900: '#4C1D95',
  },

  // 🔥 ACCENT COLORS
  accent: {
    // Electric Blue
    blue: {
      400: '#60A5FA',
      500: '#3B82F6',
      600: '#2563EB',
    },
    // Emerald Success
    emerald: {
      400: '#34D399',
      500: '#10B981', 
      600: '#059669',
    },
    // Amber Warning
    amber: {
      400: '#FBBF24',
      500: '#F59E0B',
      600: '#D97706',
    },
    // Red Error
    red: {
      400: '#F87171',
      500: '#EF4444',
      600: '#DC2626',
    },
    // Pink Highlight
    pink: {
      400: '#F472B6',
      500: '#EC4899',
      600: '#DB2777',
    }
  },

  // 🤍 TEXT HIERARCHY
  text: {
    primary: '#F8F9FA',      // Headlines, important text
    secondary: '#E9ECEF',    // Body text
    tertiary: '#ADB5BD',     // Supporting text
    quaternary: '#6C757D',   // Disabled/placeholder
    inverse: '#212529',      // Text on light backgrounds
  },

  // 🌈 SEMANTIC COLORS
  semantic: {
    success: '#10B981',
    warning: '#F59E0B', 
    error: '#EF4444',
    info: '#3B82F6',
  }
};

// 🎭 GRADIENTS & SPECIAL EFFECTS
const gradients = {
  // Brand gradients
  brand: {
    primary: [palette.brand[400], palette.brand[600]],
    vibrant: [palette.brand[400], palette.accent.pink[500]],
    subtle: [palette.brand[500], palette.brand[700]],
  },
  
  // Background gradients  
  backgrounds: {
    app: [palette.neutrals.darkest, palette.neutrals.black],
    card: [palette.neutrals.darker, palette.neutrals.dark],
    elevated: [palette.neutrals.dark, palette.neutrals.medium],
  },

  // Accent gradients
  accents: {
    success: [palette.accent.emerald[400], palette.accent.emerald[600]],
    warning: [palette.accent.amber[400], palette.accent.amber[600]], 
    error: [palette.accent.red[400], palette.accent.red[600]],
    info: [palette.accent.blue[400], palette.accent.blue[600]],
  },

  // Glass morphism
  glass: {
    light: ['rgba(248,249,250,0.10)', 'rgba(248,249,250,0.05)'],
    dark: ['rgba(139,92,246,0.15)', 'rgba(139,92,246,0.05)'],
    accent: ['rgba(236,72,153,0.15)', 'rgba(236,72,153,0.05)'],
  },

  // Overlay gradients
  overlays: {
    subtle: ['rgba(13,13,18,0.0)', 'rgba(13,13,18,0.8)'],
    strong: ['rgba(13,13,18,0.2)', 'rgba(13,13,18,0.9)'],
  }
};

// 💫 SHADOWS & ELEVATIONS
const shadows = {
  // Subtle shadows for layering
  xs: {
    shadowColor: palette.neutrals.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  
  sm: {
    shadowColor: palette.neutrals.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  
  md: {
    shadowColor: palette.neutrals.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  
  lg: {
    shadowColor: palette.neutrals.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  
  xl: {
    shadowColor: palette.neutrals.black,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 12,
  },

  // Colored glows
  glows: {
    brand: {
      shadowColor: palette.brand[500],
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.4,
      shadowRadius: 16,
      elevation: 8,
    },
    success: {
      shadowColor: palette.accent.emerald[500],
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.3,
      shadowRadius: 12,
      elevation: 6,
    },
    error: {
      shadowColor: palette.accent.red[500],
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.3,
      shadowRadius: 12,
      elevation: 6,
    }
  }
};

// 📏 SPACING SYSTEM
const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
};

// 🔤 TYPOGRAPHY SCALE
const typography = {
  // Font weights
  weights: {
    light: '300',
    regular: '400', 
    medium: '500',
    semibold: '600',
    bold: '700',
    black: '800',
  },

  // Font sizes
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
    '5xl': 36,
    '6xl': 48,
  },

  // Line heights
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  }
};

// 🏗️ COMPONENT TOKENS
const components = {
  // Button styles
  buttons: {
    sizes: {
      sm: { height: 32, paddingX: 12, fontSize: typography.sizes.sm },
      md: { height: 40, paddingX: 16, fontSize: typography.sizes.md },
      lg: { height: 48, paddingX: 20, fontSize: typography.sizes.lg },
      xl: { height: 56, paddingX: 24, fontSize: typography.sizes.xl },
    },
    
    radius: {
      sm: 6,
      md: 8,
      lg: 12,
      xl: 16,
      full: 999,
    }
  },

  // Input styles
  inputs: {
    height: 48,
    paddingX: 16,
    fontSize: typography.sizes.md,
    radius: 12,
  },

  // Card styles
  cards: {
    radius: {
      sm: 8,
      md: 12,
      lg: 16,
      xl: 20,
    },
    padding: {
      sm: spacing.md,
      md: spacing.lg,
      lg: spacing.xl,
      xl: spacing['2xl'],
    }
  }
};

// 🎬 ANIMATION TIMING
const animations = {
  // Durations (in ms)
  durations: {
    fast: 150,
    normal: 250,
    slow: 350,
    slower: 500,
  },

  // Easing curves
  easings: {
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out', 
    easeInOut: 'ease-in-out',
    spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
  }
};

// 🎯 FINAL DESIGN SYSTEM EXPORT
export const designSystem = {
  palette,
  gradients,
  shadows,
  spacing,
  typography,
  components,
  animations,
  
  // Quick access tokens
  colors: {
    // Backgrounds
    background: palette.neutrals.darkest,
    surface: palette.neutrals.darker,
    elevated: palette.neutrals.dark,
    
    // Brand
    primary: palette.brand[500],
    primaryDark: palette.brand[600], 
    primaryLight: palette.brand[400],
    
    // Text
    text: {
      primary: palette.text.primary,
      secondary: palette.text.secondary,
      tertiary: palette.text.tertiary,
      disabled: palette.text.quaternary,
    },
    
    // Borders
    border: palette.neutrals.medium,
    borderLight: palette.neutrals.light,
    
    // States
    success: palette.semantic.success,
    warning: palette.semantic.warning,
    error: palette.semantic.error,
    info: palette.semantic.info,
  }
};

export default designSystem;