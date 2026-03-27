import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

import { EmergencyButton } from "./EmergencyButton";
import { EmergencyContacts } from "./EmergencyContacts";
import { DateMode } from "./DateMode";

// placeholders (até você adaptar esses)
const SafetyMap = () => <Text>Mapa aqui 🗺️</Text>;
const SafetyTips = () => <Text>Dicas de segurança 💡</Text>;
const RouteTracking = () => <Text>Rastreamento 📍</Text>;

export function MainApp() {
  const [activeTab, setActiveTab] = useState<
    "home" | "map" | "route" | "contacts" | "date"
  >("home");

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <View style={{ gap: 20 }}>
            <View style={{ alignItems: "center" }}>
              <Text style={styles.title}>Central de Emergência</Text>
              <Text style={styles.subtitle}>
                Pressione o botão SOS em caso de perigo
              </Text>

              <EmergencyButton />
            </View>

            <View>
              <Text style={styles.title}>Dicas de Segurança</Text>
              <SafetyTips />
            </View>

            <View style={styles.card}>
              <Text style={styles.title}>Recursos</Text>

              <View style={styles.statsRow}>
                <View style={styles.statBox}>
                  <Text style={styles.statNumber}>180</Text>
                  <Text style={styles.statLabel}>Central Mulher</Text>
                </View>

                <View style={styles.statBox}>
                  <Text style={styles.statNumber}>24/7</Text>
                  <Text style={styles.statLabel}>Monitoramento</Text>
                </View>

                <View style={styles.statBox}>
                  <Text style={styles.statNumber}>100%</Text>
                  <Text style={styles.statLabel}>Gratuito</Text>
                </View>
              </View>
            </View>
          </View>
        );

      case "route":
        return (
          <View>
            <Text style={styles.title}>Rastreamento</Text>
            <Text style={styles.subtitle}>
              Configure seu trajeto com segurança
            </Text>
            <RouteTracking />
          </View>
        );

      case "map":
        return (
          <View>
            <Text style={styles.title}>Mapa</Text>
            <SafetyMap />

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Adicionar Relato</Text>
            </TouchableOpacity>
          </View>
        );

      case "contacts":
        return (
          <View>
            <Text style={styles.title}>Contatos</Text>
            <EmergencyContacts />
          </View>
        );

      case "date":
        return (
          <View>
            <Text style={styles.title}>Modo Encontro</Text>
            <DateMode />
          </View>
        );
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>🛡️ SafeHer ❤️</Text>
        <Text style={styles.headerSub}>
          Sua segurança em primeiro lugar
        </Text>
      </View>

      {/* Conteúdo */}
      <ScrollView style={styles.content}>
        {renderContent()}
      </ScrollView>

      {/* Bottom Tab */}
      <View style={styles.tabBar}>
        {[
          { key: "home", label: "Início", icon: "🛡️" },
          { key: "route", label: "Trajeto", icon: "📍" },
          { key: "map", label: "Mapa", icon: "🗺️" },
          { key: "contacts", label: "Contatos", icon: "📞" },
          { key: "date", label: "Encontro", icon: "📅" },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={styles.tabItem}
            onPress={() => setActiveTab(tab.key as any)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab.key && styles.activeTab,
              ]}
            >
              {tab.icon}
            </Text>
            <Text
              style={[
                styles.tabLabel,
                activeTab === tab.key && styles.activeTab,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Você não está sozinha 💜
        </Text>
        <Text style={styles.footerSub}>
          Emergência: 190 ou 180
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fde4ec" },

  header: {
    padding: 20,
    backgroundColor: "#e91e63",
    alignItems: "center",
  },

  logo: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  headerSub: {
    color: "#fff",
    fontSize: 12,
  },

  content: {
    flex: 1,
    padding: 16,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#e91e63",
    marginBottom: 6,
  },

  subtitle: {
    color: "#666",
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  statBox: {
    alignItems: "center",
  },

  statNumber: {
    fontSize: 22,
    color: "#e91e63",
    fontWeight: "bold",
  },

  statLabel: {
    fontSize: 12,
    color: "#666",
  },

  button: {
    marginTop: 10,
    backgroundColor: "#e91e63",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  tabBar: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 6,
  },

  tabItem: {
    flex: 1,
    alignItems: "center",
  },

  tabText: {
    fontSize: 18,
    color: "#666",
  },

  tabLabel: {
    fontSize: 10,
    color: "#666",
  },

  activeTab: {
    color: "#e91e63",
    fontWeight: "bold",
  },

  footer: {
    padding: 10,
    alignItems: "center",
    backgroundColor: "#f8bbd0",
  },

  footerText: {
    color: "#333",
  },

  footerSub: {
    fontSize: 12,
    color: "#555",
  },
});