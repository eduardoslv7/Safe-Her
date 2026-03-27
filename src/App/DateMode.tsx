import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

interface DateInfo {
  id: number;
  location: string;
  dateTime: string;
  personName: string;
  personPhoto: string;
  notes: string;
  emergencyContact: string;
  status: "pending" | "active" | "completed" | "escaped";
  arrivedNotificationSent: boolean;
}

export function DateMode() {
  const [dates, setDates] = useState<DateInfo[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  const [location, setLocation] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [personName, setPersonName] = useState("");
  const [personPhoto, setPersonPhoto] = useState("");
  const [notes, setNotes] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");

  const availableContacts = [
    { id: 1, name: "Mãe", phone: "(11) 98765-1234" },
    { id: 2, name: "Amiga Paula", phone: "(11) 98765-4321" },
    { id: 3, name: "Irmã", phone: "(11) 98765-5678" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    dates.forEach((date) => {
      if (date.status === "pending" && !date.arrivedNotificationSent) {
        const dateObj = new Date(date.dateTime);
        const now = new Date();

        if (now >= dateObj && now.getTime() - dateObj.getTime() < 60000) {
          sendArrivalNotification(date);
        }
      }
    });
  }, [currentDateTime]);

  const sendArrivalNotification = (date: DateInfo) => {
    Alert.alert(
      "Chegada confirmada",
      `${date.personName} chegou em ${date.location}`
    );

    setDates((prev) =>
      prev.map((d) =>
        d.id === date.id
          ? { ...d, arrivedNotificationSent: true, status: "active" }
          : d
      )
    );
  };

  const handleSubmit = () => {
    if (!location || !dateTime || !personName || !emergencyContact) {
      Alert.alert("Erro", "Preencha todos os campos obrigatórios");
      return;
    }

    const newDate: DateInfo = {
      id: Date.now(),
      location,
      dateTime,
      personName,
      personPhoto:
        personPhoto ||
        "https://via.placeholder.com/100",
      notes,
      emergencyContact,
      status: "pending",
      arrivedNotificationSent: false,
    };

    setDates((prev) => [...prev, newDate]);

    setLocation("");
    setDateTime("");
    setPersonName("");
    setPersonPhoto("");
    setNotes("");
    setEmergencyContact("");
    setShowForm(false);

    Alert.alert("Sucesso", "Encontro criado!");
  };

  const handleEscape = (id: number) => {
    Alert.alert(
      "🚨 Emergência",
      "Deseja acionar o botão de fuga?",
      [
        { text: "Cancelar" },
        {
          text: "SIM",
          onPress: () => {
            setDates((prev) =>
              prev.map((d) =>
                d.id === id ? { ...d, status: "escaped" } : d
              )
            );
          },
        },
      ]
    );
  };

  const completeDate = (id: number) => {
    setDates((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, status: "completed" } : d
      )
    );
  };

  const deleteDate = (id: number) => {
    setDates((prev) => prev.filter((d) => d.id !== id));
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Modo Encontro</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setShowForm(!showForm)}
      >
        <Text style={styles.buttonText}>
          {showForm ? "Cancelar" : "Novo Encontro"}
        </Text>
      </TouchableOpacity>

      {showForm && (
        <View style={styles.card}>
          <TextInput
            placeholder="Local"
            value={location}
            onChangeText={setLocation}
            style={styles.input}
          />

          <TextInput
            placeholder="Data/Hora (YYYY-MM-DD HH:mm)"
            value={dateTime}
            onChangeText={setDateTime}
            style={styles.input}
          />

          <TextInput
            placeholder="Nome"
            value={personName}
            onChangeText={setPersonName}
            style={styles.input}
          />

          <TextInput
            placeholder="Observações"
            value={notes}
            onChangeText={setNotes}
            style={styles.input}
          />

          <Picker
            selectedValue={emergencyContact}
            onValueChange={(value) => setEmergencyContact(value)}
          >
            <Picker.Item label="Selecione contato" value="" />
            {availableContacts.map((c) => (
              <Picker.Item
                key={c.id}
                label={`${c.name} - ${c.phone}`}
                value={c.name}
              />
            ))}
          </Picker>

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Salvar</Text>
          </TouchableOpacity>
        </View>
      )}

      {dates.map((date) => (
        <View key={date.id} style={styles.card}>
          <View style={styles.row}>
            <Image
              source={{ uri: date.personPhoto }}
              style={styles.avatar}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{date.personName}</Text>
              <Text>{date.location}</Text>
              <Text>{date.dateTime}</Text>
              <Text>Contato: {date.emergencyContact}</Text>
            </View>
          </View>

          <View style={styles.actions}>
            {(date.status === "pending" ||
              date.status === "active") && (
              <TouchableOpacity
                style={styles.escapeBtn}
                onPress={() => handleEscape(date.id)}
              >
                <Text style={styles.buttonText}>FUGA</Text>
              </TouchableOpacity>
            )}

            {date.status === "active" && (
              <TouchableOpacity
                style={styles.okBtn}
                onPress={() => completeDate(date.id)}
              >
                <Text style={styles.buttonText}>OK</Text>
              </TouchableOpacity>
            )}

            {(date.status === "completed" ||
              date.status === "escaped") && (
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => deleteDate(date.id)}
              >
                <Text style={styles.buttonText}>Excluir</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },

  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#e91e63",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },

  buttonText: { color: "#fff", fontWeight: "bold" },

  row: { flexDirection: "row", gap: 10 },
  avatar: { width: 60, height: 60, borderRadius: 30 },

  name: { fontWeight: "bold", fontSize: 16 },

  actions: { flexDirection: "row", marginTop: 10, gap: 10 },

  escapeBtn: {
    flex: 1,
    backgroundColor: "red",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  okBtn: {
    flex: 1,
    backgroundColor: "green",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  deleteBtn: {
    flex: 1,
    backgroundColor: "gray",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
});