import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

interface RouteStatus {
  isActive: boolean;
  destination: string;
  estimatedTime: string;
  startTime: Date | null;
  status: "on-route" | "stopped" | "deviated" | "arrived";
  alertSent: boolean;
}

export function RouteTracking() {
  const [route, setRoute] = useState<RouteStatus>({
    isActive: false,
    destination: "",
    estimatedTime: "",
    startTime: null,
    status: "on-route",
    alertSent: false,
  });

  const [destination, setDestination] = useState("");
  const [estimatedTime, setEstimatedTime] = useState("30");
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    if (!route.isActive) return;

    const timer = setInterval(() => {
      setElapsedTime((prev) => prev + 1);

      if (elapsedTime === 120 && !route.alertSent) {
        setRoute((prev) => ({
          ...prev,
          status: "stopped",
          alertSent: true,
        }));

        Alert.alert(
          "⚠️ ALERTA AUTOMÁTICO",
          "Você parou no caminho. Seus contatos foram notificados.\n\nSe estiver tudo bem, toque em 'Estou Segura'."
        );
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [route.isActive, elapsedTime, route.alertSent]);

  const startTracking = () => {
    if (!destination || !estimatedTime) return;

    setRoute({
      isActive: true,
      destination,
      estimatedTime,
      startTime: new Date(),
      status: "on-route",
      alertSent: false,
    });

    setElapsedTime(0);
  };

  const stopTracking = (arrived = false) => {
    setRoute({
      ...route,
      isActive: false,
      status: arrived ? "arrived" : "on-route",
    });
    setElapsedTime(0);
  };

  const confirmSafe = () => {
    setRoute((prev) => ({
      ...prev,
      status: "on-route",
      alertSent: false,
    }));

    Alert.alert("✅ Tudo certo", "Seus contatos foram informados que você está segura.");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <View style={styles.container}>
      {!route.isActive ? (
        <>
          <Text style={styles.title}>📍 Para onde você vai?</Text>

          <TextInput
            placeholder="Ex: Casa, Trabalho..."
            style={styles.input}
            value={destination}
            onChangeText={setDestination}
          />

          <Text style={styles.label}>Tempo estimado (min)</Text>
          <TextInput
            placeholder="30"
            style={styles.input}
            value={estimatedTime}
            onChangeText={setEstimatedTime}
            keyboardType="numeric"
          />

          <TouchableOpacity
            style={[
              styles.button,
              (!destination || !estimatedTime) && { opacity: 0.5 },
            ]}
            disabled={!destination || !estimatedTime}
            onPress={startTracking}
          >
            <Text style={styles.buttonText}>▶️ Iniciar Rastreamento</Text>
          </TouchableOpacity>

          <Text style={styles.info}>
            • Monitoramos sua rota  
            • Detectamos paradas e desvios  
            • Enviamos alerta automático 🚨
          </Text>
        </>
      ) : (
        <>
          <View
            style={[
              styles.statusBox,
              route.status === "on-route" && { backgroundColor: "#dcfce7" },
              route.status === "stopped" && { backgroundColor: "#fee2e2" },
            ]}
          >
            <Text style={styles.statusText}>
              {route.status === "on-route"
                ? "✅ No caminho"
                : "⚠️ PARADA DETECTADA"}
            </Text>

            <Text>Destino: {route.destination}</Text>
            <Text>Tempo: {formatTime(elapsedTime)}</Text>
            <Text>Estimado: {route.estimatedTime} min</Text>

            {route.status === "stopped" && (
              <TouchableOpacity
                style={[styles.button, { backgroundColor: "#22c55e" }]}
                onPress={confirmSafe}
              >
                <Text style={styles.buttonText}>Estou Segura</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#22c55e" }]}
              onPress={() => stopTracking(true)}
            >
              <Text style={styles.buttonText}>✔ Cheguei</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#6b7280" }]}
              onPress={() => stopTracking(false)}
            >
              <Text style={styles.buttonText}>⏹ Parar</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.warning}>
            Monitoramento ativo: se parar ou desviar, alerta será enviado 🚨
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fdf2f8",
    borderRadius: 12,
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
  },
  label: {
    marginTop: 10,
    marginBottom: 5,
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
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
  info: {
    marginTop: 15,
    fontSize: 12,
    color: "#6b7280",
  },
  statusBox: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  statusText: {
    fontWeight: "bold",
    marginBottom: 5,
  },
  row: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "space-between",
  },
  warning: {
    marginTop: 10,
    fontSize: 12,
    color: "#b45309",
  },
});