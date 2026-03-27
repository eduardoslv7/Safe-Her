import React, { useState } from 'react';
import { TouchableOpacity, Text, View, StyleSheet, Alert, Vibration,} from 'react-native';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '../styles/colors';
import { NotificationService } from '../services/notification.service';

interface EmergencyButtonProps {
  contacts?: Array<{ name: string; phone: string }>;
}

export const EmergencyButton: React.FC<EmergencyButtonProps> = ({ contacts = [] }) => {
  const [isActivated, setIsActivated] = useState(false);
  const [pressTimer, setPressTimer] = useState<NodeJS.Timeout | null>(null);

  const handlePressIn = () => {
    // Vibrar ao começar a pressionar
    Vibration.vibrate(100);

    // Timer de 3 segundos para ativar o SOS
    const timer = setTimeout(() => {
      activateEmergency();
    }, 3000);

    setPressTimer(timer);
  };

  const handlePressOut = () => {
    // Cancelar se soltar antes de 3 segundos
    if (pressTimer) {
      clearTimeout(pressTimer);
      setPressTimer(null);
    }
  };

  const activateEmergency = async () => {
    setIsActivated(true);
    Vibration.vibrate([0, 400, 200, 400, 200, 400]);

    // Enviar notificação
    await NotificationService.sendLocalNotification(
      '🚨 EMERGÊNCIA ATIVADA',
      'Seus contatos de emergência foram notificados!'
    );

    // Simular envio de SMS/notificações para contatos
    if (contacts.length > 0) {
      Alert.alert(
        '🚨 SOS ATIVADO',
        `Notificação enviada para ${contacts.length} contato(s):\n${contacts.map(c => c.name).join(', ')}`,
        [
          {
            text: 'OK',
            onPress: () => setIsActivated(false),
          },
        ]
      );
    } else {
      Alert.alert(
        '⚠️ Atenção',
        'Você não possui contatos de emergência cadastrados. Adicione contatos na aba Contatos.',
        [
          {
            text: 'OK',
            onPress: () => setIsActivated(false),
          },
        ]
      );
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.sosButton,
          isActivated && styles.sosButtonActivated,
        ]}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.8}
      >
        <Text style={styles.sosText}>SOS</Text>
        <Text style={styles.sosSubtext}>
          {isActivated ? 'ATIVADO!' : 'Pressione 3s'}
        </Text>
      </TouchableOpacity>
      
      <View style={styles.instructionContainer}>
        <Text style={styles.instruction}>
          Pressione e segure por 3 segundos para ativar o alerta de emergência
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl,
  },
  sosButton: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.red[600],
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
    borderWidth: 6,
    borderColor: colors.white,
  },
  sosButtonActivated: {
    backgroundColor: colors.red[700],
    transform: [{ scale: 1.1 }],
  },
  sosText: {
    fontSize: fontSize['4xl'],
    fontWeight: fontWeight.bold,
    color: colors.white,
    letterSpacing: 2,
  },
  sosSubtext: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.white,
    marginTop: spacing.xs,
    opacity: 0.9,
  },
  instructionContainer: {
    marginTop: spacing.xl,
    paddingHorizontal: spacing.xl,
  },
  instruction: {
    fontSize: fontSize.sm,
    color: colors.gray[600],
    textAlign: 'center',
    lineHeight: 20,
  },
});
