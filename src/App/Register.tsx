import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

export function Register() {
  const navigation = useNavigation();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<any>({});

  const validateForm = () => {
    const newErrors: any = {};

    if (!formData.name || formData.name.length < 3) {
      newErrors.name = "Nome deve ter no mínimo 3 caracteres";
    }

    if (!formData.email) {
      newErrors.email = "Email é obrigatório";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email inválido";
    }

    if (!formData.password) {
      newErrors.password = "Senha é obrigatória";
    } else if (formData.password.length < 6) {
      newErrors.password = "Senha deve ter no mínimo 6 caracteres";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirme sua senha";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "As senhas não coincidem";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (validateForm()) {
      await AsyncStorage.setItem(
        "safeher_user",
        JSON.stringify({
          name: formData.name,
          email: formData.email,
        })
      );

      await AsyncStorage.setItem("safeher_onboarding_seen", "true");

      navigation.navigate("MainApp" as never);
    }
  };

  const passwordStrength = (password: string) => {
    if (password.length === 0) return { strength: 0, label: "" };
    if (password.length < 6)
      return { strength: 1, label: "Fraca", color: "#ef4444" };
    if (password.length < 8)
      return { strength: 2, label: "Média", color: "#f59e0b" };
    if (/[A-Z]/.test(password) && /[0-9]/.test(password))
      return { strength: 3, label: "Forte", color: "#22c55e" };

    return { strength: 2, label: "Média", color: "#f59e0b" };
  };

  const strength = passwordStrength(formData.password);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>🛡️ SafeHer 💖</Text>
      <Text style={styles.subtitle}>Crie sua conta</Text>

      {/* Nome */}
      <TextInput
        placeholder="Nome completo"
        style={styles.input}
        value={formData.name}
        onChangeText={(text) =>
          setFormData({ ...formData, name: text })
        }
      />
      {errors.name && <Text style={styles.error}>{errors.name}</Text>}

      {/* Email */}
      <TextInput
        placeholder="Email"
        style={styles.input}
        value={formData.email}
        onChangeText={(text) =>
          setFormData({ ...formData, email: text })
        }
      />
      {errors.email && <Text style={styles.error}>{errors.email}</Text>}

      {/* Senha */}
      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Senha"
          secureTextEntry={!showPassword}
          style={{ flex: 1 }}
          value={formData.password}
          onChangeText={(text) =>
            setFormData({ ...formData, password: text })
          }
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Text>{showPassword ? "🙈" : "👁️"}</Text>
        </TouchableOpacity>
      </View>

      {/* Força */}
      {formData.password !== "" && (
        <View style={{ marginBottom: 10 }}>
          <View style={styles.strengthBarContainer}>
            {[1, 2, 3].map((level) => (
              <View
                key={level}
                style={[
                  styles.strengthBar,
                  {
                    backgroundColor:
                      level <= strength.strength
                        ? strength.color
                        : "#e5e7eb",
                  },
                ]}
              />
            ))}
          </View>
          <Text style={{ fontSize: 12 }}>
            Força: {strength.label}
          </Text>
        </View>
      )}

      {errors.password && (
        <Text style={styles.error}>{errors.password}</Text>
      )}

      {/* Confirmar senha */}
      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Confirmar senha"
          secureTextEntry={!showConfirmPassword}
          style={{ flex: 1 }}
          value={formData.confirmPassword}
          onChangeText={(text) =>
            setFormData({ ...formData, confirmPassword: text })
          }
        />
        <TouchableOpacity
          onPress={() =>
            setShowConfirmPassword(!showConfirmPassword)
          }
        >
          <Text>{showConfirmPassword ? "🙈" : "👁️"}</Text>
        </TouchableOpacity>
      </View>

      {errors.confirmPassword && (
        <Text style={styles.error}>
          {errors.confirmPassword}
        </Text>
      )}

      {/* Sucesso */}
      {!errors.confirmPassword &&
        formData.confirmPassword &&
        formData.password === formData.confirmPassword && (
          <Text style={{ color: "green", marginBottom: 10 }}>
            ✔ Senhas coincidem
          </Text>
        )}

      {/* Botão */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Criar Conta</Text>
      </TouchableOpacity>

      {/* Login */}
      <TouchableOpacity
        onPress={() => navigation.navigate("Login" as never)}
      >
        <Text style={styles.link}>
          Já tem conta? Faça login
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#ffe4e6",
    flexGrow: 1,
    justifyContent: "center",
  },
  logo: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 20,
    color: "#6b7280",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    justifyContent: "space-between",
  },
  error: {
    color: "red",
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#ec4899",
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  link: {
    textAlign: "center",
    marginTop: 15,
    color: "#db2777",
  },
  strengthBarContainer: {
    flexDirection: "row",
    gap: 4,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    borderRadius: 4,
  },
});