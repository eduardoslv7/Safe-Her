import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

class NotificationService {
  // Solicitar permissões
  async requestPermissions(): Promise<boolean> {
    try {
      const { status } = await Notifications.requestPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return false;
    }
  }

  // Enviar notificação local imediata
  async sendNotification(title: string, body: string, data?: any) {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data,
          sound: true,
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger: null, // Enviar imediatamente
      });
    } catch (error) {
      console.error('Error sending notification:', error);
    }
  }

  // Enviar alerta de emergência SOS
  async sendSOSAlert(contacts: string[]) {
    await this.sendNotification(
      '🚨 ALERTA DE EMERGÊNCIA',
      `Seus contatos foram notificados: ${contacts.join(', ')}`,
      { type: 'sos' }
    );
  }

  // Alerta de desvio de rota
  async sendRouteDeviationAlert() {
    await this.sendNotification(
      '⚠️ Desvio de Rota Detectado',
      'Você desviou da rota planejada. Seus contatos foram alertados.',
      { type: 'route_deviation' }
    );
  }

  // Alerta de parada prolongada
  async sendStoppedAlert() {
    await this.sendNotification(
      '⚠️ Parada Prolongada',
      'Você está parada há muito tempo. Seus contatos foram alertados.',
      { type: 'stopped' }
    );
  }

  // Alerta de chegada ao encontro
  async sendDateArrivalAlert(personName: string, location: string) {
    await this.sendNotification(
      '✅ Chegou ao Encontro',
      `Você chegou ao encontro com ${personName} em ${location}`,
      { type: 'date_arrival' }
    );
  }

  // Alerta de fuga (botão de emergência do encontro)
  async sendDateEscapeAlert(personName: string, contact: string) {
    await this.sendNotification(
      '🚨 BOTÃO DE FUGA ACIONADO',
      `Alerta enviado para ${contact} sobre encontro com ${personName}`,
      { type: 'date_escape' }
    );
  }

  // Notificação agendada
  async scheduleNotification(
    title: string,
    body: string,
    triggerDate: Date,
    data?: any
  ) {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data,
          sound: true,
        },
        trigger: triggerDate,
      });
    } catch (error) {
      console.error('Error scheduling notification:', error);
    }
  }

  // Cancelar todas as notificações
  async cancelAllNotifications() {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Error canceling notifications:', error);
    }
  }

  // Obter notificações agendadas
  async getScheduledNotifications() {
    try {
      return await Notifications.getAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Error getting scheduled notifications:', error);
      return [];
    }
  }

  // Configurar canal de notificação (Android)
  async setupNotificationChannel() {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('emergency', {
        name: 'Alertas de Emergência',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#ec4899',
        sound: 'default',
      });
    }
  }

  // Listener para notificações recebidas
  addNotificationReceivedListener(
    callback: (notification: Notifications.Notification) => void
  ) {
    return Notifications.addNotificationReceivedListener(callback);
  }

  // Listener para quando usuário interage com notificação
  addNotificationResponseReceivedListener(
    callback: (response: Notifications.NotificationResponse) => void
  ) {
    return Notifications.addNotificationResponseReceivedListener(callback);
  }
}

export default new NotificationService();
