import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { THEME } from '../constants/theme';
import { LogEntry, ConflictMap } from '../types/schedule';
import { COURSES } from '../constants/courses';

interface ConflictAlertProps {
  pendingNotifications: LogEntry[];
  conflicts: ConflictMap;
  onAcknowledge: () => void;
}

export const ConflictAlert: React.FC<ConflictAlertProps> = ({
  pendingNotifications,
  conflicts,
  onAcknowledge,
}) => {
  const conflictCourseIds = Object.keys(conflicts).map(Number);
  const hasConflicts = conflictCourseIds.length > 0;
  const hasUnread = pendingNotifications.length > 0;

  if (!hasConflicts && !hasUnread) return null;

  const conflictCourseNames = conflictCourseIds.map((id) => COURSES[id]?.name).join(' & ');

  return (
    <View style={styles.container} accessibilityRole="alert">
      <View style={styles.contentColumn}>
        <View style={styles.titleRow}>
          <Feather name="alert-triangle" size={16} color={THEME.colors.warningAccent} />
          <Text style={styles.title}>
            {hasUnread ? 'Peringatan Perubahan Jadwal' : 'Terdeteksi Konflik Jadwal'}
          </Text>
        </View>

        {hasUnread && (
          <View style={styles.notificationList}>
            {pendingNotifications.map((notif) => (
              <Text key={notif.id} style={styles.bulletItem}>
                • {notif.txt}
              </Text>
            ))}
          </View>
        )}

        {hasConflicts && (
          <Text style={styles.conflictDescription}>
            Silakan pilih kelas pengganti untuk <Text style={styles.bold}>{conflictCourseNames}</Text> pada
            tabel di bawah. Jika kamu pindah lewat portal, presensi dicatat pada sesi yang kamu pilih{' '}
            <Text style={styles.subtext}>(asumsi, konfirmasi BAA)</Text>.
          </Text>
        )}
      </View>

      {hasUnread && (
        <View style={styles.actionColumn}>
          <TouchableOpacity
            style={styles.ackButton}
            onPress={onAcknowledge}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Saya sudah membaca pemberitahuan perubahan jadwal"
          >
            <Feather name="check" size={14} color="#FFFFFF" />
            <Text style={styles.ackButtonText}>Saya Sudah Membaca</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: THEME.colors.warningLight,
    borderWidth: 1,
    borderColor: THEME.colors.warningBorder,
    borderRadius: THEME.borderRadius.lg,
    padding: THEME.spacing.lg,
    marginHorizontal: THEME.spacing.lg,
    marginBottom: THEME.spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 16,
  },
  contentColumn: {
    flex: 1,
    minWidth: 250,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: THEME.colors.warning,
  },
  notificationList: {
    marginBottom: 6,
  },
  bulletItem: {
    fontSize: 13,
    color: '#451A03',
    lineHeight: 20,
  },
  conflictDescription: {
    fontSize: 12.5,
    color: '#78350F',
    lineHeight: 19,
  },
  bold: {
    fontWeight: '700',
    color: '#451A03',
  },
  subtext: {
    fontSize: 11.5,
    color: THEME.colors.textSecondary,
    fontStyle: 'italic',
  },
  actionColumn: {
    justifyContent: 'center',
  },
  ackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: THEME.colors.maroon,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: THEME.borderRadius.md,
    minHeight: 40,
  },
  ackButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
