import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Shield, Share2, Bell, Eye } from "lucide-react/native";

export function SafetyTips() {
  const tips = [
    {
      icon: Share2,
      title: "Compartilhe sua localização",
      description: "Mantenha amigos e familiares informados sobre onde você está",
      color: "#f9a8d4", // pink-400
      iconBg: "#ec4899", // pink-500
    },
    {
      icon: Bell,
      title: "Ative alertas",
      description: "Receba notificações sobre áreas com relatos de perigo",
      color: "#c4b5fd", // purple-300
      iconBg: "#8b5cf6", // purple-500
    },
    {
      icon: Eye,
      title: "Mantenha-se atenta",
      description: "Evite distrações e confie em seus instintos",
      color: "#fda4af", // rose-300
      iconBg: "#f43f5e", // rose-500
    },
    {
      icon: Shield,
      title: "Rotas seguras",
      description: "Escolha caminhos bem iluminados e movimentados",
      color: "#fbcfe8", // fuchsia-300
      iconBg: "#d946ef", // fuchsia-500
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {tips.map((tip, index) => {
        const Icon = tip.icon;
        return (
          <View key={index} style={[styles.card, { backgroundColor: tip.color }]}>
            <View style={styles.iconContainer}>
              <View style={[styles.iconBg, { backgroundColor: tip.iconBg }]}>
                <Icon color="#fff" size={20} />
              </View>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.title}>{tip.title}</Text>
              <Text style={styles.description}>{tip.description}</Text>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    gap: 12,
  },
  card: {
    flexDirection: "row",
    padding: 12,
    borderRadius: 16,
    alignItems: "flex-start",
    elevation: 3, // sombra no Android
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  iconContainer: {
    marginRight: 12,
  },
  iconBg: {
    padding: 8,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontWeight: "bold",
    marginBottom: 4,
    fontSize: 14,
  },
  description: {
    fontSize: 12,
    color: "#4b5563", // gray-700
  },
});