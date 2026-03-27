import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafetyMap } from '../SafetyMap';
import { colors, spacing, borderRadius, fontSize } from '../../styles/colors';

export const MapScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>SafeHer</Text>
        <Text style={styles.subtitle}>Sua segurança em primeiro lugar</Text>
      </View>

      {/* Mapa de Segurança */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mapa de Segurança</Text>
        <Text style={styles.sectionSubtitle}>
          Visualize áreas seguras e locais com relatos de perigo
        </Text>
        <SafetyMap />
      </View>

      {/* Relatar Ocorrência */}
      <View style={styles.reportSection}>
        <Text style={styles.reportTitle}>Relatar Ocorrência</Text>
        <Text style={styles.reportSubtitle}>
          Ajude outras mulheres compartilhando informações sobre locais perigosos
        </Text>
        <TouchableOpacity style={styles.reportButton}>
          <Text style={styles.reportButtonText}>Adicionar Relato</Text>
        </TouchableOpacity>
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
  reportSection: { 
    backgroundColor: colors.white, 
    borderRadius: borderRadius.lg, 
    padding: spacing.md, 
    shadowColor: colors.black, 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 4, 
    elevation: 3,
    marginBottom: spacing.xl,
  },
  reportTitle: { fontSize: fontSize.xl, fontWeight: '700', color: colors.pink[600], marginBottom: spacing.sm },
  reportSubtitle: { fontSize: fontSize.sm, color: colors.gray[600], marginBottom: spacing.md },
  reportButton: {
    width: '100%',
    backgroundColor: colors.pink[500],
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  reportButtonText: { color: 'white', fontWeight: '700', fontSize: fontSize.base },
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