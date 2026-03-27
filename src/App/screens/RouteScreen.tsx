import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { RouteTracking } from '../RouteTracking';
import { colors, spacing, borderRadius, fontSize } from '../../styles/colors';

export const RouteScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>SafeHer</Text>
        <Text style={styles.subtitle}>Sua segurança em primeiro lugar</Text>
      </View>

      {/* Rastreamento de Trajeto */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Rastreamento de Trajeto</Text>
        <Text style={styles.sectionSubtitle}>
          Configure seu trajeto e seja alertada automaticamente em caso de desvio ou parada
        </Text>
        <RouteTracking />
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Você não está sozinha. Estamos juntas nessa luta.
        </Text>
        <Text style={styles.footerSmallText}>
          Em caso de emergência, ligue 190 ou 180
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.pink[50], padding: spacing.lg },
  header: { 
    marginBottom: spacing.lg, 
    padding: spacing.md, 
    backgroundColor: colors.pink[500], 
    borderRadius: borderRadius.lg 
  },
  title: { fontSize: fontSize['2xl'], fontWeight: '700', color: 'white' },
  subtitle: { fontSize: fontSize.sm, color: colors.pink[100], marginTop: 4 },
  section: { marginBottom: spacing.xl },
  sectionTitle: { fontSize: fontSize.xl, fontWeight: '700', color: colors.pink[600], marginBottom: spacing.sm },
  sectionSubtitle: { fontSize: fontSize.base, color: colors.gray[600], marginBottom: spacing.sm },
  footer: { 
    marginTop: spacing.xl, 
    padding: spacing.md, 
    backgroundColor: colors.pink[500], 
    borderRadius: borderRadius.lg, 
    alignItems: 'center' 
  },
  footerText: { fontSize: fontSize.sm, color: colors.pink[100], textAlign: 'center' },
  footerSmallText: { fontSize: fontSize.xs, color: colors.pink[200], marginTop: 4, textAlign: 'center' },
});