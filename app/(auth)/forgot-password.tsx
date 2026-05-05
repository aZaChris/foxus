import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { supabase } from '../../lib/supabase';
import { router } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Feather } from '@expo/vector-icons';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { theme } = useTheme();

  async function handleResetPassword() {
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      Alert.alert('Error', 'Please enter your email address.');
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
      redirectTo: 'focusflow://reset-password', // Update this based on your deep linking setup
    });

    if (error) {
      Alert.alert('Error', error.message);
    } else {
      Alert.alert('Success', 'If an account exists for this email, you will receive a password reset link.');
      router.back();
    }
    setLoading(false);
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={() => router.back()}
      >
        <Feather name="arrow-left" size={24} color={theme.colors.text} />
      </TouchableOpacity>

      <Text style={[styles.title, { color: theme.colors.text, fontFamily: theme.typography.sans }]}>
        Reset Password
      </Text>
      
      <Text style={[styles.subtitle, { color: theme.colors.textMuted, fontFamily: theme.typography.sans }]}>
        Enter your email and we'll send you a link to reset your password.
      </Text>

      <Input
        label="Email Address"
        value={email}
        onChangeText={setEmail}
        placeholder="your@email.com"
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <Button
        title="Send Reset Link"
        onPress={handleResetPassword}
        loading={loading}
        style={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 32,
    lineHeight: 24,
  },
  button: {
    marginTop: 16,
  },
});
