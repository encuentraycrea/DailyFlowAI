import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { colors } from '../theme/colors';

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.greeting}>
        👋 Buenos días, Jorge
      </Text>

      <Text style={styles.title}>
        DailyFlow AI
      </Text>

      <Text style={styles.subtitle}>
        Organiza • Piensa • Ejecuta
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          🎯 Misión del día
        </Text>

        <Text style={styles.cardText}>
          Construir el Mission Control
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 24,
    justifyContent: 'center',
  },

  greeting: {
    color: colors.textSecondary,
    fontSize: 18,
    marginBottom: 8,
  },

  title: {
    color: colors.text,
    fontSize: 36,
    fontWeight: '700',
  },

  subtitle: {
    color: colors.primary,
    fontSize: 18,
    marginBottom: 40,
  },

  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 20,
  },

  cardTitle: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },

  cardText: {
    color: colors.text,
    fontSize: 16,
  },

});