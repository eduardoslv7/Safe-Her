import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthNavigator';
import { colors, spacing, borderRadius, fontSize } from '../../styles/colors';
import { commonStyles } from '../../styles/common';
import { storage } from '../../utils/storage';

type LoginScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Login'>;
};

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validateForm = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = 'Email é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email inválido';
    }

    if (!password) {
      newErrors.password = 'Senha é obrigatória';
    } else if (password.length < 6) {
      newErrors.password = 'Senha deve ter no mínimo 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    try {
      const isValid = await storage.validateLogin(email, password);

      if (!isValid) {
        Alert.alert('Erro', 'Email ou senha incorretos');
        return;
      }

      Alert.alert('✅ Sucesso', 'Login realizado com sucesso!');
      // ✅ RootNavigator vai atualizar automaticamente
    } catch (error) {
      Alert.alert('Erro', 'Falha ao fazer login');
      console.error(error);
    }
  };

  return (
    <LinearGradient
      colors={[colors.pink[50], colors.purple[50], colors.rose[50]]}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logoContainer}>
            <LinearGradient
              colors={[colors.pink[500], colors.purple[500]]}
              style={styles.logoCircle}
            >
              <Ionicons name="shield-checkmark" size={40} color={colors.white} />
            </LinearGradient>
            <View style={styles.logoTextContainer}>
              <Text style={styles.logoTitle}>SafeHer</Text>
              <Ionicons name="heart" size={24} color={colors.pink[500]} />
            </View>
            <Text style={styles.subtitle}>Sua segurança em primeiro lugar</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Bem-vinda de volta!</Text>
            <Text style={styles.cardSubtitle}>Entre para acessar suas proteções</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email</Text>
              <View style={[styles.inputWrapper, errors.email && styles.inputError]}>
                <Ionicons name="mail-outline" size={20} color={colors.pink[400]} />
                <TextInput
                  style={styles.input}
                  placeholder="seu@email.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
              {errors.email && <Text style={commonStyles.errorText}>{errors.email}</Text>}
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Senha</Text>
              <View style={[styles.inputWrapper, errors.password && styles.inputError]}>
                <Ionicons name="lock-closed-outline" size={20} color={colors.pink[400]} />
                <TextInput
                  style={styles.input}
                  placeholder="••••••••"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color={colors.gray[400]}
                  />
                </TouchableOpacity>
              </View>
              {errors.password && <Text style={commonStyles.errorText}>{errors.password}</Text>}
            </View>

            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>Esqueceu a senha?</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleLogin} activeOpacity={0.8}>
              <LinearGradient
                colors={[colors.pink[500], colors.purple[500]]}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Entrar</Text>
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>ou</Text>
              <View style={styles.dividerLine} />
            </View>

            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.registerText}>
                Não tem uma conta? <Text style={styles.registerLink}>Cadastre-se gratuitamente</Text>
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Você não está sozinha.</Text>
            <Text style={styles.footerHighlight}>Estamos juntas nessa luta. 💪</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  keyboardView: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center', padding: spacing.lg },
  logoContainer: { alignItems: 'center', marginBottom: spacing.xl },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  logoTextContainer: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  logoTitle: { fontSize: fontSize['3xl'], fontWeight: '700', color: colors.pink[600] },
  subtitle: { fontSize: fontSize.base, color: colors.gray[600] },
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
  },
  cardTitle: {
    fontSize: fontSize['2xl'],
    fontWeight: '600',
    color: colors.pink[600],
    textAlign: 'center',
  },
  cardSubtitle: {
    fontSize: fontSize.base,
    color: colors.gray[600],
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  inputContainer: { marginBottom: spacing.md },
  label: { fontSize: fontSize.base, fontWeight: '600', marginBottom: spacing.sm },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 2,
    borderColor: colors.pink[200],
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  inputError: { borderColor: colors.red[500] },
  input: { flex: 1 },
  forgotPassword: { alignSelf: 'flex-end', marginBottom: spacing.lg },
  forgotPasswordText: { color: colors.pink[600] },
  button: { paddingVertical: spacing.md, borderRadius: borderRadius.lg, alignItems: 'center' },
  buttonText: { color: colors.white, fontWeight: '600' },
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: spacing.lg },
  dividerLine: { flex: 1, height: 1, backgroundColor: colors.gray[300] },
  dividerText: { marginHorizontal: spacing.md },
  registerText: { textAlign: 'center' },
  registerLink: { color: colors.pink[600], fontWeight: '600' },
  footer: { alignItems: 'center', marginTop: spacing.xl },
  footerText: { color: colors.gray[600] },
  footerHighlight: { color: colors.pink[600], fontWeight: '600' },
});