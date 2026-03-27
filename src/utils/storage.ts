import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  USER: '@safeher_user',
  PASSWORD: '@safeher_password',
  ONBOARDING_SEEN: '@safeher_onboarding_seen',
  EMERGENCY_CONTACTS: '@safeher_contacts',
  DATES: '@safeher_dates',
};

type User = {
  name: string;
  email: string;
  phone?: string;
};

type AuthChangeCallback = () => void;

class Storage {
  private authChangeCallback: AuthChangeCallback | null = null;

  // 🔔 Registrar callback para mudanças de autenticação
  setOnAuthChange(callback: AuthChangeCallback) {
    this.authChangeCallback = callback;
  }

  private notifyAuthChange() {
    if (this.authChangeCallback) {
      this.authChangeCallback();
    }
  }

  // 👤 Usuário
  async setUser(user: User) {
    try {
      await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
      this.notifyAuthChange();
    } catch (error) {
      console.error('Erro ao salvar usuário:', error);
    }
  }

  async getUser(): Promise<User | null> {
    try {
      const user = await AsyncStorage.getItem(KEYS.USER);
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Erro ao buscar usuário:', error);
      return null;
    }
  }

  async removeUser() {
    try {
      await AsyncStorage.removeItem(KEYS.USER);
      this.notifyAuthChange();
    } catch (error) {
      console.error('Erro ao remover usuário:', error);
    }
  }

  // 🔐 Senha (SEM HASH - versão estável)
  async setPassword(password: string) {
    try {
      await AsyncStorage.setItem(KEYS.PASSWORD, password);
      this.notifyAuthChange();
    } catch (error) {
      console.error('Erro ao salvar senha:', error);
    }
  }

  async getPassword(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(KEYS.PASSWORD);
    } catch (error) {
      console.error('Erro ao buscar senha:', error);
      return null;
    }
  }

  // ✅ Validação de login
  async validateLogin(email: string, password: string): Promise<boolean> {
    try {
      const user = await this.getUser();
      const savedPassword = await this.getPassword();

      if (!user || !savedPassword) return false;

      const isValid = user.email === email && savedPassword === password;
      if (isValid) this.notifyAuthChange(); // dispara atualização
      return isValid;
    } catch (error) {
      console.error('Erro ao validar login:', error);
      return false;
    }
  }

  // 🚀 Onboarding
  async setOnboardingSeen(seen: boolean) {
    try {
      await AsyncStorage.setItem(KEYS.ONBOARDING_SEEN, JSON.stringify(seen));
    } catch (error) {
      console.error('Erro ao salvar status do onboarding:', error);
    }
  }

  async hasSeenOnboarding(): Promise<boolean> {
    try {
      const seen = await AsyncStorage.getItem(KEYS.ONBOARDING_SEEN);
      return seen === 'true';
    } catch (error) {
      console.error('Erro ao verificar onboarding:', error);
      return false;
    }
  }

  // 📞 Contatos de emergência
  async saveContacts(contacts: any[]) {
    try {
      await AsyncStorage.setItem(KEYS.EMERGENCY_CONTACTS, JSON.stringify(contacts));
    } catch (error) {
      console.error('Erro ao salvar contatos:', error);
    }
  }

  async getContacts(): Promise<any[]> {
    try {
      const contacts = await AsyncStorage.getItem(KEYS.EMERGENCY_CONTACTS);
      return contacts ? JSON.parse(contacts) : [];
    } catch (error) {
      console.error('Erro ao buscar contatos:', error);
      return [];
    }
  }

  // 📅 Encontros
  async saveDates(dates: any[]) {
    try {
      await AsyncStorage.setItem(KEYS.DATES, JSON.stringify(dates));
    } catch (error) {
      console.error('Erro ao salvar encontros:', error);
    }
  }

  async getDates(): Promise<any[]> {
    try {
      const dates = await AsyncStorage.getItem(KEYS.DATES);
      return dates ? JSON.parse(dates) : [];
    } catch (error) {
      console.error('Erro ao buscar encontros:', error);
      return [];
    }
  }

  // 🧹 Limpar tudo
  async clearAll() {
    try {
      await AsyncStorage.multiRemove([
        KEYS.USER,
        KEYS.PASSWORD,
        KEYS.ONBOARDING_SEEN,
        KEYS.EMERGENCY_CONTACTS,
        KEYS.DATES,
      ]);
      this.notifyAuthChange();
    } catch (error) {
      console.error('Erro ao limpar dados:', error);
    }
  }
}

export const storage = new Storage();