import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
} from "react-native";

export function EmergencyButton() {
  const [isActivated, setIsActivated] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);

  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isActivated) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 1.2,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [isActivated]);

  const handleSOSPress = () => {
    let count = 3;
    setCountdown(count);

    const timer = setInterval(() => {
      count--;
      setCountdown(count);

      if (count === 0) {
        clearInterval(timer);
        setIsActivated(true);
        setCountdown(null);

        setTimeout(() => {
          Alert.alert(
            "🚨 ALERTA ENVIADO!",
            "Seus contatos de emergência foram notificados com sua localização."
          );
          setIsActivated(false);
        }, 2000);
      }
    }, 1000);
  };

  const cancelSOS = () => {
    setCountdown(null);
    setIsActivated(false);
  };

  return (
    <View style={styles.container}>
      {countdown !== null ? (
        <View style={styles.center}>
          <Text style={styles.countdown}>{countdown}</Text>

          <TouchableOpacity style={styles.cancelBtn} onPress={cancelSOS}>
            <Text style={styles.btnText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      ) : isActivated ? (
        <View style={styles.center}>
          <Animated.View
            style={[
              styles.activeCircle,
              { transform: [{ scale: scaleAnim }] },
            ]}
          >
            <Text style={styles.icon}>📞</Text>
          </Animated.View>

          <Text style={styles.activeText}>Enviando alerta...</Text>
        </View>
      ) : (
        <>
          <TouchableOpacity onPress={handleSOSPress}>
            <View style={styles.sosButton}>
              <Text style={styles.icon}>⚠️</Text>
              <Text style={styles.sosText}>SOS</Text>
            </View>
          </TouchableOpacity>

          <Text style={styles.helperText}>
            Pressione o botão para enviar alerta aos seus contatos
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },

  center: {
    alignItems: "center",
    justifyContent: "center",
  },

  countdown: {
    fontSize: 64,
    fontWeight: "bold",
    color: "red",
    marginBottom: 20,
  },

  cancelBtn: {
    backgroundColor: "gray",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },

  sosButton: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "#e53935",
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
  },

  sosText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },

  icon: {
    fontSize: 40,
    marginBottom: 6,
  },

  activeCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "red",
    alignItems: "center",
    justifyContent: "center",
  },

  activeText: {
    marginTop: 12,
    color: "red",
    fontWeight: "bold",
  },

  helperText: {
    marginTop: 10,
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    paddingHorizontal: 20,
  },
});