import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '../lib/supabase';
import { useTheme } from '../context/ThemeContext';

/**
 * Index (Entry Point): Gestisce il reindirizzamento iniziale.
 * Controlla se l'utente ha una sessione attiva su Supabase.
 */
export default function Index() {
  const router = useRouter();
  const { theme } = useTheme();

  useEffect(() => {
    // Piccolo delay per assicurarsi che il tema sia caricato e per evitare flash troppo rapidi
    const timer = setTimeout(() => {
      checkUser();
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  async function checkUser() {
    const { data: { session } } = await supabase.auth.getSession();

    if (session) {
      router.replace('/(tabs)/today');
    } else {
      router.replace('/(auth)/login');
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
