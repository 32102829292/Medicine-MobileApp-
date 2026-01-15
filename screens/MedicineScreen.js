import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

export default function MedicineScreen({ navigation }) {
  const medicines = [
    { id: 1, name: 'Paracetamol', quantity: 50 },
    { id: 2, name: 'Biogesic', quantity: 30 },
    { id: 3, name: 'Bioflu', quantity: 100 },
    { id: 4, name: 'Decilone', quantity: 20 }
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>All Medicines</Text>

      <View style={styles.cardsContainer}>
        {medicines.map((med) => (
          <TouchableOpacity key={med.id} style={styles.card}>
            <FontAwesome5 name="capsules" size={36} color="#0c2233" />
            <Text style={styles.cardTitle}>{med.name}</Text>
            <Text style={styles.cardSubtitle}>Quantity:{med.quantity}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d7583',
    padding: 16
  },
  header: {
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
    marginVertical: 16,
    color: '#ffffff'
  },
  cardsContainer: {
    flexDirection: 'column',
    alignItems: 'center'
  },
  card: {
    width: '90%',
    backgroundColor: '#fff8f0',
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 8
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 12,
    color: '#0c2233'
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#5a3e36',
    marginTop: 4
  }
});
