import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

export function Login() {
  const navigation = useNavigation<any>();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!formData.email) {
      newErrors.email = "Email é obrigatório";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email inválido";
    }

    if (!formData.password) {
      newErrors.password = "Senha é obrigatória";
    } else if (formData.password.length < 6) {
      newErrors.password = "Mínimo 6 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      await AsyncStorage.setItem(
        "safeher_user",
        JSON.stringify({ email: formData.email })
      );

      await AsyncStorage.setItem("safeher_onboarding_seen", "true");

      navigation.navigate("App"); // ajuste conforme sua stack
    } catch (e) {
      Alert.alert("Erro", "Não foi possível salvar os dados");
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>🛡️</Text>
        <Text style={styles.title}>SafeHer ❤️</Text>
        <Text style={styles.subtitle}>Sua segurança em primeiro lugar</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Bem-vinda de volta!</Text>
        <Text style={styles.cardSubtitle}>
          Entre para acessar suas proteções
        </Text>

        {/* Email */}
        <TextInput
          placeholder="Email"
          value={formData.email}
          onChangeText={(text) =>
            setFormData({ ...formData, email: text })
          }
          style={[
            styles.input,
            errors.email && { borderColor: "red" },
          ]}
        />
        {errors.email && (
          <Text style={styles.error}>{errors.email}</Text>
        )}

        {/* Senha */}
        <View style={styles.passwordContainer}>
          <TextInput
            placeholder="Senha"
            secureTextEntry={!showPassword}
            value={formData.password}
            onChangeText={(text) =>
              setFormData({ ...formData, password: text })
            }
            style={[
              styles.input,
              { flex: 1 },
              errors.password && { borderColor: "red" },
            ]}
          />

          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
          >
            <Text style={{ fontSize: 18 }}>
              {showPassword ? "🙈" : "👁️"}
            </Text>
          </TouchableOpacity>
        </View>

        {errors.password && (
          <Text style={styles.error}>{errors.password}</Text>
        )}

        {/* Esqueceu senha */}
        <TouchableOpacity style={{ alignSelf: "flex-end" }}>
          <Text style={styles.link}>Esqueceu a senha?</Text>
        </TouchableOpacity>

        {/* Botão */}
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        {/* Cadastro */}
        <View style={styles.register}>
          <Text>Não tem conta? </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate("Register")}
          >
            <Text style={styles.link}>Cadastre-se</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text>Você não está sozinha.</Text>
        <Text style={{ color: "#e91e63" }}>
          Estamos juntas 💪
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fde4ec",
    justifyContent: "center",
    padding: 20,
  },

  header: {
    alignItems: "center",
    marginBottom: 30,
  },

  logo: {
    fontSize: 50,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#e91e63",
  },

  subtitle: {
    color: "#666",
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },

  cardSubtitle: {
    textAlign: "center",
    marginBottom: 20,
    color: "#666",
  },

  input: {
    borderWidth: 1,
    borderColor: "#f8bbd0",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  error: {
    color: "red",
    fontSize: 12,
    marginBottom: 5,
  },

  button: {
    backgroundColor: "#e91e63",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  link: {
    color: "#e91e63",
    fontWeight: "bold",
  },

  register: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 15,
  },

  footer: {
    alignItems: "center",
    marginTop: 20,
  },
});