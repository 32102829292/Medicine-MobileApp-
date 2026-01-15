import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

export default function PatientScreen({ navigation }) {
  const patients = [
    { id: 1, name: 'Gels Brillon', room: '101' },
    { id: 2, name: 'Marites Test', room: '102' }
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Patients</Text>

      <View style={styles.cardsContainer}>
        {patients.map((patient) => (
          <TouchableOpacity key={patient.id} style={styles.card}>
            <FontAwesome5 name="user-injured" size={36} color="#0c2233" />
            <Text style={styles.cardTitle}>{patient.name}</Text>
            <Text style={styles.cardSubtitle}>Room: {patient.room}</Text>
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
