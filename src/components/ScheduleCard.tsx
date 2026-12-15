import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { THEME } from '../constants/theme';
import { Course, ClassSession } from '../types/schedule';
import { COURSES } from '../constants/courses';
import { formatSlot, formatTime, isOverlapping } from '../utils/scheduleLogic';

interface ScheduleCardProps {
  course: Course;
  currentSession: ClassSession;
  conflictingPeers?: Course[];
  allCurrentSessions: Record<number, ClassSession>;
  isDesktop: boolean;
  showConflictGroupHeader?: boolean;
  onRequestMove: (course: Course, targetSession: ClassSession) => void;
}

export const ScheduleCard: React.FC<ScheduleCardProps> = ({
  course,
  currentSession,
  conflictingPeers,
  allCurrentSessions,
  isDesktop,
  showConflictGroupHeader,
  onRequestMove,
}) => {
  const isConflict = Boolean(conflictingPeers && conflictingPeers.length > 0);

  // Daftar kelas paralel dosen yang sama selain kelas yang saat ini diambil
  const alternativeSessions = course.sessions.filter(
    (s) => s.classCode !== currentSession.classCode
  );

  const conflictPeersLabel = conflictingPeers?.map((p) => p.name).join(', ') || '';

  const renderAlternatives = () => (
    <View style={styles.alternativesBlock}>
      <Text style={styles.alternativesLabel}>Pilih Sesi Pengganti:</Text>
      {alternativeSessions.length === 0 ? (
        <Text style={styles.altEmptyText}>
          Belum ada sesi pengganti yang tersedia. Hubungi Program Studi.
        </Text>
      ) : (
        <View style={styles.alternativesList}>
          {alternativeSessions.map((session, idx) => {
            const collisionIds = Object.keys(allCurrentSessions)
              .map(Number)
              .filter(
                (otherId) =>
                  otherId !== course.id && isOverlapping(session, allCurrentSessions[otherId])
              );
            const willConflict = collisionIds.length > 0;
            const collidingNames = collisionIds.map((id) => COURSES[id]?.name).join(', ');

            return (
              <View key={idx} style={styles.altRow}>
                <View style={styles.altTextCol}>
                  <Text style={styles.altText}>
                    <Text style={styles.altClassBold}>Kelas {session.classCode}</Text> (
                    {formatSlot(session)}, {session.room})
                  </Text>
                  {willConflict && (
                    <Text style={styles.altConflictReason}>
                      Bentrok dengan {collidingNames}
                    </Text>
                  )}
                </View>

                <TouchableOpacity
                  style={[styles.moveBtn, willConflict && styles.moveBtnDisabled]}
                  disabled={willConflict}
                  onPress={() => onRequestMove(course, session)}
                  activeOpacity={0.75}
                  accessibilityRole="button"
                  accessibilityLabel={
                    willConflict
                      ? `Tidak bisa pindah, bentrok dengan ${collidingNames}`
                      : `Pindah sesi ke Kelas ${session.classCode}`
                  }
                >
                  <Text style={[styles.moveBtnText, willConflict && styles.moveBtnTextDisabled]}>
                    Pindah Sesi
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );

  // ===== TAMPILAN DESKTOP (TABEL 4 KOLOM MODERN SESUAI MOCKUP VERSI 2) =====
  if (isDesktop) {
    return (
      <View>
        {showConflictGroupHeader && isConflict && (
          <View style={styles.conflictGroupBar}>
            <View style={styles.conflictGroupPill}>
              <Feather name="alert-triangle" size={12} color="#FFFFFF" />
              <Text style={styles.conflictGroupPillText}>
                BENTROK JADWAL ({formatSlot(currentSession)})
              </Text>
            </View>
          </View>
        )}

        <View style={[styles.tableRow, isConflict && styles.tableRowConflict]}>
          {/* Kolom 1: Hari & Waktu */}
          <View style={styles.colTime}>
            <Text style={styles.dayText}>{currentSession.day}</Text>
            <Text style={styles.timeText}>
              {formatTime(currentSession.startTime)} – {formatTime(currentSession.endTime)}
            </Text>
          </View>

          {/* Kolom 2: Mata Kuliah */}
          <View style={styles.colCourse}>
            <Text style={styles.courseName}>{course.name}</Text>
            <Text style={styles.lecturerText}>
              {course.lecturer} · Kelas {currentSession.classCode}
            </Text>
          </View>

          {/* Kolom 3: Ruang */}
          <View style={styles.colRoom}>
            <Feather name="map-pin" size={13} color={THEME.colors.textSecondary} />
            <Text style={styles.roomText}>{currentSession.room}</Text>
          </View>

          {/* Kolom 4: Status & Aksi Pengganti */}
          <View style={styles.colStatus}>
            {isConflict ? (
              <View>
                <View style={styles.conflictTitleRow}>
                  <Feather name="alert-triangle" size={13} color={THEME.colors.danger} />
                  <Text style={styles.conflictStatusText}>
                    Bentrok dengan {conflictPeersLabel}
                  </Text>
                </View>
                {renderAlternatives()}
              </View>
            ) : (
              <View style={styles.safePill}>
                <Feather name="check" size={12} color={THEME.colors.success} />
                <Text style={styles.safePillText}>Aman</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    );
  }

  // ===== TAMPILAN MOBILE (< 720px: KARTU BERTUMPUK RESPONSIF) =====
  return (
    <View style={[styles.mobileCard, isConflict && styles.mobileCardConflict]}>
      {isConflict && (
        <View style={styles.mobileConflictBanner}>
          <Feather name="alert-triangle" size={12} color="#FFFFFF" />
          <Text style={styles.conflictGroupPillText}>
            BENTROK JADWAL ({formatSlot(currentSession)})
          </Text>
        </View>
      )}

      <View style={styles.mobileHeader}>
        <View>
          <Text style={styles.dayText}>{currentSession.day}</Text>
          <Text style={styles.timeText}>
            {formatTime(currentSession.startTime)} – {formatTime(currentSession.endTime)}
          </Text>
        </View>
        {isConflict ? (
          <View style={styles.mobileDangerBadge}>
            <Feather name="alert-triangle" size={12} color={THEME.colors.danger} />
            <Text style={styles.mobileDangerBadgeText}>BENTROK</Text>
          </View>
        ) : (
          <View style={styles.safePill}>
            <Feather name="check" size={12} color={THEME.colors.success} />
            <Text style={styles.safePillText}>Aman</Text>
          </View>
        )}
      </View>

      <Text style={styles.courseName}>{course.name}</Text>
      <Text style={styles.lecturerText}>
        {course.lecturer} · Kelas {currentSession.classCode}
      </Text>
      <View style={styles.mobileRoomRow}>
        <Feather name="map-pin" size={12} color={THEME.colors.textSecondary} />
        <Text style={styles.roomText}>{currentSession.room}</Text>
      </View>

      {isConflict && (
        <View style={styles.mobileConflictSection}>
          <Text style={styles.conflictStatusText}>
            ⚠ Bentrok dengan {conflictPeersLabel}
          </Text>
          {renderAlternatives()}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  // Desktop Table Row Styles
  conflictGroupBar: {
    backgroundColor: THEME.colors.dangerRow,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 6,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.dangerBorder,
    borderLeftWidth: 4,
    borderLeftColor: THEME.colors.danger,
  },
  conflictGroupPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: THEME.colors.danger,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: THEME.borderRadius.sm,
  },
  conflictGroupPillText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.borderLight,
    backgroundColor: THEME.colors.card,
  },
  tableRowConflict: {
    backgroundColor: THEME.colors.dangerRow,
    borderTopColor: '#FDE2E2',
    borderLeftWidth: 4,
    borderLeftColor: THEME.colors.danger,
  },
  colTime: {
    width: '16%',
    paddingRight: 10,
  },
  colCourse: {
    width: '28%',
    paddingRight: 12,
  },
  colRoom: {
    width: '17%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingRight: 10,
    paddingTop: 2,
  },
  colStatus: {
    width: '39%',
  },

  // Shared Typography & Badges
  dayText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  timeText: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  courseName: {
    fontSize: 14,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  lecturerText: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  roomText: {
    fontSize: 12.5,
    color: THEME.colors.textPrimary,
  },
  safePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: THEME.colors.successLight,
    borderWidth: 1,
    borderColor: THEME.colors.successBorder,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: THEME.borderRadius.full,
  },
  safePillText: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.colors.success,
  },
  conflictTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  conflictStatusText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: THEME.colors.danger,
  },

  // Alternative Sessions List
  alternativesBlock: {
    marginTop: 4,
  },
  alternativesLabel: {
    fontSize: 11.5,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
    marginBottom: 6,
  },
  alternativesList: {
    gap: 6,
  },
  altRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.borderRadius.md,
    paddingHorizontal: 10,
    paddingVertical: 7,
    gap: 8,
  },
  altTextCol: {
    flex: 1,
  },
  altText: {
    fontSize: 12,
    color: THEME.colors.textPrimary,
  },
  altClassBold: {
    fontWeight: '700',
  },
  altConflictReason: {
    fontSize: 11,
    color: THEME.colors.danger,
    marginTop: 2,
    fontWeight: '600',
  },
  altEmptyText: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    fontStyle: 'italic',
  },
  moveBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: THEME.colors.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: THEME.borderRadius.sm,
    minHeight: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moveBtnDisabled: {
    backgroundColor: THEME.colors.borderLight,
    borderColor: THEME.colors.borderLight,
  },
  moveBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.colors.textPrimary,
  },
  moveBtnTextDisabled: {
    color: THEME.colors.muted,
  },

  // Mobile Card Styles
  mobileCard: {
    backgroundColor: THEME.colors.card,
    borderRadius: THEME.borderRadius.lg,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: THEME.spacing.lg,
    marginHorizontal: THEME.spacing.lg,
    marginBottom: THEME.spacing.md,
  },
  mobileCardConflict: {
    backgroundColor: THEME.colors.dangerRow,
    borderColor: THEME.colors.dangerBorder,
    borderLeftWidth: 4,
    borderLeftColor: THEME.colors.danger,
  },
  mobileConflictBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: THEME.colors.danger,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: THEME.borderRadius.sm,
    marginBottom: 10,
  },
  mobileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  mobileDangerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: THEME.borderRadius.full,
  },
  mobileDangerBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.danger,
  },
  mobileRoomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 4,
  },
  mobileConflictSection: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.dangerBorder,
  },
});
