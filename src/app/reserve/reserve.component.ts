import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';

import { Camera, CameraOptions, PictureSourceType } from '@ionic-native/camera/ngx';
import { ActionSheetController, AlertController, LoadingController, ModalController, NavController, ToastController } from '@ionic/angular';
import { PostProvider } from '../../providers/post-provider';
import { Network } from '@ionic-native/network/ngx';
import { Dialogs } from '@ionic-native/dialogs/ngx';
import { Storage } from '@ionic/storage';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { WebView } from '@ionic-native/ionic-webview/ngx';
import { File, FileEntry } from '@ionic-native/file/ngx';
@Component({
  selector: 'app-reserve',
  templateUrl: './reserve.component.html',
  styleUrls: ['./reserve.component.scss'],
})
export class ReserveComponent implements OnInit {
  //import
  photoIdentite: string | undefined;
  photoBijou: string | undefined;
  isLoading: boolean = false;

  filenameIdentite: string = '';
  filenameBijou: string = '';
  anggota:any;
  images = [];
  imagess = [];
  montantPrevu:any;
  calcultotal: number = 0; // Déclaration de la propriété calcultotal
  verifstockrangoux=[];
  customerautres:any=[];
  customerautretotals:any[];
  commentaire:String='';
  totalvente:any;
  customerstra:any=[];
  customersstock:any=[];
  item_cost_price:any;
  imagesss = [];
  confprix18imp:any;
  selectedStock: string;
  imageUploaded: boolean = false;
  uploading:boolean=false;

  imagePreview: string | null = null; // Pour afficher l'image sélectionnée
  imageFilePath: string | null = null; // Stocke le chemin réel de l'image

  imagePreview2: string | null = null; // Pour afficher l'image sélectionnée
  imageFilePath2: string | null = null; // Stocke le chemin réel de l'image

  
  codeacces:any;
  personne:any;
  item_id: any;
  term = '';
  identification:any;
  totalpoints:any;
  select1:any;
  totalachats:any;
  totalpoids:any;
  datevente :string='';
  dateventefin:string='';
  img:string ='';
  imgtest:string='';
  imgtest2:string='';
  imgtest3:string='';
  imgg:string='';
  imggg:string='';
  heure : Date = new Date();
  name2: string = '';
  dataFound: boolean; 
  num_barcode :string ='';
  num_achat:any;
  boutique:string='';
 
  poids18imp:any=0;
  amount18imp:any=0;
  poids18local:any=0;
  amount18local:any=0;
  imgg2:string='';
  poids14local:any=0;
  amount14local:any=0;
  poids21imp:any=0;
  amount21imp:any=0;
  poids22imp:any=0;
  amount22imp:any=0;
  autreContenus:any;
  poidsargent:any=0;
  //14 et stone
  amount14k:any=0;
  poids14k:any=0;
  confprix14k:any=0;
  poidsstone:any=0;
  amountstone:any=0;
  confprixstone:any=0;
  user_id:any;
  user_id2:any;
  // fin 14 et stone
  amountargent1:any=0;
  amountargent1or:any=0;
  poidsargentor:any=0;
  poidsargent1or:any=0;
  amountargentor:any=0;
  
  item_unit_price: number=0 ;
  systeme_vente:string='';
  id: number;
  prix_du_g:number;
  prix_vente_g:number;
  poidsvendu:number;
  messerreur:string ='';
  confprix18loc: any;
  confprix18brute: any;
  confprix21k: any;
  confprixargent: any;
  confprixargentor: any;
  confprix22k: any;
  confprixautre: any;

  pic_filename:any;
  pic_filename1:any;
  pic_filename2:any;
  showContent = {
    section1: false,
    section2: false,
    section3: false, // Add more sections if needed
    // ...
  };
  toggleContent(section: string) {
    // Inverse l'état de visibilité de la section
    this.showContent[section] = !this.showContent[section];
  }

  //fin import
  formattedRemainingTime: string = '';
  totalPoids: number = 0;
  totalMontant: number = 0;
  prixRachat: number = 0;
    

  @Input() supplier_name: string;
  @Input() phone: any;
  @Input() poids: any;
  @Input() amount: any;
  @Input() confprix: any;
  retrievalDate: string;
  poidsInfo: any[] = [];
  amountInfo: any[] = [];
  confprixInfo: any[] = [];

  constructor(private modalController: ModalController,
    private camera: Camera,
    private postPvdr: PostProvider,

    private router: Router,

    public network:Network,
    private storage: Storage,
      public dialog:Dialogs,
      public toastController: ToastController,
      public loadingController: LoadingController,
      private alertController: AlertController,
      private http: HttpClient,
      private loadingCtrl: LoadingController,
      private cdr: ChangeDetectorRef,
      private webview: WebView,
      private file: File,
      private actionSheetController: ActionSheetController
    ) {}

  ngOnInit() {
    // Calculer les totaux
    this.totalPoids = this.calculateTotal(this.poids);
    this.totalMontant = this.calculateTotal(this.amount);
    console.log("Valeur de supplier_name avant ouverture du modal :", this.supplier_name);
  
      console.log('Montants reçus dans le modal:', this.amount);
  
  
    console.log("Données poids avant calcul :", this.poids);
this.totalPoids = this.calculateTotal(this.poids);
console.log("Total poids calculé :", this.totalPoids);
console.log("Total Montant calculé :", this.totalMontant);


  }


  async selectImage() {
    const actionSheet = await this.actionSheetController.create({
      header: "Veuillez choisir la photo de l'achat et des bijoux",
      buttons: [
        {
          text: 'Prendre une Photo de l\'achat ',
          handler: () => {
            this.takePicture(this.camera.PictureSourceType.CAMERA);
          }
        },
        {
          text: 'Annuler',
          role: 'cancel'
        }
      ]
    });
    await actionSheet.present();
  }


  async selectImage2() {
    const actionSheet = await this.actionSheetController.create({
      header: "Veuillez choisir la photo de la piece et de votre piece",
      buttons: [
        {
          text: 'Prendre une Photo de la piece',
          handler: () => {
            this.takePicture2(this.camera.PictureSourceType.CAMERA);
          }
        },
        {
          text: 'Annuler',
          role: 'cancel'
        }
      ]
    });
    await actionSheet.present();
  }

  takePicture(sourceType: PictureSourceType) {
    const options: CameraOptions = {
      quality: 80,
      destinationType: this.camera.DestinationType.FILE_URI, // Retourne un chemin de fichier
      encodingType: this.camera.EncodingType.JPEG,
      mediaType: this.camera.MediaType.PICTURE,
      sourceType: sourceType,
      correctOrientation: true
    };
  
    this.camera.getPicture(options).then(imagePath => {
      console.log("Image URI brute :", imagePath);
  
      // Désactiver les champs dès la capture de l’image
      this.uploading = true;
  
      // Convertir l'image pour un affichage correct
      this.file.resolveLocalFilesystemUrl(imagePath).then((fileEntry: FileEntry) => {
        this.imageFilePath = fileEntry.nativeURL;
        this.imagePreview = this.webview.convertFileSrc(fileEntry.nativeURL);
        console.log("Image URI après conversion :", this.imagePreview);
        this.cdr.detectChanges();
  
        // 📤 **Lancer le téléchargement automatiquement**
        this.uploadImage();
  
      }).catch(err => {
        console.error('Erreur lors de la résolution du chemin de l’image', err);
        this.presentToast('Erreur lors de l’affichage de l’image');
        this.uploading = false; // Réactiver les champs en cas d’erreur
      });
  
    }).catch(error => {
      console.error('Erreur lors de la capture d’image', error);
      this.presentToast('Erreur lors de la capture d’image');
    });
  }
  
  takePicture2(sourceType: PictureSourceType) {
    const options: CameraOptions = {
      quality: 80,
      destinationType: this.camera.DestinationType.FILE_URI, // Retourne un chemin de fichier
      encodingType: this.camera.EncodingType.JPEG,
      mediaType: this.camera.MediaType.PICTURE,
      sourceType: sourceType,
      correctOrientation: true
    };
  
    this.camera.getPicture(options).then(imagePath => {
      console.log("Image URI brute :", imagePath);
  
      // Désactiver les champs dès la capture de l’image
      this.uploading = true;
  
      // Convertir l'image pour un affichage correct
      this.file.resolveLocalFilesystemUrl(imagePath).then((fileEntry: FileEntry) => {
        this.imageFilePath = fileEntry.nativeURL;
        this.imagePreview2 = this.webview.convertFileSrc(fileEntry.nativeURL);
        console.log("Image URI après conversion :", this.imagePreview2);
        this.cdr.detectChanges();
  
        // 📤 **Lancer le téléchargement automatiquement**
        this.uploadImage2();
  
      }).catch(err => {
        console.error('Erreur lors de la résolution du chemin de l’image', err);
        this.presentToast('Erreur lors de l’affichage de l’image');
        this.uploading = false; // Réactiver les champs en cas d’erreur
      });
  
    }).catch(error => {
      console.error('Erreur lors de la capture d’image', error);
      this.presentToast('Erreur lors de la capture d’image');
    });
  }
  

  async presentToast(text: string) {
    const toast = await this.toastController.create({
      message: text,
      position: 'bottom',
      duration: 2000
    });
    toast.present();
  }
  convertFileToBase64(imagePath: string) {
    return new Promise((resolve, reject) => {
      this.file.resolveLocalFilesystemUrl(imagePath).then(entry => {
        (entry as FileEntry).file(file => {
          const reader = new FileReader();
          reader.onloadend = () => {
            const imgBase64 = (reader.result as string).split(',')[1]; // Supprimer le préfixe `data:image/...`
            resolve(imgBase64);
          };
          reader.onerror = error => reject(error);
          reader.readAsDataURL(file);
        });
      }).catch(err => reject(err));
    });
  }
  
  

  // ☁️ Envoyer la photo au serveur
  // ☁️ Envoyer la photo au serveur
async uploadImage() {
  if (!this.imageFilePath) {
    this.presentToast('Aucune image sélectionnée');
    return;
  }

  this.uploading = true; // Désactiver les champs

  const loading = await this.loadingCtrl.create({
    message: 'Téléchargement de l’image...',
  });
  await loading.present();

  try {
    const base64Image = await this.convertFileToBase64(this.imageFilePath);

    let body = {
      aksi: 'upload_image',
      image: base64Image, // Envoyer l'image encodée en base64
      filename: this.pic_filename || `${Date.now()}.jpg`
    };

    this.postPvdr.postData(body, 'file_aksiim.php').subscribe(async (data) => {
      await loading.dismiss();
      this.uploading = false; // Réactiver les champs après upload

      if (data.success && data.filename) {
        this.pic_filename = data.filename; // Mettre à jour avec le nom de l'image (pas le chemin complet)
        this.presentToast('Image téléchargée avec succès');
      } else {
        this.presentToast('Échec du téléchargement');
      }
    }, async () => {
      await loading.dismiss();
      this.uploading = false;
      this.presentToast('Erreur lors du téléchargement');
    });

  } catch (error) {
    await loading.dismiss();
    this.uploading = false;
    this.presentToast('Erreur de conversion de l’image');
  }
}


// ☁️ Envoyer la photo au serveur
async uploadImage2() {
  if (!this.imageFilePath) {
    this.presentToast('Aucune image sélectionnée');
    return;
  }

  this.uploading = true; // Désactiver les champs

  const loading = await this.loadingCtrl.create({
    message: 'Téléchargement de l’image...',
  });
  await loading.present();

  try {
    const base64Image = await this.convertFileToBase64(this.imageFilePath);

    let body = {
      aksi: 'upload_image',
      image: base64Image, // Envoyer l'image encodée en base64
      filename2: this.pic_filename2 || `${Date.now()}.jpg`
    };

    this.postPvdr.postData(body, 'file_aksiim2.php').subscribe(async (data) => {
      await loading.dismiss();
      this.uploading = false; // Réactiver les champs après upload

      if (data.success && data.filename2) {
        this.pic_filename2 = data.filename2; // Mettre à jour avec le nom de l'image (pas le chemin complet)
        this.presentToast('Image téléchargée avec succès');
      } else {
        this.presentToast('Échec du téléchargement');
      }
    }, async () => {
      await loading.dismiss();
      this.uploading = false;
      this.presentToast('Erreur lors du téléchargement');
    });

  } catch (error) {
    await loading.dismiss();
    this.uploading = false;
    this.presentToast('Erreur de conversion de l’image');
  }
}


  ionViewWillEnter() {
 
    this.storage.get('session_storage').then((res) => {
      this.anggota = res;
      this.user_id = this.anggota.user_id;
      this.codeacces=this.anggota.codeacces;
      this.personne=this.anggota.personne;
      this.user_id2 = this.anggota.user_id;
    
      this.identification=this.anggota.identification;
    });
  }


  calculateTotal(data: any): number {
    console.log("Données reçues pour le calcul :", data);
    let total = 0;
    for (let key in data) {
      if (data[key] > 0) {
        console.log(`Ajout de ${data[key]} au total pour ${key}`);
      }
      total += Number(data[key] || 0); // Convertit et évite NaN
    }
    console.log("Total final calculé :", total);
    return total;
  }
  

  onDateSelected() {
    this.calculateDaysRemaining();
    this.prixRachat = this.totalMontant * 0.95; // Exemple : Prix de rachat = 95% du montant total
  }


  
  
  // Function to take a photo based on the type (either 'identite' or 'bijou')
 // Function to take a photo based on the type (either 'identite' or 'bijou')
 
  
  // Méthode pour convertir le base64 en Blob
  
  

  
  
  

  calculateDaysRemaining() {
    if (this.retrievalDate) {
      const today = new Date();
      const retrieval = new Date(this.retrievalDate);

      today.setHours(0, 0, 0, 0);
      retrieval.setHours(0, 0, 0, 0);

      const timeDiff = retrieval.getTime() - today.getTime();
      let totalDays = Math.ceil(timeDiff / (1000 * 3600 * 24));

      const years = Math.floor(totalDays / 365);
      totalDays %= 365;
      const months = Math.floor(totalDays / 30);
      const days = totalDays % 30;

      let formattedTime = 'Récupération prévue dans ';
      if (years > 0) {
        formattedTime += `${years} an${years > 1 ? 's' : ''} `;
      }
      if (months > 0) {
        formattedTime += `${months} mois `;
      }
      if (days > 0 || (years === 0 && months === 0)) {
        formattedTime += `${days} jour${days > 1 ? 's' : ''}`;
      }

      this.formattedRemainingTime = formattedTime;
    } else {
      this.formattedRemainingTime = '';
    }
  }

  dismiss() {
    this.modalController.dismiss();
  }

  onFileSelected(event: any) {
    console.log(event.target.files[0]);
  }

  onIdFileSelected(event: any) {
    console.log(event.target.files[0]);
  }

  getKeys(obj: any): string[] {
    return obj ? Object.keys(obj) : [];
  }
  
  getMontantKey(poidsKey: string): string {
    return `amount${poidsKey.replace('poids', '')}`;
  }
  
  
  
  
  async updateProses(calcultotal, supplier_name, commentaire) {
    try {
      this.isLoading = true;  // Mettre le bouton en état de chargement
  
      // Générer des noms de fichiers uniques pour les images
  
      // Création de l'objet body avec les données nécessaires
      let body = {
        aksi: 'updateachatbessre2',
        calcultotal: this.totalMontant,
        supplier_name: this.supplier_name,
        phone:this.phone,
        date_rec:this.retrievalDate,
        prix_rachat:this.montantPrevu,
     
      // Valeur de l'image bijou
        identification: this.identification,
        date: this.heure,
        codeacces: this.codeacces,
        personne: this.personne,
        num_barcode: this.num_achat,
        num_achat: this.num_achat,
        commentaire: commentaire,
        pic_filename:this.pic_filename,
        pic_filename2:this.pic_filename2

      };
  
      // Ajouter les poids et les montants associés
    Object.keys(this.poids).forEach(key => {
      if (this.poids[key] > 0) {
        body[key] = this.poids[key]; // Ajout du poids
        let montantKey = `amount${key.replace('poids', '')}`; // Clé montant associée
        if (this.amount[montantKey]) {
          body[montantKey] = this.amount[montantKey]; // Ajout du montant
        }
        console.log(`Key: ${key}, Poids: ${this.poids[key]}, MontantKey: ${montantKey}, Montant: ${this.amount[montantKey] || 'Non trouvé'}`);
      }
    });
  
    console.log("Final Body envoyé:", JSON.stringify(body));
  
  
      // Envoi de la requête avec les données
      this.postPvdr.postData(body, 'file_aksi.php').subscribe(async data => {
        console.log("Réponse du serveur:", data);
  
        if (data.success) {
          // Fermer le modal et rediriger l'utilisateur après une réponse positive
          this.fermerModal();
          this.router.navigate(['/customer']);
          const toast = await this.toastController.create({
            message: 'Achat bien effectué avec succès',
            duration: 2000
          });
          toast.present();
        } else {
          const toast = await this.toastController.create({
            message: 'Ce numéro de sachet est déjà utilisé',
            duration: 2000
          });
          toast.present();
        }
  
        this.isLoading = false;  // Désactiver le chargement une fois la requête terminée
      });
  
    } catch (error) {
      // Gérer les erreurs liées à l'upload des images
      console.error("Erreur lors de l'upload des images:", JSON.stringify(error)); // Log détaillé de l'erreur
      const toast = await this.toastController.create({
        message: 'Échec de l\'upload des images : ' + (error.message || 'Erreur inconnue'),
        duration: 2000
      });
      toast.present();
  
      this.isLoading = false;  // Désactiver le chargement en cas d'erreur
    }
  }
  
  // Fonction pour générer un nom unique pour chaque image
  generateUniqueFilename(extension: string): string {
    const uniqueId = Math.random().toString(36).substr(2, 9);  // Génère un identifiant aléatoire
    const timestamp = Date.now();  // Récupère le timestamp actuel
    return `${timestamp}${uniqueId}.${extension}`;  // Combine le timestamp et l'ID aléatoire pour le nom du fichier
  }
  


  fermerModal() {
    this.modalController.dismiss();
  }
}
