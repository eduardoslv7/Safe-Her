import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '../styles/colors';

interface SafetyTip {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
}

const safetyTips: SafetyTip[] = [
  {
    id: '1',
    icon: '👥',
    title: 'Compartilhe sua localização',
    description: 'Sempre informe amigos ou familiares sobre seus planos e localização.',
    color: colors.blue[500],
  },
  {
    id: '2',
    icon: '🌙',
    title: 'Evite locais isolados',
    description: 'Prefira ruas movimentadas e bem iluminadas, especialmente à noite.',
    color: colors.purple[500],
  },
  {
    id: '3',
    icon: '📱',
    title: 'Mantenha o celular carregado',
    description: 'Sempre saia com bateria suficiente para emergências.',
    color: colors.green[500],
  },
  {
    id: '4',
    icon: '🚗',
    title: 'Confie nos seus instintos',
    description: 'Se algo não parece certo, procure ajuda imediatamente.',
    color: colors.orange[500],
  },
  {
    id: '5',
    icon: '👀',
    title: 'Fique atenta ao redor',
    description: 'Evite usar fones de ouvido e mantenha atenção no ambiente.',
    color: colors.pink[500],
  },
  {
    id: '6',
    icon: '🚨',
    title: 'Tenha contatos de emergência',
    description: 'Configure seus contatos de confiança no aplicativo.',
    color: colors.red[500],
  },
];

export const SafetyTips: React.FC = () => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Dicas de Segurança</Text>
        <Text style={styles.subtitle}>
          Mantenha-se segura seguindo essas orientações
        </Text>
      </View>

      <View style={styles.tipsContainer}>
        {safetyTips.map((tip, index) => (
          <View
            key={tip.id}
            style={[
              styles.tipCard,
              index === safetyTips.length - 1 && styles.lastCard,
            ]}
          >
            <View style={[styles.iconContainer, { backgroundColor: tip.color + '20' }]}>
              <Text style={styles.icon}>{tip.icon}</Text>
            </View>
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>{tip.title}</Text>
              <Text style={styles.tipDescription}>{tip.description}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <View style={styles.emergencyBox}>
          <Text style={styles.emergencyTitle}>🚨 Em caso de emergência</Text>
          <Text style={styles.emergencyText}>
            Ligue 190 (Polícia) ou 180 (Central de Atendimento à Mulher)
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSize.sm,
    color: colors.gray[600],
    lineHeight: 20,
  },
  tipsContainer: {
    paddingHorizontal: spacing.lg,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lastCard: {
    marginBottom: spacing.lg,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  icon: {
    fontSize: 24,
  },
  tipContent: {
    flex: 1,
    justifyContent: 'center',
  },
  tipTitle: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  tipDescription: {
    fontSize: fontSize.sm,
    color: colors.gray[600],
    lineHeight: 20,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  emergencyBox: {
    backgroundColor: colors.red[50],
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.red[200],
    padding: spacing.lg,
  },
  emergencyTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.red[700],
    marginBottom: spacing.sm,
  },
  emergencyText: {
    fontSize: fontSize.sm,
    color: colors.red[600],
    lineHeight: 20,
  },
});
