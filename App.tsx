import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  Platform,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { registerRootComponent } from 'expo';
import { THEME } from './src/constants/theme';
import { useSchedule } from './src/hooks/useSchedule';
import { Header } from './src/components/Header';
import { Toast } from './src/components/Toast';
import { ScheduleScreen } from './src/screens/ScheduleScreen';
import { HistoryScreen } from './src/screens/HistoryScreen';

export default function App() {
  const {
    state,
    isLoading,
    activeTab,
    setActiveTab,
    conflicts,
    pendingNotifications,
    isScenarioTriggered,
    toastMessage,
    hideToast,
    acknowledgeNotifications,
    simulateBAAChange,
    moveToSession,
    resetDemo,
  } = useSchedule();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={THEME.colors.maroon} />
        <Text style={styles.loadingText}>Memuat portal jadwal akademik...</Text>
      </View>
    );
  }

  const unreadCount = pendingNotifications.length;
  const totalLogsCount = state.logs.length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={THEME.colors.card} />

      {/* In-App Toast Alert */}
      <Toast message={toastMessage} onHide={hideToast} />

      {/* Header Aplikasi */}
      <Header
        unreadCount={unreadCount}
        onPressNotifications={() => setActiveTab('riwayat')}
      />

      {/* Tab Navigasi Utama */}
      <View style={styles.tabBarWrapper}>
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'jadwal' && styles.tabButtonActive]}
            onPress={() => setActiveTab('jadwal')}
            activeOpacity={0.75}
            accessibilityRole="tab"
          >
            <Feather
              name="calendar"
              size={14}
              color={activeTab === 'jadwal' ? '#FFFFFF' : THEME.colors.textSecondary}
            />
            <Text
              style={[styles.tabButtonText, activeTab === 'jadwal' && styles.tabButtonTextActive]}
            >
              Jadwal Kuliah
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'riwayat' && styles.tabButtonActive]}
            onPress={() => setActiveTab('riwayat')}
            activeOpacity={0.75}
            accessibilityRole="tab"
          >
            <Feather
              name="clock"
              size={14}
              color={activeTab === 'riwayat' ? '#FFFFFF' : THEME.colors.textSecondary}
            />
            <Text
              style={[
                styles.tabButtonText,
                activeTab === 'riwayat' && styles.tabButtonTextActive,
              ]}
            >
              Riwayat Perubahan{totalLogsCount > 0 ? ` (${totalLogsCount})` : ''}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Tampilan Layar Sesuai Tab Aktif */}
      <View style={styles.screenContainer}>
        {activeTab === 'jadwal' ? (
          <ScheduleScreen
            currentSessions={state.currentSessions}
            conflicts={conflicts}
            pendingNotifications={pendingNotifications}
            isScenarioTriggered={isScenarioTriggered}
            onSimulate={simulateBAAChange}
            onReset={resetDemo}
            onAcknowledge={acknowledgeNotifications}
            onMoveSession={moveToSession}
          />
        ) : (
          <HistoryScreen logs={state.logs} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: THEME.colors.background,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: THEME.colors.textSecondary,
  },
  tabBarWrapper: {
    backgroundColor: THEME.colors.card,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  tabContainer: {
    width: '100%',
    maxWidth: 1080,
    alignSelf: 'center',
    flexDirection: 'row',
    paddingHorizontal: THEME.spacing.lg,
    paddingVertical: 10,
    gap: 8,
  },
  tabButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: THEME.borderRadius.md,
    backgroundColor: 'transparent',
  },
  tabButtonActive: {
    backgroundColor: THEME.colors.maroon,
  },
  tabButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
  },
  tabButtonTextActive: {
    color: '#FFFFFF',
  },
  screenContainer: {
    flex: 1,
  },
});

registerRootComponent(App);
