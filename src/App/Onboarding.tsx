import React, { useRef, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

const slides = [
  {
    id: "1",
    icon: "🛡️",
    title: "Bem-vinda ao SafeHer",
    description:
      "Sua segurança e proteção em um único aplicativo.",
  },
  {
    id: "2",
    icon: "📞",
    title: "Botão SOS",
    description:
      "Alerta instantâneo para seus contatos de confiança.",
  },
  {
    id: "3",
    icon: "📍",
    title: "Rastreamento",
    description:
      "Compartilhe sua rota e receba alertas de segurança.",
  },
  {
    id: "4",
    icon: "🗺️",
    title: "Mapa de Segurança",
    description:
      "Veja áreas seguras e perigosas com base na comunidade.",
  },
  {
    id: "5",
    icon: "📅",
    title: "Modo Encontro",
    description:
      "Encontros com alerta automático e botão de fuga.",
  },
];

export function Onboarding() {
  const navigation = useNavigation<any>();
  const flatListRef = useRef<FlatList>(null);

  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentSlide + 1,
      });
    } else {
      navigation.navigate("Register");
    }
  };

  const skip = () => {
    navigation.navigate("Register");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>🛡️ SafeHer</Text>

        <TouchableOpacity onPress={skip}>
          <Text style={styles.skip}>Pular</Text>
        </TouchableOpacity>
      </View>

      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(
            e.nativeEvent.contentOffset.x / width
          );
          setCurrentSlide(index);
        }}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={styles.iconCircle}>
              <Text style={styles.icon}>{item.icon}</Text>
            </View>

            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>
              {item.description}
            </Text>

            <Text style={{ marginTop: 10 }}>💖 💕 💖</Text>
          </View>
        )}
      />

      {/* Bottom */}
      <View style={styles.footer}>
        {/* Dots */}
        <View style={styles.dots}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentSlide === index && styles.activeDot,
              ]}
            />
          ))}
        </View>

        {/* Button */}
        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>
            {currentSlide === slides.length - 1
              ? "Começar"
              : "Próximo"}
          </Text>
        </TouchableOpacity>

        {/* Login */}
        <View style={styles.login}>
          <Text>Já tem conta? </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.link}>Entrar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Footer fixo */}
      <View style={styles.bottomBar}>
        <Text style={styles.bottomText}>
          Você não está sozinha 💜
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fde4ec",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
  },

  logo: {
    fontWeight: "bold",
    color: "#e91e63",
  },

  skip: {
    color: "#666",
  },

  slide: {
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  iconCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "#e91e63",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  icon: {
    fontSize: 50,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#e91e63",
    marginBottom: 10,
    textAlign: "center",
  },

  description: {
    textAlign: "center",
    color: "#555",
    fontSize: 16,
  },

  footer: {
    padding: 20,
  },

  dots: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#f8bbd0",
    marginHorizontal: 4,
  },

  activeDot: {
    width: 20,
    backgroundColor: "#e91e63",
  },

  button: {
    backgroundColor: "#e91e63",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  login: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },

  link: {
    color: "#e91e63",
    fontWeight: "bold",
  },

  bottomBar: {
    padding: 10,
    alignItems: "center",
    backgroundColor: "#e91e63",
  },

  bottomText: {
    color: "#fff",
    fontSize: 12,
  },
});