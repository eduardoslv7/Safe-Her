import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
} from "react-native";

interface Contact {
  id: number;
  name: string;
  phone: string;
}

export function EmergencyContacts() {
  const [contacts, setContacts] = useState<Contact[]>([
    { id: 1, name: "Mãe", phone: "190" },
    { id: 2, name: "Amiga", phone: "(11) 98765-4321" },
  ]);

  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");

  const removeContact = (id: number) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  const addContact = () => {
    if (!newName || !newPhone) {
      Alert.alert("Erro", "Preencha nome e telefone");
      return;
    }

    const newContact: Contact = {
      id: Date.now(),
      name: newName,
      phone: newPhone,
    };

    setContacts((prev) => [...prev, newContact]);
    setNewName("");
    setNewPhone("");
    setShowAdd(false);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Contatos de Emergência</Text>

        <TouchableOpacity
          onPress={() => setShowAdd(!showAdd)}
          style={styles.addBtn}
        >
          <Text style={{ fontSize: 18 }}>➕</Text>
        </TouchableOpacity>
      </View>

      {/* Form adicionar */}
      {showAdd && (
        <View style={styles.addCard}>
          <TextInput
            placeholder="Nome"
            value={newName}
            onChangeText={setNewName}
            style={styles.input}
          />

          <TextInput
            placeholder="Telefone"
            value={newPhone}
            onChangeText={setNewPhone}
            keyboardType="phone-pad"
            style={styles.input}
          />

          <TouchableOpacity style={styles.saveBtn} onPress={addContact}>
            <Text style={styles.buttonText}>Adicionar</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Lista */}
      {contacts.map((contact) => (
        <View key={contact.id} style={styles.card}>
          <View style={styles.row}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {contact.name[0]}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{contact.name}</Text>
              <Text style={styles.phone}>{contact.phone}</Text>
            </View>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.callBtn}
                onPress={() =>
                  Alert.alert("Ligação", `Ligando para ${contact.phone}`)
                }
              >
                <Text>📞</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => removeContact(contact.id)}
              >
                <Text>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ))}

      {/* Emergência fixa */}
      <View style={styles.footer}>
        <Text style={styles.footerTitle}>Números de Emergência:</Text>

        <View style={styles.footerRow}>
          <Text>190 - Polícia</Text>
          <Text>📞</Text>
        </View>

        <View style={styles.footerRow}>
          <Text>180 - Atendimento à Mulher</Text>
          <Text>📞</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#e91e63",
  },

  addBtn: {
    padding: 8,
    backgroundColor: "#f8bbd0",
    borderRadius: 8,
  },

  addCard: {
    backgroundColor: "#fde4ec",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#f48fb1",
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },

  saveBtn: {
    backgroundColor: "#e91e63",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#fde4ec",
    padding: 10,
    borderRadius: 10,
    marginBottom: 8,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e91e63",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  avatarText: {
    color: "#fff",
    fontWeight: "bold",
  },

  name: {
    fontWeight: "bold",
  },

  phone: {
    color: "#666",
    fontSize: 12,
  },

  actions: {
    flexDirection: "row",
    gap: 8,
  },

  callBtn: {
    backgroundColor: "#c8e6c9",
    padding: 8,
    borderRadius: 6,
  },

  deleteBtn: {
    backgroundColor: "#ffcdd2",
    padding: 8,
    borderRadius: 6,
  },

  footer: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#f8bbd0",
    paddingTop: 10,
  },

  footerTitle: {
    fontSize: 14,
    marginBottom: 6,
    color: "#555",
  },

  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
});