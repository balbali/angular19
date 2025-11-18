import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Utilisateur {
  id?: number;
  userId?: number;
  emailId: string;
  password: string;
  fullName: string;
  mobileNo: string;
  createdAt?: string;
}

const API_BASE = 'http://localhost:5000/api';

@Component({
  selector: 'app-utilisateur',
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './utilisateur.html',
  styleUrl: './utilisateur.scss'
})
export class UtilisateurComponent implements OnInit {
  private http = inject(HttpClient);

  utilisateursListe: Utilisateur[] = [];
  utilisateurObj: Utilisateur = {
    userId: undefined,
    emailId: "",
    password: "",
    fullName: "",
    mobileNo: ""
  };
  
  isEditMode: boolean = false;
  isLoading: boolean = false;
  isSubmitting: boolean = false;
  message: string = '';
  messageType: 'success' | 'error' | 'info' = 'info';

  constructor() {
    this.resetForm();
  }

  ngOnInit() {
    this.getUtilisateurs();
  }
  
  // ✅ ULTRA-RAPIDE : Chargement initial seulement
  getUtilisateurs() {
    if (this.isLoading) return;
    
    this.isLoading = true;
    this.http.get<any>(`${API_BASE}/users`).subscribe({
      next: (res: any) => {
        console.log('Réponse API (GET):', res);
        
        let usersArray: any[] = [];
        
        if (res.users && Array.isArray(res.users)) {
          usersArray = res.users;
        } else if (Array.isArray(res)) {
          usersArray = res;
        } else if (res.data && Array.isArray(res.data)) {
          usersArray = res.data;
        }
        
        this.utilisateursListe = usersArray.map((user: any) => ({
          id: user.userId,
          userId: user.userId,
          emailId: user.emailId,
          password: user.password || '',
          fullName: user.fullName,
          mobileNo: user.mobileNo ? user.mobileNo.toString() : '',
          createdAt: user.created_at || user.createdAt
        }));
        
        this.isLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        console.error('Erreur lors du chargement:', error);
        this.isLoading = false;
        this.showMessage('Erreur lors du chargement des utilisateurs', 'error');
      }
    });
  }
  
  // ✅ ULTRA-RAPIDE : Création sans rechargement
  createUtilisateur() {
    if (!this.validateUserData()) return;

    this.isSubmitting = true;
    this.message = 'Création en cours...';
    this.messageType = 'info';

    const userData = {
      userId: this.utilisateurObj.userId,
      emailId: this.utilisateurObj.emailId.trim(),
      password: this.utilisateurObj.password,
      fullName: this.utilisateurObj.fullName.trim(),
      mobileNo: this.utilisateurObj.mobileNo.toString().trim()
    };

    this.http.post<any>(`${API_BASE}/users`, userData).subscribe({
      next: (res: any) => {
        console.log('Réponse création (POST):', res);
        
        // ✅ AJOUT DIRECT SANS RECHARGEMENT
        const newUser: Utilisateur = {
          id: res.userId || userData.userId,
          userId: res.userId || userData.userId,
          emailId: res.emailId || userData.emailId,
          password: userData.password,
          fullName: res.fullName || userData.fullName,
          mobileNo: res.mobileNo || userData.mobileNo,
          createdAt: res.created_at || new Date().toISOString()
        };

        // Ajout immédiat en tête de liste
        this.utilisateursListe = [newUser, ...this.utilisateursListe];
        
        this.isSubmitting = false;
        this.showMessage('✅ Utilisateur créé avec succès', 'success');
        this.resetForm();
        
        // ✅ SUPPRIMÉ : Pas de rechargement différé
      },
      error: (error: HttpErrorResponse) => {
        console.error('Erreur détaillée création:', error);
        this.isSubmitting = false;
        
        if (error.status === 0) {
          this.showMessage('❌ Impossible de se connecter au serveur', 'error');
        } else if (error.error?.error) {
          this.showMessage(`❌ Erreur: ${error.error.error}`, 'error');
        } else if (error.error?.message) {
          this.showMessage(`❌ Erreur: ${error.error.message}`, 'error');
        } else {
          this.showMessage('❌ Erreur lors de la création', 'error');
        }
      }
    });
  }
  
  // ✅ ULTRA-RAPIDE : Modification sans rechargement
  updateUtilisateur() {
    if (!this.validateUserData()) return;

    this.isSubmitting = true;
    this.message = 'Modification en cours...';
    this.messageType = 'info';

    const userData = {
      emailId: this.utilisateurObj.emailId.trim(),
      password: this.utilisateurObj.password,
      fullName: this.utilisateurObj.fullName.trim(),
      mobileNo: this.utilisateurObj.mobileNo.toString().trim()
    };

    const userId = this.utilisateurObj.userId;

    this.http.put<any>(`${API_BASE}/users/${userId}`, userData).subscribe({
      next: (res: any) => {
        console.log('Réponse modification (PUT):', res);
        
        // ✅ MISE À JOUR DIRECTE SANS RECHARGEMENT
        const index = this.utilisateursListe.findIndex(u => u.userId === userId);
        if (index !== -1) {
          this.utilisateursListe[index] = { 
            ...this.utilisateursListe[index], 
            ...userData
          };
          this.utilisateursListe = [...this.utilisateursListe]; // Trigger change detection
        }
        
        this.isSubmitting = false;
        this.showMessage('✅ Utilisateur modifié avec succès', 'success');
        this.resetForm();
      },
      error: (error: HttpErrorResponse) => {
        console.error('Erreur détaillée modification:', error);
        this.isSubmitting = false;
        this.showMessage(this.getErrorMessage(error, 'modification'), 'error');
      }
    });
  }
  
  // ✅ ULTRA-RAPIDE : Suppression sans rechargement
  deleteUtilisateur(userId: number | undefined) {
    if (!userId) {
      this.showMessage('ID utilisateur invalide', 'error');
      return;
    }

    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      const userToDelete = this.utilisateursListe.find(u => u.userId === userId);
      
      // ✅ SUPPRESSION DIRECTE SANS RECHARGEMENT
      this.utilisateursListe = this.utilisateursListe.filter(u => u.userId !== userId);
      
      this.http.delete(`${API_BASE}/users/${userId}`).subscribe({
        next: () => {
          this.showMessage('✅ Utilisateur supprimé avec succès', 'success');
        },
        error: (error: HttpErrorResponse) => {
          console.error('Erreur suppression:', error);
          // Restauration en cas d'erreur
          if (userToDelete) {
            this.utilisateursListe = [userToDelete, ...this.utilisateursListe];
          }
          this.showMessage(this.getErrorMessage(error, 'suppression'), 'error');
        }
      });
    }
  }
  
  // Éditer un utilisateur
  onEdit(user: Utilisateur) {
    this.isEditMode = true;
    this.utilisateurObj = { ...user };
    this.utilisateurObj.password = this.utilisateurObj.password || '';
    this.message = '';
  }
  
  // Soumettre le formulaire
  onSaveUtilisateur() {
    if (this.isEditMode) {
      this.updateUtilisateur();
    } else {
      this.createUtilisateur();
    }
  }
  
  // Réinitialiser le formulaire
  resetForm() {
    this.isEditMode = false;
    this.isSubmitting = false;
    this.utilisateurObj = {
      userId: undefined,
      emailId: "",
      password: "",
      fullName: "",
      mobileNo: ""
    };
  }
  
  // Annuler l'édition
  cancelEdit() {
    this.resetForm();
    this.showMessage('Modification annulée', 'info');
  }

  // Afficher un message
  private showMessage(msg: string, type: 'success' | 'error' | 'info' = 'info') {
    this.message = msg;
    this.messageType = type;
    
    setTimeout(() => {
      if (this.message === msg) {
        this.message = '';
      }
    }, type === 'error' ? 5000 : 3000);
  }

  // Obtenir un message d'erreur
  private getErrorMessage(error: HttpErrorResponse, operation: string): string {
    if (error.status === 0) {
      return `❌ Impossible de se connecter au serveur. Vérifiez que le backend Express.js est démarré sur le port 5000.`;
    } else if (error.status === 404) {
      return `❌ Endpoint non trouvé. Vérifiez l'URL de l'API.`;
    } else if (error.error?.message) {
      return `❌ ${error.error.message}`;
    } else if (error.error?.error) {
      return `❌ ${error.error.error}`;
    } else if (error.message) {
      return `❌ ${error.message}`;
    } else {
      return `❌ Erreur lors de la ${operation} de l'utilisateur`;
    }
  }

  // Valider les données utilisateur
  private validateUserData(): boolean {
    if (!this.isEditMode && !this.utilisateurObj.userId) {
      this.showMessage('❌ Veuillez saisir un ID utilisateur', 'error');
      return false;
    }

    const requiredFields = [
      { field: this.utilisateurObj.emailId, name: "email" },
      { field: this.utilisateurObj.password, name: "mot de passe" },
      { field: this.utilisateurObj.fullName, name: "nom complet" },
      { field: this.utilisateurObj.mobileNo, name: "téléphone" }
    ];

    for (const required of requiredFields) {
      if (!required.field?.toString().trim()) {
        this.showMessage(`❌ Veuillez saisir un ${required.name}`, 'error');
        return false;
      }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.utilisateurObj.emailId.trim())) {
      this.showMessage('❌ Veuillez saisir un email valide', 'error');
      return false;
    }

    if (this.utilisateurObj.password.length < 3) {
      this.showMessage('❌ Le mot de passe doit contenir au moins 3 caractères', 'error');
      return false;
    }

    const mobileNoStr = this.utilisateurObj.mobileNo.toString().trim();
    if (!/^\d+$/.test(mobileNoStr)) {
      this.showMessage('❌ Le numéro de téléphone ne doit contenir que des chiffres', 'error');
      return false;
    }

    if (mobileNoStr.length < 8) {
      this.showMessage('❌ Le numéro de téléphone doit contenir au moins 8 chiffres', 'error');
      return false;
    }

    return true;
  }

  // Méthode pour tester la connexion à l'API
  testAPIConnection() {
    this.http.get(`${API_BASE}/users`).subscribe({
      next: () => {
        this.showMessage('✅ Connexion à l\'API réussie', 'success');
      },
      error: (error: HttpErrorResponse) => {
        this.showMessage('❌ Impossible de se connecter à l\'API', 'error');
      }
    });
  }

  // FONCTION TRACKBY POUR CORRIGER L'ERREUR DES CLÉS DUPLIQUÉES
  trackByUserId(index: number, user: Utilisateur): number {
    return user.userId || user.id || index;
  }

  // ✅ OPTIONNEL : Rechargement manuel si nécessaire
  forceReload() {
    this.getUtilisateurs();
  }
}