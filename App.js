import React, { useState } from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';

import { AppProvider, useApp } from './src/context/AppContext';
import SplashScreen from './src/screens/SplashScreen';
import HomeScreen from './src/screens/HomeScreen';
import PrivateScreen from './src/screens/PrivateScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import GoogleScreen from './src/screens/GoogleScreen';

const Tab = createBottomTabNavigator();

// Tab icon component
const TabIcon = ({ shape, color, size }) => {
  if (shape === 'music') return (
    <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <View style={{ width: size * 0.75, height: size * 0.75, borderRadius: size * 0.375, backgroundColor: color, opacity: 0.85 }} />
    </View>
  );
  if (shape === 'lock') return (
    <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <View style={{ width: size * 0.5, height: size * 0.45, borderRadius: 3, borderWidth: 2, borderColor: color, marginTop: size * 0.25 }} />
      <View style={{ width: size * 0.3, height: size * 0.3, borderRadius: size * 0.15, borderWidth: 2, borderColor: color, marginBottom: -size * 0.2 }} />
    </View>
  );
  if (shape === 'globe') return (
    <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <View style={{ width: size * 0.7, height: size * 0.7, borderRadius: size * 0.35, borderWidth: 2, borderColor: color }} />
    </View>
  );
  if (shape === 'gear') return (
    <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <View style={{ width: size * 0.6, height: size * 0.6, borderRadius: 4, borderWidth: 2, borderColor: color, transform: [{ rotate: '45deg' }] }} />
    </View>
  );
  return null;
};

// Header component
function AppHeader({ colors }) {
  return (
    <LinearGradient
      colors={[colors.accent, colors.accent2 + 'ee']}
      start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
      style={styles.header}
    >
      {/* Logo */}
      <View style={styles.headerLeft}>
        <View style={styles.headerLogoCircle}>
          <View style={styles.headerLogoDot} />
          <View style={styles.headerLogoDotSmall} />
        </View>
        <Text style={styles.headerTitle}>VIPulse</Text>
      </View>

      {/* Status badge */}
      <View style={styles.headerBadge}>
        <View style={styles.liveIndicator} />
        <Text style={styles.headerBadgeText}>LIVE</Text>
      </View>
    </LinearGradient>
  );
}

// Inner app (after splash)
function InnerApp() {
  const { colors, isDarkMode } = useApp();

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={colors.accent}
        translucent={false}
      />
      <AppHeader colors={colors} />

      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: colors.tabBar,
              borderTopColor: colors.border,
              borderTopWidth: 1,
              paddingTop: 6,
              paddingBottom: 10,
              height: 64,
              elevation: 20,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: -4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
            },
            tabBarActiveTintColor: colors.accent,
            tabBarInactiveTintColor: colors.textSub,
            tabBarLabelStyle: { fontSize: 10, fontWeight: '700', marginTop: 2 },
          }}
        >
          <Tab.Screen
            name="Media"
            component={HomeScreen}
            options={{
              tabBarIcon: ({ color, size }) => <TabIcon shape="music" color={color} size={size} />,
              tabBarLabel: '🎵 Media',
            }}
          />
          <Tab.Screen
            name="Private"
            component={PrivateScreen}
            options={{
              tabBarIcon: ({ color, size }) => <TabIcon shape="lock" color={color} size={size} />,
              tabBarLabel: '🔐 Private',
            }}
          />
          <Tab.Screen
            name="Browser"
            component={GoogleScreen}
            options={{
              tabBarIcon: ({ color, size }) => <TabIcon shape="globe" color={color} size={size} />,
              tabBarLabel: '🌐 Browser',
            }}
          />
          <Tab.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              tabBarIcon: ({ color, size }) => <TabIcon shape="gear" color={color} size={size} />,
              tabBarLabel: '⚙️ Settings',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </View>
  );
}

// Root app with splash gate
export default function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppProvider>
          {!splashDone ? (
            <SplashScreen onFinish={() => setSplashDone(true)} />
          ) : (
            <SafeAreaView style={{ flex: 1, backgroundColor: '#070714' }} edges={['top', 'left', 'right']}>
              <InnerApp />
            </SafeAreaView>
          )}
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 13,
    elevation: 10,
    shadowColor: '#7c3aed',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerLogoCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  headerLogoDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#fff',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  headerLogoDotSmall: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#06b6d4',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 3,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  headerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 5,
  },
  liveIndicator: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#4ade80',
  },
  headerBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
  },
});
