export const theme = {
  colors: {
    primary: '#3ba99c',
    primaryLight: '#e4f2f0',
    primaryDark: '#1c3633',
    background: '#f5f5f5', // neutral-100
    backgroundLight: '#fafafa', // neutral-50
    white: '#ffffff',
    black: '#000000',
    gray: '#9b9696',
    grayLight: '#b4ccc7',
    border: '#000000',
    error: '#ff6b6b',
    success: '#51cf66',
    warning: '#ffd43b',
  },
  fonts: {
    regular: 'System',
    bold: 'System',
    semibold: 'System',
    light: 'System',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 10,
    md: 15,
    lg: 20,
    xl: 30,
    circle: 70,
  },
  shadows: {
    small: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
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
    paddingVertical: 20,
    paddingHorizontal: 32,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center' as const,
    marginHorizontal: 26,
  },
  buttonDisabled: {
    backgroundColor: theme.colors.grayLight,
  },
  buttonText: {
    color: theme.colors.white,
    fontSize: 20,
    fontWeight: 'bold' as const,
  },
  input: {
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    paddingVertical: 18,
    paddingHorizontal: 24,
    fontSize: 20,
    marginHorizontal: 25,
    marginVertical: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold' as const,
    color: theme.colors.black,
    textAlign: 'center' as const,
    marginHorizontal: 24,
  },
  subtitle: {
    fontSize: 22,
    color: theme.colors.black,
    textAlign: 'center' as const,
    marginHorizontal: 24,
    lineHeight: 28,
  },
  questionCounter: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#00000066',
    textAlign: 'center' as const,
  },
};
