import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { supabase } from '../../lib/supabase';
import { router } from 'expo-router';
import { requestNotificationPermissions } from '../../lib/notifications';

export default function SettingsScreen() {
  const { theme, isDark, toggleTheme } = useTheme();
  const [notifications, setNotifications] = React.useState(false);
  const [user, setUser] = React.useState<any>(null);

  React.useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data.user) setUser(data.user);
    };
    fetchUser();
  }, []);

  const toggleNotifications = async (value: boolean) => {
    if (value) {
      const granted = await requestNotificationPermissions();
      if (!granted) {
        Alert.alert("Permission Denied", "Please enable notifications in your device settings.");
        setNotifications(false);
        return;
      }
    }
    setNotifications(value);
  };

  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      { 
        text: "Sign Out", 
        style: "destructive",
        onPress: async () => {
          const { error } = await supabase.auth.signOut();
          if (!error) router.replace('/(auth)/login');
        }
      }
    ]);
  };

  const SettingItem = ({ icon, title, subtitle, onPress, rightElement, color = theme.colors.text }: any) => (
    <TouchableOpacity style={[styles.settingItem, { borderBottomColor: theme.colors.border }]} onPress={onPress} disabled={!onPress} activeOpacity={0.7}>
      <View style={styles.settingLeft}>
        <View style={[styles.iconWrapper, { backgroundColor: theme.colors.primaryDim }]}>
          <Feather name={icon} size={20} color={theme.colors.primary} />
        </View>
        <View>
          <Text style={[styles.settingTitle, { color, fontFamily: theme.typography.sans }]}>{title}</Text>
          {subtitle && <Text style={[styles.settingSubtitle, { color: theme.colors.textMuted, fontFamily: theme.typography.sans }]}>{subtitle}</Text>}
        </View>
      </View>
      {rightElement || (onPress && <Feather name="chevron-right" size={20} color={theme.colors.textMuted} />)}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text, fontFamily: theme.typography.sans }]}>Settings</Text>
      </View>

      <View style={[styles.profileCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
        <View style={[styles.avatarCircle, { backgroundColor: theme.colors.primary }]}>
          <Text style={[styles.avatarText, { color: theme.colors.background }]}>{user?.email ? user.email.charAt(0).toUpperCase() : 'U'}</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={[styles.userName, { color: theme.colors.text, fontFamily: theme.typography.sans }]}>
            {user?.email ? 'App User' : 'Guest'}
          </Text>
          <Text style={[styles.userEmail, { color: theme.colors.textMuted }]}>{user?.email || 'Not logged in'}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionLabel, { color: theme.colors.textMuted }]}>Appearance</Text>
        <View style={[styles.group, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
          <SettingItem 
            icon={isDark ? "moon" : "sun"} 
            title="Dark Mode" 
            subtitle="Switch between light and dark themes"
            rightElement={
              <Switch 
                value={isDark} 
                onValueChange={toggleTheme} 
                trackColor={{ false: theme.colors.border, true: theme.colors.primaryDim }} 
                thumbColor={isDark ? theme.colors.primary : theme.colors.textMuted}
              />
            }
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionLabel, { color: theme.colors.textMuted }]}>Preferences</Text>
        <View style={[styles.group, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
          <SettingItem 
            icon="bell" 
            title="Notifications" 
            subtitle="Manage your push notifications"
            rightElement={
              <Switch 
                value={notifications} 
                onValueChange={toggleNotifications} 
                trackColor={{ false: theme.colors.border, true: theme.colors.primaryDim }} 
                thumbColor={notifications ? theme.colors.primary : theme.colors.textMuted}
              />
            }
          />
          <SettingItem 
            icon="log-out" 
            title="Sign Out" 
            color={theme.colors.error} 
            onPress={handleLogout}
          />
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={[styles.version, { color: theme.colors.textMuted, fontFamily: theme.typography.sans }]}>
          Boilerplate Version 1.0.0
        </Text>
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingTop: 80, paddingHorizontal: 24, paddingBottom: 24 },
  title: { fontSize: 32, fontWeight: 'bold' },
  profileCard: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, padding: 20, borderRadius: 24, borderWidth: 1, marginBottom: 30 },
  avatarCircle: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 24, fontWeight: 'bold' },
  profileInfo: { marginLeft: 15, flex: 1 },
  userName: { fontSize: 18, fontWeight: 'bold' },
  userEmail: { fontSize: 14 },
  section: { marginBottom: 25 },
  sectionLabel: { fontSize: 12, fontWeight: 'bold', letterSpacing: 1, textTransform: 'uppercase', marginLeft: 30, marginBottom: 10 },
  group: { marginHorizontal: 20, borderRadius: 20, borderWidth: 1, overflow: 'hidden' },
  settingItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 18, borderBottomWidth: 1 },
  settingLeft: { flexDirection: 'row', alignItems: 'center' },
  iconWrapper: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  settingTitle: { fontSize: 16, fontWeight: '600' },
  settingSubtitle: { fontSize: 12, marginTop: 2 },
  footer: { alignItems: 'center', marginTop: 20 },
  version: { fontSize: 12 },
});
