import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_URL = 'http://10.0.2.2:3000/students/';

  //  GET : récupérer tous les étudiants
  const fetchStudents = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(API_URL); 
      setStudents(res.data);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Erreur lors du fetch');
    }
    setLoading(false);
  };

  //  POST : ajouter un étudiant
  const addStudent = async (student) => {
    try {
      
      const payload = {
        nom: student.nom,
        prenom: student.prenom,
        age: student.age,
        telephone: student.telephone,
        sexe: student.sexe
      };

      await axios.post(`${API_URL}ajout`, payload); 
      await fetchStudents(); 
    } catch (err) {
      console.error(err);
      setError(err.message || "Erreur lors de l'ajout");
    }
  };

  //  PUT : modifier un étudiant
  const updateStudent = async (student) => {
    try {
      const payload = {
        nom: student.nom,
        prenom: student.prenom,
        age: student.age,
        telephone: student.telephone,
        sexe: student.sexe
      };

      await axios.put(`${API_URL}${student.id}`, payload); 
      await fetchStudents();
    } catch (err) {
      console.error(err);
      setError(err.message || "Erreur lors de la modification");
    }
  };

  //  DELETE : supprimer un étudiant
  const deleteStudent = async (id) => {
    try {
      await axios.delete(`${API_URL}${id}`); 
      await fetchStudents();
    } catch (err) {
      console.error(err);
      setError(err.message || "Erreur lors de la suppression");
    }
  };

  useEffect(() => {
    fetchStudents(); // on charge les étudiants au démarrage
  }, []);

  return (
    <StudentContext.Provider
      value={{
        students,
        loading,
        error,
        fetchStudents,
        addStudent,
        updateStudent,
        deleteStudent
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};
