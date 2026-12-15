export const THEME = {
  colors: {
    // UMM Academic Maroon Branding (sesuai desain Versi 2: PRD + Skill)
    maroon: '#8B1D2C',
    maroonDark: '#6E1421',
    maroonLight: '#FDF2F4',
    maroonBorder: '#F3D0D6',

    // Primary & Accent
    primary: '#2563EB',
    primaryLight: '#EFF6FF',

    // Neutrals
    background: '#F4F6F9',
    card: '#FFFFFF',
    surfaceSecondary: '#F8FAFC',
    border: '#E2E8F0',
    borderLight: '#F1F5F9',
    textPrimary: '#0F172A',
    textSecondary: '#64748B',
    muted: '#94A3B8',

    // Semantic Status
    success: '#15803D',
    successLight: '#DCFCE7',
    successBorder: '#BBF7D0',

    warning: '#B45309',
    warningAccent: '#D97706',
    warningLight: '#FFFBEB',
    warningBorder: '#FDE68A',

    danger: '#DC2626',
    dangerLight: '#FEF2F2',
    dangerRow: '#FFF5F5',
    dangerBorder: '#FECACA',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  },
  borderRadius: {
    sm: 6,
    md: 8,
    lg: 12,
    full: 9999,
  },
} as const;
