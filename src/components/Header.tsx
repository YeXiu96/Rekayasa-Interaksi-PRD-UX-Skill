import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { THEME } from '../constants/theme';

const UMM_LOGO = require('../../assets/logo-umm.jpg');

interface HeaderProps {
  unreadCount: number;
  onPressNotifications: () => void;
}

export const Header: React.FC<HeaderProps> = ({ unreadCount, onPressNotifications }) => {
  return (
    <View style={styles.wrapper}>
      {/* Aksen garis UMM Maroon di bagian paling atas */}
      <View style={styles.topAccentBar} />

      <View style={styles.container}>
        {/* Kiri: Logo Resmi UMM + Judul Portal */}
        <View style={styles.brandRow}>
          <Image
            source={UMM_LOGO}
            style={styles.logoImage}
            resizeMode="contain"
            accessibilityLabel="Logo Universitas Muhammadiyah Malang"
          />
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Portal Akademik UMM</Text>
            <Text style={styles.subtitle}>Universitas Muhammadiyah Malang</Text>
          </View>
        </View>

        {/* Kanan: Profil Mahasiswa + Tombol Notifikasi */}
        <View style={styles.rightCluster}>
          <View style={styles.profileChip}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>SW</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Suryo Wisodono Prayogo</Text>
              <View style={styles.profileMetaRow}>
                <Text style={styles.profileMeta}>Informatika Smt 7</Text>
                <View style={styles.realtimeDot} />
                <Text style={styles.realtimeText}>Realtime</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.bellButton, unreadCount > 0 && styles.bellButtonActive]}
            onPress={onPressNotifications}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={`Notifikasi, ${unreadCount} belum dibaca`}
          >
            <Feather
              name="bell"
              size={15}
              color={unreadCount > 0 ? THEME.colors.maroon : THEME.colors.textSecondary}
            />
            <Text style={[styles.bellText, unreadCount > 0 && styles.bellTextActive]}>
              Notifikasi{unreadCount > 0 ? ` (${unreadCount})` : ''}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: THEME.colors.card,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.borderLight,
  },
  topAccentBar: {
    height: 4,
    backgroundColor: THEME.colors.maroon,
    width: '100%',
  },
  container: {
    width: '100%',
    maxWidth: 1080,
    alignSelf: 'center',
    paddingVertical: 14,
    paddingHorizontal: THEME.spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoImage: {
    width: 44,
    height: 44,
    borderRadius: THEME.borderRadius.sm,
  },
  titleContainer: {
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: THEME.colors.maroon,
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    marginTop: 1,
  },
  rightCluster: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
  },
  profileChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: THEME.borderRadius.full,
    backgroundColor: THEME.colors.maroon,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  profileInfo: {
    justifyContent: 'center',
  },
  profileName: {
    fontSize: 13,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  profileMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 1,
  },
  profileMeta: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
  },
  realtimeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: THEME.colors.success,
    marginLeft: 2,
  },
  realtimeText: {
    fontSize: 11,
    fontWeight: '600',
    color: THEME.colors.success,
  },
  bellButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    minHeight: 38,
    borderRadius: THEME.borderRadius.md,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    backgroundColor: THEME.colors.card,
  },
  bellButtonActive: {
    borderColor: THEME.colors.maroonBorder,
    backgroundColor: THEME.colors.maroonLight,
  },
  bellText: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.colors.textPrimary,
  },
  bellTextActive: {
    color: THEME.colors.maroon,
  },
});
