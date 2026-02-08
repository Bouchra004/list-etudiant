export interface Etudiant {
  id: number;           // Identifiant unique de l'étudiant
  nom: string;          // Nom (VARCHAR)
  prenom: string;       // Prénom (VARCHAR)
  age: number;          // Âge (INT)
  telephone: string;    // Téléphone (VARCHAR)
  sexe: string;         // Sexe (VARCHAR, M/F)
  created_at: string;   // Date de création (DATETIME au format 'YYYY-MM-DD HH:MM:SS')
}
