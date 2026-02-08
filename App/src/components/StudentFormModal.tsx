import React, { useState, useContext, useEffect } from 'react';
import { Modal, View, TextInput, Button, StyleSheet, Alert, ScrollView } from 'react-native';
import { StudentContext } from '../context/StudentContext';

export default function StudentFormModal({ visible, onClose, studentToEdit }) {
  const { addStudent, updateStudent } = useContext(StudentContext);

  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [age, setAge] = useState('');
  const [telephone, setTelephone] = useState('');
  const [sexe, setSexe] = useState('');

  useEffect(() => {
    if (studentToEdit) {
      setNom(studentToEdit.nom);
      setPrenom(studentToEdit.prenom);
      setAge(studentToEdit.age.toString());
      setTelephone(studentToEdit.telephone);
      setSexe(studentToEdit.sexe);
    } else {
      setNom('');
      setPrenom('');
      setAge('');
      setTelephone('');
      setSexe('');
    }
  }, [studentToEdit, visible]);

  const handleSubmit = async () => {
    if (!nom || !prenom || !age || !telephone || !sexe) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs !");
      return;
    }

    const data = {
      nom,
      prenom,
      age: parseInt(age),
      telephone,
      sexe,
      // id: studentToEdit ? studentToEdit.id : undefined,
      // created_at: studentToEdit ? studentToEdit.created_at : new Date(),
    };

    try {
      if (studentToEdit) {
        await updateStudent({ ...data, id: studentToEdit.id, created_at: studentToEdit.created_at });
        Alert.alert("Succès", "Étudiant modifié avec succès !");
      } else {
        addStudent(data);
        Alert.alert("Succès", "Étudiant ajouté avec succès !");
      }
       onClose();
    } catch (error) {
      Alert.alert("Erreur", "Impossible de sauvegarder l'étudiant.");
    }
    

   
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <ScrollView>
            <TextInput
              placeholder="Nom"
              value={nom}
              onChangeText={setNom}
              style={styles.input}
            />
            <TextInput
              placeholder="Prénom"
              value={prenom}
              onChangeText={setPrenom}
              style={styles.input}
            />
            <TextInput
              placeholder="Âge"
              value={age}
              onChangeText={setAge}
              style={styles.input}
              keyboardType="numeric"
            />
            <TextInput
              placeholder="Téléphone"
              value={telephone}
              onChangeText={setTelephone}
              style={styles.input}
            />
            <TextInput
              placeholder="Sexe (M/F)"
              value={sexe}
              onChangeText={setSexe}
              style={styles.input}
            />

            <Button
              title={studentToEdit ? "Modifier" : "Ajouter"}
              color="#7B61FF"
              onPress={handleSubmit}
            />
            <Button title="Annuler" onPress={onClose} />
          </ScrollView>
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
    padding: 20
  },
  input: {
    borderWidth: 1,
    borderColor: '#A084FF',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10
  }
});