import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Feather } from '@expo/vector-icons';

export default function HomeScreen() {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.welcome, { color: theme.colors.textMuted, fontFamily: theme.typography.sans }]}>
            Welcome back,
          </Text>
          <Text style={[styles.title, { color: theme.colors.text, fontFamily: theme.typography.sans }]}>
            Boilerplate Demo
          </Text>
        </View>
        <Button 
          variant="outline"
          onPress={toggleTheme}
          title={isDark ? "Light Mode" : "Dark Mode"}
          style={styles.themeToggle}
        />
      </View>

      <View style={styles.content}>
        <Card style={styles.card}>
          <View style={[styles.iconContainer, { backgroundColor: theme.colors.primaryDim }]}>
            <Feather name="star" size={24} color={theme.colors.primary} />
          </View>
          <Text style={[styles.cardTitle, { color: theme.colors.text, fontFamily: theme.typography.sans }]}>
            UI Components
          </Text>
          <Text style={[styles.cardBody, { color: theme.colors.textMuted, fontFamily: theme.typography.sans }]}>
            This screen demonstrates the themed components. Try switching the theme above!
          </Text>
          <Button title="Learn More" variant="primary" style={styles.cardButton} />
        </Card>

        <View style={styles.row}>
          <Card style={[styles.halfCard, { marginRight: 8 }]}>
            <Feather name="zap" size={20} color={theme.colors.primary} />
            <Text style={[styles.smallTitle, { color: theme.colors.text, fontFamily: theme.typography.sans }]}>
              Fast Setup
            </Text>
          </Card>
          <Card style={[styles.halfCard, { marginLeft: 8 }]}>
            <Feather name="shield" size={20} color={theme.colors.primary} />
            <Text style={[styles.smallTitle, { color: theme.colors.text, fontFamily: theme.typography.sans }]}>
              Secure Auth
            </Text>
          </Card>
        </View>

        <Card style={styles.card}>
          <Text style={[styles.cardTitle, { color: theme.colors.text, fontFamily: theme.typography.sans }]}>
            Ready to Build?
          </Text>
          <Text style={[styles.cardBody, { color: theme.colors.textMuted, fontFamily: theme.typography.sans }]}>
            Start adding your features by modifying the (tabs) directory.
          </Text>
        </Card>
      </View>
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 80,
    paddingHorizontal: 24,
    paddingBottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  welcome: {
    fontSize: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  themeToggle: {
    minHeight: 40,
    paddingHorizontal: 12,
  },
  content: {
    padding: 24,
  },
  card: {
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardBody: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
  },
  cardButton: {
    minHeight: 48,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  halfCard: {
    flex: 1,
    padding: 16,
    alignItems: 'flex-start',
  },
  smallTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 8,
  },
});
