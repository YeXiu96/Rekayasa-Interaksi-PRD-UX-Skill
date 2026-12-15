import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { ConflictAlert } from '../components/ConflictAlert';
import { ScheduleCard } from '../components/ScheduleCard';
import { ConfirmationModal } from '../components/ConfirmationModal';
import { COURSES } from '../constants/courses';
import { THEME } from '../constants/theme';
import { sortCourseIds } from '../utils/scheduleLogic';
import { ClassSession, ConflictMap, LogEntry, Course } from '../types/schedule';

interface ScheduleScreenProps {
  currentSessions: Record<number, ClassSession>;
  conflicts: ConflictMap;
  pendingNotifications: LogEntry[];
  isScenarioTriggered?: boolean;
  onSimulate?: () => void;
  onReset: () => void;
  onAcknowledge: () => void;
  onMoveSession: (courseId: number, targetSession: ClassSession) => void;
}

export const ScheduleScreen: React.FC<ScheduleScreenProps> = ({
  currentSessions,
  conflicts,
  pendingNotifications,
  onReset,
  onAcknowledge,
  onMoveSession,
}) => {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 720;

  const [targetCourse, setTargetCourse] = useState<Course | null>(null);
  const [targetSession, setTargetSession] = useState<ClassSession | null>(null);

  const sortedCourseIds = sortCourseIds(
    Object.keys(currentSessions).map(Number),
    currentSessions
  );

  const totalCount = sortedCourseIds.length;
  const conflictCount = Object.keys(conflicts).length;
  const safeCount = totalCount - conflictCount;

  const handleRequestMove = (course: Course, session: ClassSession) => {
    setTargetCourse(course);
    setTargetSession(session);
  };

  const handleConfirmMove = () => {
    if (targetCourse && targetSession) {
      onMoveSession(targetCourse.id, targetSession);
    }
    setTargetCourse(null);
    setTargetSession(null);
  };

  const handleCancelMove = () => {
    setTargetCourse(null);
    setTargetSession(null);
  };

  // Lacak slot bentrok yang sudah menampilkan header grup merah "BENTROK JADWAL (...)"
  const shownConflictSlots = new Set<string>();

  return (
    <>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        {/* 3-Card KPI Summary Strip (sesuai desain Versi 2: PRD + Skill) */}
        <View style={styles.summaryRow}>
          {/* Kartu 1: Total Mata Kuliah */}
          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconBox, { backgroundColor: THEME.colors.primaryLight }]}>
              <Feather name="book-open" size={18} color={THEME.colors.primary} />
            </View>
            <View style={styles.kpiTextCol}>
              <Text style={styles.kpiLabel}>Total Mata Kuliah</Text>
              <Text style={[styles.kpiValue, { color: THEME.colors.primary }]}>
                {totalCount} Mata Kuliah
              </Text>
            </View>
          </View>

          {/* Kartu 2: Jadwal Aman */}
          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconBox, { backgroundColor: THEME.colors.successLight }]}>
              <Feather name="check-circle" size={18} color={THEME.colors.success} />
            </View>
            <View style={styles.kpiTextCol}>
              <Text style={styles.kpiLabel}>Jadwal Aman</Text>
              <Text style={[styles.kpiValue, { color: THEME.colors.success }]}>
                {safeCount} Kelas
              </Text>
            </View>
          </View>

          {/* Kartu 3: Status Bentrok */}
          <View
            style={[
              styles.kpiCard,
              conflictCount > 0 ? styles.kpiCardDanger : styles.kpiCardSafe,
            ]}
          >
            <View
              style={[
                styles.kpiIconBox,
                {
                  backgroundColor:
                    conflictCount > 0 ? '#FEE2E2' : THEME.colors.successLight,
                },
              ]}
            >
              <Feather
                name={conflictCount > 0 ? 'alert-triangle' : 'shield'}
                size={18}
                color={conflictCount > 0 ? THEME.colors.danger : THEME.colors.success}
              />
            </View>
            <View style={styles.kpiTextCol}>
              <Text style={styles.kpiLabel}>Status Bentrok</Text>
              <Text
                style={[
                  styles.kpiValue,
                  { color: conflictCount > 0 ? THEME.colors.danger : THEME.colors.success },
                ]}
              >
                {conflictCount > 0 ? `${conflictCount} MK Terdeteksi` : '0 Bentrok'}
              </Text>
            </View>
          </View>
        </View>

        {/* Banner Peringatan Perubahan Jadwal */}
        <ConflictAlert
          pendingNotifications={pendingNotifications}
          conflicts={conflicts}
          onAcknowledge={onAcknowledge}
        />

        {/* Judul Seksi Tabel */}
        <Text style={styles.sectionTitle}>Daftar Jadwal Kuliah Semester Ini</Text>

        {/* Tabel Desktop Modern / Kartu Mobile */}
        {isDesktop ? (
          <View style={styles.tableCard}>
            <View style={styles.tableHeader}>
              <Text style={[styles.th, { width: '16%' }]}>Hari &amp; Waktu</Text>
              <Text style={[styles.th, { width: '28%' }]}>Mata Kuliah</Text>
              <Text style={[styles.th, { width: '17%' }]}>Ruang</Text>
              <Text style={[styles.th, { width: '39%' }]}>Status &amp; Aksi Pengganti</Text>
            </View>

            {sortedCourseIds.map((courseId) => {
              const course = COURSES[courseId];
              const currentSession = currentSessions[courseId];
              const conflictingIds = conflicts[courseId] || [];
              const conflictingPeers = conflictingIds.map((id) => COURSES[id]);
              const isConflict = conflictingPeers.length > 0;

              const slotKey = `${currentSession.day}-${currentSession.startTime}`;
              let showGroupHeader = false;
              if (isConflict && !shownConflictSlots.has(slotKey)) {
                shownConflictSlots.add(slotKey);
                showGroupHeader = true;
              }

              return (
                <ScheduleCard
                  key={courseId}
                  course={course}
                  currentSession={currentSession}
                  conflictingPeers={conflictingPeers}
                  allCurrentSessions={currentSessions}
                  isDesktop={true}
                  showConflictGroupHeader={showGroupHeader}
                  onRequestMove={handleRequestMove}
                />
              );
            })}
          </View>
        ) : (
          <View>
            {sortedCourseIds.map((courseId) => {
              const course = COURSES[courseId];
              const currentSession = currentSessions[courseId];
              const conflictingIds = conflicts[courseId] || [];
              const conflictingPeers = conflictingIds.map((id) => COURSES[id]);

              return (
                <ScheduleCard
                  key={courseId}
                  course={course}
                  currentSession={currentSession}
                  conflictingPeers={conflictingPeers}
                  allCurrentSessions={currentSessions}
                  isDesktop={false}
                  onRequestMove={handleRequestMove}
                />
              );
            })}
          </View>
        )}

        {/* Footer penanda data simulasi & reset skenario */}
        <View style={styles.footer}>
          <Text style={styles.footerNote}>
            Data contoh/simulasi untuk pengujian akademik (bukan data resmi SIAKAD UMM).
          </Text>
          <TouchableOpacity onPress={onReset} activeOpacity={0.7} style={styles.resetBtn}>
            <Feather name="refresh-cw" size={12} color={THEME.colors.textSecondary} />
            <Text style={styles.resetLink}>Ulangi skenario awal</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Dialog Konfirmasi Pindah Sesi */}
      <ConfirmationModal
        visible={Boolean(targetCourse && targetSession)}
        course={targetCourse}
        targetSession={targetSession}
        onCancel={handleCancelMove}
        onConfirm={handleConfirmMove}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    width: '100%',
    maxWidth: 1080,
    alignSelf: 'center',
    paddingTop: THEME.spacing.lg,
    paddingBottom: 48,
  },
  summaryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginHorizontal: THEME.spacing.lg,
    marginBottom: THEME.spacing.lg,
  },
  kpiCard: {
    flex: 1,
    minWidth: 210,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: THEME.colors.card,
    borderRadius: THEME.borderRadius.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    paddingVertical: 14,
    paddingHorizontal: 16,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  kpiCardDanger: {
    backgroundColor: THEME.colors.dangerRow,
    borderColor: THEME.colors.dangerBorder,
  },
  kpiCardSafe: {
    backgroundColor: '#F0FDF4',
    borderColor: THEME.colors.successBorder,
  },
  kpiIconBox: {
    width: 40,
    height: 40,
    borderRadius: THEME.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  kpiTextCol: {
    flex: 1,
  },
  kpiLabel: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    fontWeight: '500',
  },
  kpiValue: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    marginHorizontal: THEME.spacing.lg,
    marginBottom: THEME.spacing.md,
  },
  tableCard: {
    backgroundColor: THEME.colors.card,
    borderRadius: THEME.borderRadius.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginHorizontal: THEME.spacing.lg,
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: THEME.colors.surfaceSecondary,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  th: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.textSecondary,
  },
  footer: {
    marginTop: THEME.spacing.xl,
    marginHorizontal: THEME.spacing.lg,
    paddingTop: THEME.spacing.md,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  footerNote: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    flex: 1,
    minWidth: 220,
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  resetLink: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    textDecorationLine: 'underline',
    fontWeight: '600',
  },
});
