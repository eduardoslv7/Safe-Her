import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '../../styles/colors';
import { storage } from '../../utils/storage';

interface RegisterScreenProps {
  navigation: any;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone: string) =>
    /^\+?[\d\s\-\(\)]+$/.test(phone) && phone.replace(/\D/g, '').length >= 10;

  const handleRegister = async () => {
    if (!name.trim()) return Alert.alert('Atenção', 'Por favor, informe seu nome');
    if (!email.trim()) return Alert.alert('Atenção', 'Por favor, informe seu email');
    if (!validateEmail(email)) return Alert.alert('Atenção', 'Por favor, informe um email válido');
    if (!phone.trim()) return Alert.alert('Atenção', 'Por favor, informe seu telefone');
    if (!validatePhone(phone)) return Alert.alert('Atenção', 'Por favor, informe um telefone válido');
    if (!password) return Alert.alert('Atenção', 'Por favor, informe uma senha');
    if (password.length < 6) return Alert.alert('Atenção', 'A senha deve ter pelo menos 6 caracteres');
    if (password !== confirmPassword) return Alert.alert('Atenção', 'As senhas não coincidem');

    setIsLoading(true);

    try {
      const userData = { name, email, phone };
      await storage.setUser(userData);
      await storage.setPassword(password);
      await storage.setOnboardingSeen(true);

      Alert.alert('✅ Cadastro Realizado!', 'Conta criada com sucesso!');
      // ✅ RootNavigator vai atualizar automaticamente
    } catch (error) {
      Alert.alert('Erro', 'Erro ao criar conta');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={[colors.pink[50], colors.purple[50], colors.rose[50]]}
      style={styles.safeArea}
    >
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.container}
        >
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.header}>
              <Text style={styles.logo}>SafeHer 🛡️</Text>
              <Text style={styles.title}>Criar Conta</Text>
              <Text style={styles.subtitle}>
                Preencha seus dados para começar a usar o SafeHer
              </Text>
            </View>

            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Nome Completo</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Digite seu nome completo"
                  value={name}
                  onChangeText={setName}
                  editable={!isLoading}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email</Text>
                <TextInput
                  style={styles.input}
                  placeholder="seu@email.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  editable={!isLoading}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Telefone</Text>
                <TextInput
                  style={styles.input}
                  placeholder="(11) 99999-9999"
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  editable={!isLoading}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Senha</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  editable={!isLoading}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Confirmar Senha</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Digite a senha novamente"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry
                  editable={!isLoading}
                />
              </View>

              <TouchableOpacity
                style={[styles.registerButton, isLoading && styles.buttonDisabled]}
                onPress={handleRegister}
                disabled={isLoading}
              >
                <Text style={styles.registerButtonText}>
                  {isLoading ? 'Criando conta...' : '✨ Criar Conta'}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.pink[50] },
  container: { flex: 1 },
  scrollView: { flex: 1 },
  scrollContent: { paddingHorizontal: spacing.lg, paddingVertical: spacing.xl },
  header: { alignItems: 'center', marginBottom: spacing.xl },
  logo: { fontSize: fontSize['4xl'], fontWeight: fontWeight.bold, color: colors.pink[600], marginBottom: spacing.md },
  title: { fontSize: fontSize['3xl'], fontWeight: fontWeight.bold, color: colors.gray[900], marginBottom: spacing.sm },
  subtitle: { fontSize: fontSize.base, color: colors.gray[600], textAlign: 'center', lineHeight: 22 },
  form: { marginBottom: spacing.lg },
  inputGroup: { marginBottom: spacing.lg },
  inputLabel: { fontSize: fontSize.sm, fontWeight: fontWeight.semibold, color: colors.gray[700], marginBottom: spacing.sm },
  input: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    fontSize: fontSize.base,
    color: colors.gray[900],
    borderWidth: 2,
    borderColor: colors.gray[200],
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  registerButton: {
    backgroundColor: colors.pink[500],
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginTop: spacing.md,
    shadowColor: colors.pink[500],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonDisabled: { opacity: 0.6 },
  registerButtonText: { fontSize: fontSize.lg, fontWeight: fontWeight.bold, color: colors.white, textAlign: 'center' },
});