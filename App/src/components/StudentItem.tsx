import React, { useState, useContext } from 'react';
import { View, Text, Button, StyleSheet, Image, Alert } from 'react-native';
import StudentModal from './StudentModal';
import StudentFormModal from './StudentFormModal';
import { StudentContext } from '../context/StudentContext';

export default function StudentItem({ student }) {
  const { deleteStudent } = useContext(StudentContext);

  const [showDetail, setShowDetail] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  
  const image = {
    url: student.sexe === 'M'
      ? 'https://randomuser.me/api/portraits/men/11.jpg'
      : 'https://randomuser.me/api/portraits/women/11.jpg'
  };

  const handleDelete = () => {
    Alert.alert(
      "Confirmation",
      "Voulez-vous vraiment supprimer cet étudiant ?",
      [
        { text: "Annuler" },
        { text: "Supprimer", onPress: () => deleteStudent(student.id) }
      ]
    );
  };

  return (
    <View style={styles.itemContainer}>
      <View style={styles.info}>
        <Image source={{ uri: image.url }} style={styles.img}/>
        <Text style={styles.name} onPress={() => setShowEdit(true)}>
          {student.nom} {student.prenom}
        </Text>
      </View>

      <View style={styles.buttons}>
        <Button title="✏️" onPress={() => setShowEdit(true)} />
        <Button title="🗑️" onPress={handleDelete} color="red" />
        <Button title="👁️" onPress={() => setShowDetail(true)} />
      </View>

      <StudentModal
        visible={showDetail}
        student={student}
        onClose={() => setShowDetail(false)}
      />

      <StudentFormModal
        visible={showEdit}
        onClose={() => setShowEdit(false)}
        studentToEdit={student}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    marginVertical: 4,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#A084FF',
    alignItems: 'center',
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  img:{
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#A084FF'
  },
  name: { fontSize: 16, fontWeight: '500', color: '#333' },
  buttons: { flexDirection: 'row', gap: 5 },
});
