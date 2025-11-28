import { Component, OnInit,Input } from '@angular/core';
import { ModalController } from '@ionic/angular';


@Component({
  selector: 'app-modal-bijoux',
  templateUrl: './modal-bijoux.component.html',
  styleUrls: ['./modal-bijoux.component.scss'],
})
export class ModalBijouxComponent implements OnInit {
// Dans ModalBijouxComponent
@Input() receiving_id: string;
@Input() bijouxDetails: any[]; // Assurez-vous de définir le type correct ici

  
  constructor(public modalController: ModalController) { }

  ngOnInit() {}
  closeModal() {
    this.modalController.dismiss();
  }

  formatWithSpace(value: number): string {
    if (value != null && !isNaN(value)) {
      // Si la valeur est supérieure à 1 million, utiliser "M"
      if (value >= 1000000) {
        let formattedValue = (value / 1000000).toFixed(1) + 'M'; // Affiche en millions avec un chiffre après la virgule
        return formattedValue;
      }
      
      // Si la valeur est supérieure ou égale à 1000, utiliser "K"
      else if (value >= 1000) {
        let formattedValue = (value / 1000).toFixed(1) + 'K'; // Affiche en milliers avec un chiffre après la virgule
        return formattedValue;
      }
  
      // Pour les autres valeurs, afficher avec des espaces tous les trois chiffres et gérer les décimales
      let integerPart = Math.floor(value); // Partie entière
      let decimalPart = value % 1; // Partie décimale
      let formattedValue = integerPart.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' '); // Formater avec des espaces
      
      // Si la partie décimale existe, l'ajouter avec deux chiffres après la virgule
      if (decimalPart > 0) {
        formattedValue += (decimalPart.toFixed(2)).slice(1); // Ajoute la partie décimale en format 2 chiffres
      }
  
      return formattedValue;
    }
    return ''; // Si la valeur est invalide, renvoyer une chaîne vide
  }
}
