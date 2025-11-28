import { Component, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { PostProvider } from 'src/providers/post-provider';

@Component({
  selector: 'app-depot-modal',
  templateUrl: './depot-modal.component.html',
  styleUrls: ['./depot-modal.component.scss'],
})
export class DepotModalComponent {

  @Input() user_id: number;  // Récupéré depuis le composant parent
  @Input() num_compte: string;  // Récupéré depuis le composant parent
  montant: number = 0; // Initialiser le montant à 0

  constructor(private modalController: ModalController,
    private postPvdr: PostProvider,
    ) {}

  async confirmerDepot() {
    const body = {
      aksi: 'insertdepotcard',
      user_id: this.user_id,
      num_compte: this.num_compte,
      montant: this.montant,
      type_paiement: 'Espèce',  // Exemple
      type_operation: 'Depot'
    };
  
    // Envoi des données au serveur
    try {
      const response = await this.postPvdr.postData(body, 'file_aksi.php').toPromise();
      
      // Vérifiez la réponse pour voir si l'insertion a réussi
      if (response.success) {
        console.log('Dépôt réussi:', response);
        // Vous pouvez également afficher une alerte ou un toast pour informer l'utilisateur
        this.alerteDepotReussi();
      } else {
        console.error('Échec du dépôt:', response.message);
        this.alerteDepotEchoue(response.message);
      }
    } catch (error) {
      console.error('Erreur lors de l\'envoi des données:', error);
      this.alerteErreur();
    }
  
    // Fermer le modal après l'insertion
    await this.modalController.dismiss(body);
  }
  

  async closeModal() {
    await this.modalController.dismiss();
  }
  alerteDepotReussi() {
    // Affichez une alerte ou un toast pour informer l'utilisateur du succès
    // Utilisez alertController ou toastController selon votre implémentation
  }
  
  alerteDepotEchoue(message: string) {
    // Affichez une alerte ou un toast avec le message d'échec
  }
  
  alerteErreur() {
    // Affichez une alerte ou un toast pour indiquer qu'une erreur s'est produite
  }
  
}
