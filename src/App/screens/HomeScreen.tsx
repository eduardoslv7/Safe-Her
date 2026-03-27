import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { EmergencyButton } from '../EmergencyButton';
import { SafetyTips } from '../SafetyTips';
import { colors, spacing, borderRadius, fontSize } from '../../styles/colors';

export const HomeScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>SafeHer</Text>
          <Text style={styles.subtitle}>Sua segurança em primeiro lugar</Text>
        </View>
      </View>

      {/* Central de Emergência */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Central de Emergência</Text>
        <Text style={styles.sectionSubtitle}>Em caso de perigo, pressione o botão SOS</Text>
        <EmergencyButton />
      </View>

      {/* Dicas de Segurança */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Dicas de Segurança</Text>
        <SafetyTips />
      </View>

      {/* Estatísticas */}
      <View style={styles.statsCard}>
        <Text style={styles.sectionTitle}>Estatísticas e Recursos</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>180</Text>
            <Text style={styles.statLabel}>Central da Mulher</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>24/7</Text>
            <Text style={styles.statLabel}>Monitoramento</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>100%</Text>
            <Text style={styles.statLabel}>Gratuito</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.pink[50], padding: spacing.lg },
  header: { marginBottom: spacing.lg },
  title: { fontSize: fontSize['2xl'], fontWeight: '700', color: colors.pink[600] },
  subtitle: { fontSize: fontSize.base, color: colors.gray[600] },
  section: { marginBottom: spacing.xl },
  sectionTitle: { fontSize: fontSize.xl, fontWeight: '700', color: colors.pink[600], marginBottom: spacing.sm },
  sectionSubtitle: { fontSize: fontSize.base, color: colors.gray[600], marginBottom: spacing.sm },
  statsCard: { backgroundColor: colors.white, borderRadius: borderRadius.lg, padding: spacing.md, marginBottom: spacing.xl },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { flex: 1, alignItems: 'center', padding: spacing.md },
  statNumber: { fontSize: fontSize['2xl'], fontWeight: '700', color: colors.pink[600], marginBottom: spacing.xs },
  statLabel: { fontSize: fontSize.sm, color: colors.gray[600] },
});