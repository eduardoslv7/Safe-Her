import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";

interface Location {
  id: number;
  lat: number;
  lng: number;
  type: "safe" | "danger";
  name: string;
}

export function SafetyMap() {
  const [locations] = useState<Location[]>([
    { id: 1, lat: 40, lng: 30, type: "safe", name: "Delegacia da Mulher" },
    { id: 2, lat: 60, lng: 50, type: "safe", name: "Hospital Municipal" },
    { id: 3, lat: 45, lng: 70, type: "danger", name: "Área com relatos" },
    { id: 4, lat: 75, lng: 35, type: "danger", name: "Rua mal iluminada" },
    { id: 5, lat: 30, lng: 80, type: "safe", name: "Posto Policial 24h" },
  ]);

  return (
    <View style={styles.container}>
      {/* Legenda */}
      <View style={styles.legend}>
        <Text style={{ color: "green" }}>🟢 Áreas Seguras</Text>
        <Text style={{ color: "red" }}>🔴 Áreas de Risco</Text>
      </View>

      {/* Pontos no "mapa" */}
      {locations.map((location) => (
        <View
          key={location.id}
          style={[
            styles.point,
            {
              top: `${location.lat}%`,
              left: `${location.lng}%`,
            },
          ]}
        >
          <Text style={{ fontSize: 22 }}>
            {location.type === "safe" ? "🛡️" : "⚠️"}
          </Text>
          <Text style={styles.label}>{location.name}</Text>
        </View>
      ))}

      {/* Usuário */}
      <View style={styles.user}>
        <Text style={{ color: "#fff" }}>📍 Você está aqui</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 300,
    backgroundColor: "#fdf2f8",
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
  },
  legend: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    zIndex: 10,
  },
  point: {
    position: "absolute",
    alignItems: "center",
  },
  label: {
    fontSize: 10,
    backgroundColor: "#000",
    color: "#fff",
    paddingHorizontal: 4,
    borderRadius: 4,
    marginTop: 2,
  },
  user: {
    position: "absolute",
    bottom: 10,
    alignSelf: "center",
    backgroundColor: "#ec4899",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
});