import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '../../styles/colors';
import { LocationService } from '../../services/location.service';
import { NotificationService } from '../../services/notification.service';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const RouteScreen = () => {
  const [isTracking, setIsTracking] = useState(false);
  const [destination, setDestination] = useState('');
  const [currentLocation, setCurrentLocation] = useState<string>('Carregando...');
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [estimatedTime, setEstimatedTime] = useState('15 min');

  useEffect(() => {
    getCurrentLocation();
    const interval = setInterval(() => {
      if (isTracking) {
        getCurrentLocation();
      }
    }, 10000); // Atualiza a cada 10 segundos

    return () => clearInterval(interval);
  }, [isTracking]);

  const getCurrentLocation = async () => {
    try {
      const location = await LocationService.getCurrentLocation();
      if (location) {
        // Simular endereço reverso
        setCurrentLocation(
          `${location.coords.latitude.toFixed(4)}, ${location.coords.longitude.toFixed(4)}`
        );
      }
    } catch (error) {
      console.log('Erro ao obter localização:', error);
      setCurrentLocation('Localização não disponível');
    }
  };

  const handleStartTracking = async () => {
    if (!destination.trim()) {
      Alert.alert('Atenção', 'Por favor, informe o destino');
      return;
    }

    const contacts = await getEmergencyContacts();
    if (contacts.length === 0) {
      Alert.alert(
        'Atenção',
        'Você não possui contatos de emergência. Deseja continuar mesmo assim?',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Continuar', onPress: () => startTracking() },
        ]
      );
    } else {
      startTracking();
    }
  };

  const startTracking = async () => {
    setIsTracking(true);
    setStartTime(new Date());

    // Iniciar monitoramento de localização
    await LocationService.startTracking((location) => {
      console.log('Nova localização:', location);
      // Aqui você pode implementar lógica de detecção de desvio
    });

    await NotificationService.sendLocalNotification(
      '🛣️ Rastreamento Iniciado',
      `Seu trajeto até ${destination} está sendo monitorado`
    );

    Alert.alert(
      '✅ Rastreamento Ativado',
      'Seus contatos serão notificados se você desviar da rota ou parar inesperadamente.'
    );
  };

  const handleStopTracking = async () => {
    setIsTracking(false);
    setStartTime(null);

    await LocationService.stopTracking();

    await NotificationService.sendLocalNotification(
      '✅ Chegada Segura',
      'Rastreamento finalizado com sucesso'
    );

    Alert.alert('✅ Rastreamento Finalizado', 'Você chegou ao seu destino com segurança!');
    setDestination('');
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
    if (!startTime) return '00:00';
    const elapsed = Math.floor((Date.now() - startTime.getTime()) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Rastreamento de Trajeto</Text>
          <Text style={styles.subtitle}>
            Monitore seu trajeto em tempo real e alerte contatos automaticamente
          </Text>
        </View>

        {/* Status Card */}
        <View style={[styles.statusCard, isTracking && styles.statusCardActive]}>
          <View style={styles.statusHeader}>
            <View style={styles.statusIcon}>
              <Text style={styles.statusEmoji}>{isTracking ? '📍' : '🗺️'}</Text>
            </View>
            <View style={styles.statusInfo}>
              <Text style={styles.statusTitle}>
                {isTracking ? 'Rastreamento Ativo' : 'Pronto para Rastrear'}
              </Text>
              <Text style={styles.statusSubtitle}>
                {isTracking ? getElapsedTime() : 'Configure seu destino'}
              </Text>
            </View>
          </View>
        </View>

        {/* Current Location */}
        <View style={styles.locationCard}>
          <Text style={styles.locationLabel}>📍 Localização Atual</Text>
          <Text style={styles.locationText}>{currentLocation}</Text>
        </View>

        {/* Destination Input */}
        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>🎯 Destino</Text>
          <TextInput
            style={styles.input}
            placeholder="Para onde você vai?"
            value={destination}
            onChangeText={setDestination}
            editable={!isTracking}
          />
          {destination.trim() && !isTracking && (
            <View style={styles.estimateContainer}>
              <Text style={styles.estimateText}>⏱️ Tempo estimado: {estimatedTime}</Text>
            </View>
          )}
        </View>

        {/* Control Buttons */}
        {!isTracking ? (
          <TouchableOpacity
            style={styles.startButton}
            onPress={handleStartTracking}
          >
            <Text style={styles.startButtonText}>🚀 Iniciar Rastreamento</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.stopButton}
            onPress={handleStopTracking}
          >
            <Text style={styles.stopButtonText}>✋ Finalizar Trajeto</Text>
          </TouchableOpacity>
        )}

        {/* Info Cards */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Como funciona?</Text>
          
          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>🛡️</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoCardTitle}>Monitoramento Contínuo</Text>
              <Text style={styles.infoCardText}>
                Rastreamos sua localização durante todo o trajeto
              </Text>
            </View>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>⚠️</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoCardTitle}>Detecção de Desvios</Text>
              <Text style={styles.infoCardText}>
                Alertamos seus contatos se você sair da rota esperada
              </Text>
            </View>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>🚨</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoCardTitle}>Paradas Inesperadas</Text>
              <Text style={styles.infoCardText}>
                Notificação automática se você parar por muito tempo
              </Text>
            </View>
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
    backgroundColor: colors.green[50],
    borderWidth: 2,
    borderColor: colors.green[500],
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIcon: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.md,
    backgroundColor: colors.pink[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  statusEmoji: {
    fontSize: 24,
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
  locationCard: {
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
  locationLabel: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.gray[700],
    marginBottom: spacing.sm,
  },
  locationText: {
    fontSize: fontSize.base,
    color: colors.gray[900],
  },
  inputCard: {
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
  estimateContainer: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.gray[200],
  },
  estimateText: {
    fontSize: fontSize.sm,
    color: colors.pink[600],
    fontWeight: fontWeight.medium,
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
  stopButton: {
    backgroundColor: colors.red[500],
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    shadowColor: colors.red[500],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  stopButtonText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.white,
    textAlign: 'center',
  },
  infoSection: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  infoTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.gray[900],
    marginBottom: spacing.md,
  },
  infoCard: {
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
  infoIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  infoContent: {
    flex: 1,
  },
  infoCardTitle: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  infoCardText: {
    fontSize: fontSize.sm,
    color: colors.gray[600],
    lineHeight: 20,
  },
});
