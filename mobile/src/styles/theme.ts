export const theme = {
  colors: {
    primary: '#3ba99c',
    primaryLight: '#e6fffa',
    primaryDark: '#2d7d73',
    primaryShadow: 'rgba(59, 169, 156, 0.15)',
    
    background: '#f8f9fa',
    backgroundLight: '#ffffff',
    backgroundDark: '#f1f3f4',
    
    text: {
      primary: '#1a202c',
      secondary: '#4a5568',
      tertiary: '#718096',
      inverse: '#ffffff',
    },
    
    border: {
      light: '#e2e8f0',
      medium: '#cbd5e0',
      dark: '#a0aec0',
    },
    
    status: {
      error: '#e53e3e',
      success: '#38a169',
      warning: '#d69e2e',
      info: '#3182ce',
    },
    
    gray: {
      50: '#f7fafc',
      100: '#edf2f7',
      200: '#e2e8f0',
      300: '#cbd5e0',
      400: '#a0aec0',
      500: '#718096',
      600: '#4a5568',
      700: '#2d3748',
      800: '#1a202c',
      900: '#171923',
    },
  },
  
  typography: {
    fontFamily: {
      regular: 'System',
      medium: 'System',
      semibold: 'System',
      bold: 'System',
    },
    fontSize: {
      xs: 12,
      sm: 14,
      base: 16,
      lg: 18,
      xl: 20,
      '2xl': 24,
      '3xl': 30,
      '4xl': 36,
    },
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  
  spacing: {
    px: 1,
    '0.5': 2,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    8: 32,
    10: 40,
    12: 48,
    16: 64,
    20: 80,
  },
  
  borderRadius: {
    none: 0,
    sm: 6,
    base: 8,
    md: 12,
    lg: 16,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    full: 9999,
  },
  
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    base: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 6,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    xl: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
      elevation: 5,
    },
  },
  
  animations: {
    fast: 150,
    base: 250,
    slow: 350,
  },
};

export const globalStyles = {
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing[5],
    paddingHorizontal: theme.spacing[8],
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center' as const,
    ...theme.shadows.md,
  },
  buttonDisabled: {
    backgroundColor: theme.colors.gray[400],
    ...theme.shadows.sm,
  },
  buttonText: {
    color: theme.colors.text.inverse,
    fontSize: theme.typography.fontSize.xl,
    fontWeight: '700' as const,
    fontFamily: theme.typography.fontFamily.bold,
  },
  input: {
    backgroundColor: theme.colors.backgroundLight,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[5],
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    ...theme.shadows.sm,
  },
  inputFocused: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
    ...theme.shadows.base,
  },
  title: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: '700' as const,
    color: theme.colors.text.primary,
    textAlign: 'center' as const,
    lineHeight: theme.typography.fontSize['3xl'] * theme.typography.lineHeight.tight,
    fontFamily: theme.typography.fontFamily.bold,
  },
  subtitle: {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text.secondary,
    textAlign: 'center' as const,
    lineHeight: theme.typography.fontSize.lg * theme.typography.lineHeight.relaxed,
    fontFamily: theme.typography.fontFamily.regular,
  },
  questionCounter: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: '600' as const,
    color: theme.colors.text.tertiary,
    textAlign: 'center' as const,
    fontFamily: theme.typography.fontFamily.medium,
  },
  card: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing[5],
    ...theme.shadows.base,
  },
  cardElevated: {
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing[6],
    ...theme.shadows.lg,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border.light,
    marginVertical: theme.spacing[4],
  },
};
