import React from 'react';
import { Modal, View, Text, Button, StyleSheet, ScrollView } from 'react-native';
import { Alert } from 'react-native';

export default function StudentModal({ visible, student, onClose }) {
  if (!student) return null;

  const handleAlert = () => {
    Alert.alert("Info", "Vous consultez les détails de l'étudiant");
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <ScrollView>
            <Text style={styles.title}>Détails de l'étudiant</Text>
            <Text style={styles.label}>Nom : <Text style={styles.value}>{student.nom}</Text></Text>
            <Text style={styles.label}>Prénom : <Text style={styles.value}>{student.prenom}</Text></Text>
            <Text style={styles.label}>Âge : <Text style={styles.value}>{student.age}</Text></Text>
            <Text style={styles.label}>Sexe : <Text style={styles.value}>{student.sexe}</Text></Text>
            <Text style={styles.label}>Téléphone : <Text style={styles.value}>{student.telephone}</Text></Text>
            <Text style={styles.label}>Créé le : <Text style={styles.value}>{student.created_at.toLocaleString()}</Text></Text>
          </ScrollView>
          <View style={{ marginTop: 15 }}>
            <Button title="Fermer" color="#7B61FF" onPress={() => { onClose(); handleAlert(); }} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#00000088',
    justifyContent: 'center',
    alignItems: 'center'
  },
  container: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#7B61FF',
    textAlign: 'center'
  },
  label: {
    fontWeight: 'bold',
    marginVertical: 4,
    color: '#5B3CC4'
  },
  value: {
    fontWeight: 'normal',
    color: '#333'
  }
});