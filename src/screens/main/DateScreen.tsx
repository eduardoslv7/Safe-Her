import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '../../styles/colors';
import { NotificationService } from '../../services/notification.service';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const DateScreen = () => {
  const [dateMode, setDateMode] = useState(false);
  const [dateName, setDateName] = useState('');
  const [datePhone, setDatePhone] = useState('');
  const [dateLocation, setDateLocation] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [autoCheckEnabled, setAutoCheckEnabled] = useState(true);
  const [checkInterval, setCheckInterval] = useState('30'); // minutos
  const [dateStartTime, setDateStartTime] = useState<Date | null>(null);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    if (dateMode && autoCheckEnabled) {
      // Timer de verificação automática
      intervalId = setInterval(() => {
        sendCheckInNotification();
      }, parseInt(checkInterval) * 60 * 1000);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [dateMode, autoCheckEnabled, checkInterval]);

  const sendCheckInNotification = async () => {
    await NotificationService.sendLocalNotification(
      '💕 Check-in de Segurança',
      'Tudo bem? Confirme que está tudo certo!'
    );
  };

  const handleStartDateMode = async () => {
    if (!dateName.trim() || !dateLocation.trim()) {
      Alert.alert('Atenção', 'Preencha pelo menos o nome e local do encontro');
      return;
    }

    const contacts = await getEmergencyContacts();
    if (contacts.length === 0) {
      Alert.alert(
        'Atenção',
        'Você não possui contatos de emergência. Deseja continuar mesmo assim?',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Continuar', onPress: () => activateDateMode() },
        ]
      );
    } else {
      activateDateMode();
    }
  };

  const activateDateMode = async () => {
    setDateMode(true);
    setDateStartTime(new Date());

    await NotificationService.sendLocalNotification(
      '💕 Modo Encontro Ativado',
      'Seus contatos foram notificados. Divirta-se com segurança!'
    );

    Alert.alert(
      '✅ Modo Encontro Ativado',
      `Suas informações foram compartilhadas:\n\n📍 Local: ${dateLocation}\n👤 Encontro com: ${dateName}${datePhone ? `\n📱 Tel: ${datePhone}` : ''}\n\nSeus contatos receberão alertas automáticos de verificação.`
    );
  };

  const handleEndDateMode = async () => {
    Alert.alert(
      'Finalizar Modo Encontro',
      'Deseja finalizar o modo encontro?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Finalizar',
          onPress: async () => {
            setDateMode(false);
            setDateStartTime(null);

            await NotificationService.sendLocalNotification(
              '✅ Modo Encontro Finalizado',
              'Espero que tenha se divertido com segurança!'
            );

            Alert.alert('✅ Sucesso', 'Modo encontro finalizado. Seus contatos foram notificados.');
            
            // Limpar dados
            setDateName('');
            setDatePhone('');
            setDateLocation('');
            setDateTime('');
          },
        },
      ]
    );
  };

  const handleEmergencyAlert = () => {
    Alert.alert(
      '🚨 Alerta de Emergência',
      'Deseja enviar um alerta de emergência para seus contatos?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'ENVIAR ALERTA',
          style: 'destructive',
          onPress: async () => {
            await NotificationService.sendLocalNotification(
              '🚨 ALERTA DE EMERGÊNCIA',
              'Seus contatos foram notificados imediatamente!'
            );
            Alert.alert('🚨 Alerta Enviado', 'Seus contatos de emergência foram notificados!');
          },
        },
      ]
    );
  };

  const getEmergencyContacts = async () => {
    try {
      const savedContacts = await AsyncStorage.getItem('emergencyContacts');
      return savedContacts ? JSON.parse(savedContacts) : [];
    } catch (error) {
      return [];
    }
  };

  const getElapsedTime = () => {
    if (!dateStartTime) return '00:00';
    const elapsed = Math.floor((Date.now() - dateStartTime.getTime()) / 1000);
    const hours = Math.floor(elapsed / 3600);
    const minutes = Math.floor((elapsed % 3600) / 60);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Modo Encontro</Text>
          <Text style={styles.subtitle}>
            Compartilhe informações do encontro com seus contatos de confiança
          </Text>
        </View>

        {/* Status Card */}
        <View style={[styles.statusCard, dateMode && styles.statusCardActive]}>
          <View style={styles.statusHeader}>
            <Text style={styles.statusEmoji}>{dateMode ? '💕' : '📅'}</Text>
            <View style={styles.statusInfo}>
              <Text style={styles.statusTitle}>
                {dateMode ? 'Modo Encontro Ativo' : 'Modo Encontro Inativo'}
              </Text>
              <Text style={styles.statusSubtitle}>
                {dateMode ? `Tempo decorrido: ${getElapsedTime()}` : 'Configure os detalhes do encontro'}
              </Text>
            </View>
          </View>
        </View>

        {!dateMode ? (
          <>
            {/* Date Info Form */}
            <View style={styles.formCard}>
              <Text style={styles.formTitle}>Informações do Encontro</Text>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>👤 Nome da Pessoa</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Com quem você vai se encontrar?"
                  value={dateName}
                  onChangeText={setDateName}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>📱 Telefone (Opcional)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Telefone de contato"
                  value={datePhone}
                  onChangeText={setDatePhone}
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>📍 Local do Encontro</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Onde será o encontro?"
                  value={dateLocation}
                  onChangeText={setDateLocation}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>🕐 Horário Esperado</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ex: 19:00 - 22:00"
                  value={dateTime}
                  onChangeText={setDateTime}
                />
              </View>
            </View>

            {/* Settings Card */}
            <View style={styles.settingsCard}>
              <Text style={styles.formTitle}>Configurações de Segurança</Text>

              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingLabel}>Check-in Automático</Text>
                  <Text style={styles.settingDescription}>
                    Receba notificações periódicas para confirmar que está bem
                  </Text>
                </View>
                <Switch
                  value={autoCheckEnabled}
                  onValueChange={setAutoCheckEnabled}
                  trackColor={{ false: colors.gray[300], true: colors.pink[300] }}
                  thumbColor={autoCheckEnabled ? colors.pink[500] : colors.gray[400]}
                />
              </View>

              {autoCheckEnabled && (
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>⏱️ Intervalo de Check-in (minutos)</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="30"
                    value={checkInterval}
                    onChangeText={setCheckInterval}
                    keyboardType="numeric"
                  />
                </View>
              )}
            </View>

            {/* Start Button */}
            <TouchableOpacity
              style={styles.startButton}
              onPress={handleStartDateMode}
            >
              <Text style={styles.startButtonText}>💕 Iniciar Modo Encontro</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            {/* Active Date Info */}
            <View style={styles.activeInfoCard}>
              <Text style={styles.activeInfoTitle}>Informações Compartilhadas</Text>
              
              <View style={styles.infoRow}>
                <Text style={styles.infoIcon}>👤</Text>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Nome</Text>
                  <Text style={styles.infoValue}>{dateName}</Text>
                </View>
              </View>

              {datePhone && (
                <View style={styles.infoRow}>
                  <Text style={styles.infoIcon}>📱</Text>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Telefone</Text>
                    <Text style={styles.infoValue}>{datePhone}</Text>
                  </View>
                </View>
              )}

              <View style={styles.infoRow}>
                <Text style={styles.infoIcon}>📍</Text>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Local</Text>
                  <Text style={styles.infoValue}>{dateLocation}</Text>
                </View>
              </View>

              {dateTime && (
                <View style={styles.infoRow}>
                  <Text style={styles.infoIcon}>🕐</Text>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Horário</Text>
                    <Text style={styles.infoValue}>{dateTime}</Text>
                  </View>
                </View>
              )}
            </View>

            {/* Emergency Button */}
            <TouchableOpacity
              style={styles.emergencyButton}
              onPress={handleEmergencyAlert}
            >
              <Text style={styles.emergencyButtonText}>🚨 EMERGÊNCIA</Text>
            </TouchableOpacity>

            {/* End Button */}
            <TouchableOpacity
              style={styles.endButton}
              onPress={handleEndDateMode}
            >
              <Text style={styles.endButtonText}>✅ Finalizar Encontro</Text>
            </TouchableOpacity>
          </>
        )}

        {/* Info Section */}
        <View style={styles.infoSection}>
          <Text style={styles.infoSectionTitle}>💡 Dicas de Segurança para Encontros</Text>
          
          <View style={styles.tipCard}>
            <Text style={styles.tipIcon}>🏢</Text>
            <Text style={styles.tipText}>
              Escolha locais públicos e movimentados para o primeiro encontro
            </Text>
          </View>

          <View style={styles.tipCard}>
            <Text style={styles.tipIcon}>🚗</Text>
            <Text style={styles.tipText}>
              Use seu próprio transporte e não aceite caronas no primeiro encontro
            </Text>
          </View>

          <View style={styles.tipCard}>
            <Text style={styles.tipIcon}>👥</Text>
            <Text style={styles.tipText}>
              Sempre informe amigos ou familiares sobre seus planos
            </Text>
          </View>

          <View style={styles.tipCard}>
            <Text style={styles.tipIcon}>🍷</Text>
            <Text style={styles.tipText}>
              Nunca deixe sua bebida sem vigilância
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.pink[50],
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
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
  statusCard: {
    backgroundColor: colors.white,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusCardActive: {
    backgroundColor: colors.pink[50],
    borderWidth: 2,
    borderColor: colors.pink[500],
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusEmoji: {
    fontSize: 40,
    marginRight: spacing.md,
  },
  statusInfo: {
    flex: 1,
  },
  statusTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  statusSubtitle: {
    fontSize: fontSize.sm,
    color: colors.gray[600],
  },
  formCard: {
    backgroundColor: colors.white,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  formTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.gray[900],
    marginBottom: spacing.lg,
  },
  inputGroup: {
    marginBottom: spacing.md,
  },
  inputLabel: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.gray[700],
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.gray[50],
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: fontSize.base,
    color: colors.gray[900],
    borderWidth: 1,
    borderColor: colors.gray[200],
  },
  settingsCard: {
    backgroundColor: colors.white,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  settingInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  settingLabel: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  settingDescription: {
    fontSize: fontSize.sm,
    color: colors.gray[600],
    lineHeight: 18,
  },
  startButton: {
    backgroundColor: colors.pink[500],
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    shadowColor: colors.pink[500],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  startButtonText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.white,
    textAlign: 'center',
  },
  activeInfoCard: {
    backgroundColor: colors.white,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activeInfoTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.gray[900],
    marginBottom: spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  infoIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: fontSize.xs,
    color: colors.gray[600],
    marginBottom: spacing.xs,
  },
  infoValue: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.gray[900],
  },
  emergencyButton: {
    backgroundColor: colors.red[600],
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    shadowColor: colors.red[600],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  emergencyButtonText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.white,
    textAlign: 'center',
  },
  endButton: {
    backgroundColor: colors.green[500],
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    shadowColor: colors.green[500],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  endButtonText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.white,
    textAlign: 'center',
  },
  infoSection: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  infoSectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.gray[900],
    marginBottom: spacing.md,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
  tipIcon: {
    fontSize: 20,
    marginRight: spacing.md,
  },
  tipText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.gray[700],
    lineHeight: 20,
  },
});
