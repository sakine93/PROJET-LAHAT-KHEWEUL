import { Component, OnInit ,Input} from '@angular/core';
import { AlertController, LoadingController, ModalController, NavController, ToastController } from '@ionic/angular';
import { QRScanner, QRScannerStatus } from '@ionic-native/qr-scanner/ngx';
import { BarcodeScanner,BarcodeScannerOptions } from '@ionic-native/barcode-scanner/ngx';
import { PostProvider } from '../../providers/post-provider';
import { Network } from '@ionic-native/network/ngx';
import { Dialogs } from '@ionic-native/dialogs/ngx';
import { Storage } from '@ionic/storage';
import { Flashlight } from '@ionic-native/flashlight/ngx';
import { NativeAudio } from '@ionic-native/native-audio/ngx';
import { Router } from '@angular/router';
import { BijouxetatComponent } from '../bijouxetat/bijouxetat.component';
import { ReserveComponent } from '../reserve/reserve.component';

@Component({
  selector: 'app-ventepage',
  templateUrl: './ventepage.page.html',
  styleUrls: ['./ventepage.page.scss'],
})
export class VentepagePage implements OnInit {
  images = [];
  imagess = [];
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
  supplier_name:any;
  phone:any;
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
  amount:number=0;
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
  // fin 14 et stone
  amountargent1:any=0;
  amountargent1or:any=0;
  poidsargentor:any=0;
  poidsargent1or:any=0;
  amountargentorr:any=0;
  
  item_unit_price: number=0 ;
  systeme_vente:string='';
  id: number;
  prix_du_g:number;
  prix_vente_g:number;
  poids:number;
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
  @Input() titre: string;
  referenceVente: number;
  scannedData: any;
  codeacces:any;
  personne:any;
  item_id: any;
  term = '';
  identification:any;
  item_location:any;
  public showCamera = false;
  public textScanned: any = '';
  isFlashlight = false;

customers: any = [];
customerss:any=[];
quantity: number = 0;

stockname:string='';
anggota: any;
user_id:any;
user_id2:any;
location_id:number=0;
public item_locationss: number ;

customersbarcodes: any =[];
infostock:any=[];
infostocktransfert=[];
infosventes:any=[];
limit: number = 10;
start: number = 0;
pet:any;
pett3:any;
  totallus:any;
  totalstock:any;
  totalstockpoids:any;
  totalstockpiece:any;
  totalstocklus:any;
  nbrepiece:any;
  full_name:any;
  nbre:any;
  require:any;
  cameraActive: boolean = false; // Ajout de la variable cameraActive

  constructor(
    private modalController: ModalController,
    private qrScanner: QRScanner,
    private storage: Storage,
    private barcodeScanner: BarcodeScanner,
    private postPvdr: PostProvider,
    private alertCtrl:AlertController,
    private router: Router,
    private navController: NavController,
    public network:Network,
    private torchLight: Flashlight,
    private nativeAudio: NativeAudio, 
      public dialog:Dialogs,
      public toastController: ToastController,
      public loadingController: LoadingController,
      private alertController: AlertController,
    ) {
      Object.keys(this.showContent).forEach(section => this.showContent[section] = false);
      this.pett3='rangoux';
    }

  fermerModal() {
    this.modalController.dismiss();
  }
  dismissModala(){
    this.modalController.dismiss();
  }
  ngOnInit() {

    // Initialiser le scanner QR lorsque le composant est créé
   
  }
  ionViewDidEnter() {
   // this.scannerVente();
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

  ionViewWillEnter() {
    this.customers = [];
    this.customersbarcodes = [];
    this.customersstock=[];
    this.infostock=[];
    this.infosventes=[];
    this.start = 0;
    this.loadCustomer();
    this.loadAchats2();
    this.loadCustomerbijoux();
    this.storage.get('session_storage').then((res) => {
      this.anggota = res;
      this.user_id = this.anggota.user_id;
      this.codeacces=this.anggota.codeacces;
      this.personne=this.anggota.personne;
      this.user_id2 = this.anggota.user_id;
      this.full_name = this.anggota.full_name;
      this.item_location = this.anggota.item_location;
      this.identification=this.anggota.identification;
    });
  }

  doRefresh(event) {
    setTimeout(() => {
      this.loadAchats2();
      this.ionViewWillEnter();
      //this.controle();
      event.target.complete();
    }, 500);
  }

  loadData(event: any) {
    this.start += this.limit;
    setTimeout(() => {
    this.loadCustomer().then(() => {
    event.target.complete();
    });
    }, 500);
  }


  //


  loadCustomer() {
    return new Promise(resolve => {
//pour les rapports de ventes


let bodyv = {
  aksi: 'getdatavente',
  limit : this.limit,
  start : this.start,
  codeacces : this.codeacces,
  datevente : this.datevente,
  dateventefin:this.dateventefin,
  item_location : this.item_location,
};

let bodylistebijoux = {
  aksi: 'getdatabijouxboutique',
  limit : this.limit,
  start : this.start,
  codeacces : this.codeacces,
  identification:this.identification,
  boutique:this.selectedStock,
  datevente : this.datevente,
  dateventefin:this.dateventefin,
  item_location : this.item_location,
};

let body2v = {
  aksi: 'gettotal',
  limit : this.limit,
  start : this.start,
  codeacces : this.codeacces,
  item_location : this.item_location,
};
let body3v = {
  aksi: 'gettotalventeautres',
  limit : this.limit,
  start : this.start,
  codeacces : this.codeacces,
  datevente : this.datevente,
  dateventefin:this.dateventefin,
  item_location : this.item_location,
};
let body4v = {
  aksi: 'gettotalventeautrestotal',
  limit : this.limit,
  start : this.start,
  codeacces : this.codeacces,
  datevente : this.datevente,
  dateventefin:this.dateventefin,
  item_location : this.item_location,
};


//fin rapport de ventes


      let body = {
        aksi: 'gettotalstock',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
      };

      let body2 = {
        aksi: 'gettotallus',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        //item_location : this.item_location,
      };
       let body3 = {
        aksi: 'gettotalnonlus',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
      };
      let body4 = {
        aksi: 'gettotalvalide',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
      };

      let body5 = {
        aksi: 'gettotalbarcode',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
      };
      let body6 = {
        aksi: 'gettotalbarcodevitrine',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
      };
      

      //pour les ventes

      this.postPvdr.postData(bodyv, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
          this.nbre =0;
          this.totalpoints +=customer.etatprix;
          this.customers.push(customer);
         
        }
        resolve(true);
      });
      this.postPvdr.postData(bodylistebijoux, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
          this.nbre =0;
         // this.totalpoints =this.customersstock.etatprix;
          this.customersstock.push(customer);
         
        }
        resolve(true);
      });

      this.postPvdr.postData(body2v, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
          this.nbre =0;
          this.totalvente =customer.totalvente;
          this.nbrepiece= customer.nbrepiece;
        
         
        }

        
        resolve(true);
      });
      this.postPvdr.postData(body3v, 'file_aksi.php').subscribe(data => {
        for (let customerautre of data.result) {
         
          this.customerautres.push(customerautre);
         
        }
        resolve(true);
      });
      this.postPvdr.postData(body4v, 'file_aksi.php').subscribe(data => {
        for (let customerautretotal of data.result) {
         
          this.customerautretotals.push(customerautretotal);
         
        }
        resolve(true);
      });

      
  

      //fin pour les ventes

      this.postPvdr.postData(body, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
         
          this.customers.push(customer);
         
        }
        resolve(true);
      });

      this.postPvdr.postData(body2, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
          this.nbre =0;
          this.totallus = customer.totallus;
         // this.nbrepiece= customer.nbrepiece;
        
         
        }
        resolve(true);
      });

      this.postPvdr.postData(body3, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
          this.nbre =0;
          this.totalstock = customer.totalstock;
         // this.nbrepiece= customer.nbrepiece;
        
         
        }
        resolve(true);
      });

      this.postPvdr.postData(body4, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
          this.nbre =0;
          this.totalstocklus = customer.totalstocklus;
         // this.nbrepiece= customer.nbrepiece;
        
         
        }
        resolve(true);
      });

      this.postPvdr.postData(body5, 'file_aksi.php').subscribe(data => {
        for (let customerb of data.result) {
         
          this.customersbarcodes.push(customerb);
      
          this.totalstock = parseFloat(customerb.totalstock).toFixed(0);
        }
        resolve(true);
        
      });

      this.postPvdr.postData(body6, 'file_aksi.php').subscribe(data => {
        for (let customerp of data.result) {
         
         // this.customersbarcodes.push(customerp);
          this.verif();
          this.totalstockpoids = parseFloat(customerp.totalstockpoids).toFixed(2);
          this.totalstockpiece = parseFloat(customerp.totalstockpiece).toFixed(0);
        }
        resolve(true);
        
      });


    });
  }

 
  

  updateItems(id,category,type_or) {
    alert(id+category+type_or);
    this.router.navigate(['/updateitem/' + id + '/' + category + '/' + type_or+ '/']);
   // this.router.navigate(['customer']);
  }

  verifbarcode() {
    this.loadCustomerbijoux();
  }
  
  async openBijouxEtatModal(venteInfo) {
    //alert('Données à transmettre à la modale :' + JSON.stringify(venteInfo));
    const modal = await this.modalController.create({
      component: BijouxetatComponent,
      componentProps: {
        venteInfo: venteInfo
      }
    });
    return await modal.present();
  }
  veriftransfert(){
    this.infostocktransfert = [];
    this.ionViewWillEnter();
  }
  
  showArticles(){
    //alert(this.selectedStock);
this.ionViewWillEnter();

  }
  loadCustomerbijoux() {
    let body = {
      aksi: 'getbijouxinfostock',
      limit: this.limit,
      start: this.start,
      codeacces: this.term,
      user_id2: this.user_id2,
      boutique:this.selectedStock,
      item_location: this.item_location,
    };
  
    let bodyt = {
      aksi: 'getbijouxtransfert',
      limit: this.limit,
      start: this.start,
      user_id2: this.user_id2,
      codeacces:this.codeacces,
      item_location: this.item_location,
    };
  
    let body1 = {
      aksi: 'getbijouxinfovente',
      limit: this.limit,
      start: this.start,
      user_id2: this.user_id2,
      codeacces: this.item_id, // Assurez-vous que this.item_id est correctement défini
      item_location: this.item_location,
    };
  
    this.postPvdr.postData(body, 'file_aksi.php').subscribe(data => {
      this.infostock = data.result;
    });
  
    this.postPvdr.postData(bodyt, 'file_aksi.php').subscribe(data => {
      this.infostocktransfert = [];
      this.infostocktransfert = data.result;
   
    });
  
    this.postPvdr.postData(body1, 'file_aksi.php').subscribe(data => {
      this.infosventes = data.result;
  
      if (this.infosventes && this.infosventes.length > 0) {
        this.openBijouxEtatModal(this.infosventes[0]);
      } else {
        // Aucune donnée disponible pour ouvrir la modal.
      }
  
      // Afficher le user_id récupéré dans une alerte
     // alert('User ID récupéré : ' + this.user_id);
    });
  }
  
  
  

  async verif(){
    const loading = await this.loadingController.create({
      cssClass: 'my-custom-class',
      message: 'Mise a jour des données en cours...',
      duration: 1000
    });
    await loading.present();

    const { role, data } = await loading.onDidDismiss();
   // this.loadCustomer();
  }

  controle(){
    var startTime = new Date().getTime();
    var img = new Image();
    img.onload = function() {
        var loadtime = new Date().getTime() - startTime;
       
    };
   
   }
  
   
  playaudio(){
    this.nativeAudio.preloadComplex('right', 'assets/son.wav',3,1,1);
  this.nativeAudio.play('right');
  }
  playaudiofalse(){
    this.nativeAudio.preloadComplex('right', 'assets/false.wav',3,1,1);
  this.nativeAudio.play('right');
  }
  turnOnTorch(){
    if(this.torchLight.available()){
      this.isFlashlight = false;
      this.torchLight.switchOn();
    }else{
      alert("Flashlight doesn't exist");
    }
  }

  turnOffTorch(){
    this.isFlashlight = true;
    this.torchLight.switchOff();
  }

  async erreurboutique(customer) {
    const loading = await this.loadingController.create({
      message: 'Chargement en cours...',
      spinner: 'dots',
      duration: 100
    });
  
    loading.present();
  
    // Exécuter votre processus après le chargement
    this.createdProses(customer.item_id,customer.unit_price, customer.codeboutique, customer.quantity, customer.poids, customer.location_id);
  }

  async fonctionTransfert(customer){
    const loading = await this.loadingController.create({
      message: 'Chargement en cours...',
      spinner: 'dots',
      duration: 100
    });
  
    loading.present();
  
    // Exécuter votre processus après le chargement
    this.createdProsest(customer.item_id,customer.codeboutique, customer.quantity, customer.poids, customer.location_id);
  }
  async chargment() {
    const loading = await this.loadingController.create({
      message: 'Verification en cours...',
      spinner: 'dots',
      duration: 100
    });
  
    loading.present();
  
    // Exécuter votre processus après le chargement
   
  }
  
  closeCamera() {
  //  this.showCamera = false;
    this.qrScanner.hide(); // hide camera preview
    this.qrScanner.destroy();
  //  this.turnOffTorch();
    this.retour();
    
  }

  async createdProses(item_id,unit_price,codeboutique,quantity,poids,location_id) {
    if (this.poids == 0) {
      alert('Erreur Qr code');
       this.closeCamera();
       //this.scanCode();
     }else{
      let body = {
        aksi: 'add',
        //comment : this.comment,
        item_id : item_id,
       // sale_status : '1',
       identification:this.identification,
        codeacces:this.codeacces,
        item_cost_price:unit_price,
        quantity:quantity,
         poids:poids,
        item_location:location_id,
        prix_vente_g:this.prix_vente_g,
       
      };
      this.postPvdr.postData(body, 'file_aksi.php').subscribe( async data => {
        var alertpesan = data.msg;
        if (data.success) {
          this.retour();
          
        } else {
          this.playaudiofalse();
          const toast = await this.toastController.create({
            message: 'Erreur Ce bijoux est deja Scanner ',
            duration: 2000
          });
          toast.present();
          this.closeCamera();
        }
        
      });
    
  }
}


async createdProsest(item_id,codeboutique,quantity,poids,location_id) {
  if (this.poids == 0) {
    alert('Erreur Qr code');
     this.closeCamera();
     //this.scanCode();
   }else{
    let body = {
      aksi: 'addt',
      //comment : this.comment,
      item_id : item_id,
     // sale_status : '1',
     identification:this.identification,
      codeacces:this.user_id,
      quantity:quantity,
       poids:poids,
      item_location:location_id,
      prix_vente_g:this.prix_vente_g,
     
    };
    this.postPvdr.postData(body, 'file_aksi.php').subscribe( async data => {
      var alertpesan = data.msg;
      if (data.success) {
        this.retour();
        
      } else {
        this.playaudiofalse();
        const toast = await this.toastController.create({
          message: 'Erreur Ce bijoux est deja Scanner ',
          duration: 2000
        });
        toast.present();
        this.closeCamera();
      }
      
    });
  
}
}

    

  async scannerVente() {
    const options: BarcodeScannerOptions = {
      preferFrontCamera: false,
      showFlipCameraButton: false,
      showTorchButton: true,
      torchOn: false,
      prompt: 'Placer le code-barres dans le cadre pour scanner',
      resultDisplayDuration: 10,
      formats: 'EAN_13,EAN_8,CODE_128,QR_CODE,PDF_417',
      orientation: 'portrait',
    };

    try {
      const barcodeData = await this.barcodeScanner.scan(options);

      if (!barcodeData.cancelled) {
        this.scannedData = barcodeData.text;
        this.item_id = this.scannedData;
        this.qrcodeexist();
      } else {
        this.retour();
      }
    } catch (err) {
      console.error('Erreur lors du scan de code-barres', err);
    }
  }

  vendre() {
    // Logique de vente ici
    console.log('Vente effectuée avec la référence :', this.referenceVente);
    // Fermer le modal après la vente
    this.fermerModal();
  }

  retour() {
    // Logique de retour ici
    this.fermerModal();
    this.router.navigate(['/customer']);
  
   
  }
  fermerCamera() {
    this.cameraActive = false;
  }

  qrcodeexistS() {
    // Logique de vérification du code-barres ici
    console.log('Code-barres existant :', this.item_id);
    // Fermer le modal après la vérification
    this.fermerModal();
  }

  async qrcodeexist() {
   
    this.verifCodes();
    if (this.poids == 0) {
      this.presentLoading();
      
    

    }
   
  }

  async presentLoading() {
    const loading = await this.loadingController.create({
      cssClass: 'my-custom-class',
      message: 'Patienter Un Instant svp ...',
      duration: 2000
    });
    await loading.present();

    const { role, data } = await loading.onDidDismiss();
   // this.showAlert();
  }

 

  async verfivente() {
    const loading = await this.loadingController.create({
      message: 'Vérification en cours...',
      spinner: 'dots',
    });
  
    loading.present();
  
    return new Promise(resolve => {
      let body = {
        aksi: 'getinfoventes',
        user_id: this.user_id,
        item_id: this.item_id,
        item_location: this.item_locationss,
      };
  
      this.postPvdr.postData(body, 'file_aksi.php').subscribe(data => {
        this.customerstra = data.result;
  
        // Vérifier si la requête a renvoyé des résultats
        if (this.customerstra && this.customerstra.length > 0) {
          // Vente impossible, afficher l'alerte
          this.alerteVenteImpossible();
          this.customerss = [];
        } else {
          // Aucun résultat de la requête, vente possible, appeler qrcodeexist
          this.qrcodeexist();
        }
  
        // Cacher le spinner
        loading.dismiss();
        resolve(true);
      });
    });
  }
  
  // Méthode pour afficher l'alerte "Vente impossible"
  async alerteVenteImpossible() {
    const alert = await this.alertController.create({
      header: 'Vente Impossible',
      message: 'Cette Reference est déjà en cours de vente veuillez vous referer a la caisse pour son annulation',
      buttons: ['OK'],
    });
  
    await alert.present();
  }
  
  
  async alerteTransfertNonAutorise() {
    const alert = await this.alertController.create({
      header: 'Alerte',
      message: "Transfert non autorisé. Certains bijoux ne sont pas activé pour le transfert dans la liste .",
      buttons: ['OK']
    });
  
    await alert.present();
  }

  async alerteAucunResultat() {
    // Logique pour afficher une alerte indiquant qu'aucun résultat n'a été trouvé
    const alert = await this.alertController.create({
      header: 'Alerte',
      message: "Aucun résultat trouvé pour la vérification de transfert.",
      buttons: ['OK']
    });
  
    await alert.present();

  }

  async verifCodes() {
    // Afficher le message de chargement
    const loading = await this.loadingController.create({
      message: 'Vérification en cours...',
      duration: 200 // Durée du chargement en millisecondes (1 seconde dans cet exemple)
    });
    await loading.present();
  
    try {
      // Appeler la fonction verifCode()
      await this.verifCode();
    } catch (error) {
      console.error('Une erreur s\'est produite :', error);
    } finally {
      // Fermer le message de chargement une fois que la requête est terminée
      await loading.dismiss();
    }
  }
  
  async verifCode() {
    // Réinitialiser la variable de statut du message
    this.dataFound = false;
    this.customerss = [];
  
    let body = {
      aksi: 'getqrcode',
      item_id: this.item_id,
      item_location: this.item_location,
    };
  
    try {
      // Effectuer la requête HTTP
      const data = await this.postPvdr.postData(body, 'file_aksi.php').toPromise();
      for (let customer of data.result) {
        this.customerss.push(customer);
        this.poids = customer.poids;
        this.quantity = customer.quantity;
        this.prix_vente_g = customer.prix_vente_g;
        this.location_id = customer.location_id;
      }
  
      // Mettre à jour la variable de statut en fonction de la présence de données
      this.dataFound = this.customerss.length > 0;
    } catch (error) {
      console.error('Une erreur s\'est produite lors de la récupération des données :', error);
      throw error; // Propager l'erreur pour la gérer dans la fonction appelante
    }
  }
  
  


  //achats 

  async verifprix18k() {
    var nm1 = parseInt(this.amount18local);
    var nm2 = parseInt(this.amount18imp);
    var nm3 = parseInt(this.amount21imp);
    var nm4 = parseInt(this.amount22imp);
    var nm5 = parseInt(this.amountargent1);
    var nm6 = parseInt(this.amountargentorr);
    var nm7 = parseInt(this.amount14local);
    var nm8 = parseInt(this.amount14k);
    var nm9 = parseInt(this.amountstone);
    var nm10 = parseInt(this.amountargent1or);
  
    // Pour les poids
    var np1 = parseFloat(this.poids18imp);
    var np2 = parseFloat(this.poids18local);
    var np3 = parseFloat(this.poids21imp);
    var np4 = parseFloat(this.poids22imp);
    var np5 = parseFloat(this.poidsargent);
    var np6 = parseFloat(this.poidsargentor);
    var np7 = parseFloat(this.poids14local);
    var np8 = parseFloat(this.poids14k);
    var np9 = parseFloat(this.poidsstone);
    var np10 = parseFloat(this.poidsargent1or);
  
    // Calculs pour les totaux
    var calcultotal: number = +nm1 + +nm2 + +nm3 + +nm4 + +nm5 + +nm6 + +nm7 + nm8 + nm9+nm10;
    var calcultotalpoids: number = +np1 + +np2 + +np3 + +np4 + +np5 + +np6 + +np7 + np8 + np9+np10;
  
    // Création de l'alerte
    const alert = await this.alertCtrl.create({
      header: 'Details Achats',
      message: `Total Achats: ${calcultotal} <br> Total Poids: ${calcultotalpoids}`,
      inputs: [
        {
          type: 'text',
          name: 'supplier_name',
          placeholder: 'Nom et Prenom du client',
        },
        {
          type: 'tel',
          name: 'phone',
          placeholder: 'Telephone',
        }
      ],
      buttons: [
        {
          text: 'Envoyer en Caisse Boutique',
          handler: (res) => {
            if (!this.validatePhone(res.phone)) {
              this.showInvalidPhoneAlert();
              return false;
          }
            this.supplier_name = res.supplier_name;
            this.pic_filename = this.imgtest;
            this.pic_filename1 = this.imgtest2;
            this.pic_filename2 = this.imgtest3;
  
            // Calculs de prix pour chaque catégorie
            var nb118k = this.poids18imp;
            var nb218k = this.amount18imp;
            var nb318k = this.confprix18imp;
            var calcul18k = nb218k / nb118k;
  
            var nb118kloc = this.poids18local;
            var nb218kloc = this.amount18local;
            var nb318kloc = this.confprix18loc;
            var calcul18kloc = nb218kloc / nb118kloc;
  
            var nb121k = this.poids21imp;
            var nb221k = this.amount21imp;
            var nb321k = this.confprix21k;
            var calcul21k = nb221k / nb121k;
  
            var nb14k = this.poids14k;
            var nb214k = this.amount14k;
            var nb314k = this.confprix14k;
            var calcul14k = nb214k / nb14k;
  
            var nbstone = this.poidsstone;
            var nb2stone = this.amountstone;
            var nb3stone = this.confprixstone;
            var calculstone = nb2stone / nbstone;
  
            var nb122k = this.poids22imp;
            var nb222k = this.amount22imp;
            var nb322k = this.confprix22k;
            var calcul22k = nb222k / nb122k;
  
            var nb1argent = this.poidsargent;
            var nb2argent = this.amountargent1;
            var nb3argent = this.confprixargent;
            var calculargent = nb2argent / nb1argent;

            var nb1argentor = this.poidsargent1or;
            var nb2argentor = this.amountargent1or;
            var nb3argentor = this.confprixargentor;
            var calculargentor = nb2argentor / nb1argentor;
  
            var nb1autre = this.poidsargentor;
            var nb2autre = this.amountargentorr;
            var nb3autre = this.confprixautre;
            var calculautre = nb2autre / nb1autre;
  
            var nb1brute = this.poids14local;
            var nb2brute = this.amount14local;
            var nb3brute = this.confprix18brute;
            var calculbrute = nb2brute / nb1brute;
  
            // Vérification des prix et affichage des alertes
            if (calcul18k > nb318k) {
              this.showAutorisationAlert('Boutique',calcultotal,'18k');
            } else if (calcul18kloc > nb318kloc) {
              this.showAutorisationAlert('Boutique',calcultotal,'18 local');
            } else if (calcul14k > nb314k) {
              this.showAutorisationAlert('Boutique',calcultotal,'14k');
            } else if (calculstone > nb3stone) {
              this.showAutorisationAlert('Boutique',calcultotal,'stone');
            } else if (calcul21k > nb321k) {
              this.showAutorisationAlert('Boutique',calcultotal,'21k ');
            } else if (calcul22k > nb322k) {
              this.showAutorisationAlert('Boutique',calcultotal,'22k');
            } else if (calculargent > nb3argent) {
              this.showAutorisationAlert('Boutique',calcultotal,'Argent');
            } else if (calculargentor > nb3argentor) {
              this.showAutorisationAlert('Boutique',calcultotal,'Argent or');
            } else if (calculautre > nb3autre) {
              this.showAutorisationAlert('Boutique',calcultotal,'24k');
            } else if (calculbrute > nb3brute) {
              this.showAutorisationAlert('Boutique',calcultotal,'Brute');
            } else {
              // Appel de la fonction pour "Caisse Boutique"
              this.updateProses(calcultotal, this.supplier_name, this.imgtest, this.imgtest2, this.imgtest3,this.commentaire);
            }
          }
        },
        {
          text: 'Envoyer en Caisse Gros',
          handler: (res) => {
            if (!this.validatePhone(res.phone)) {
              this.showInvalidPhoneAlert();
              return false;
          }
            this.supplier_name = res.supplier_name;
            this.pic_filename = this.imgtest;
            this.pic_filename1 = this.imgtest2;
            this.pic_filename2 = this.imgtest3;
  
            // Calculs de prix pour chaque catégorie
            var nb118k = this.poids18imp;
            var nb218k = this.amount18imp;
            var nb318k = this.confprix18imp;
            var calcul18k = nb218k / nb118k;
  
            var nb118kloc = this.poids18local;
            var nb218kloc = this.amount18local;
            var nb318kloc = this.confprix18loc;
            var calcul18kloc = nb218kloc / nb118kloc;
  
            var nb121k = this.poids21imp;
            var nb221k = this.amount21imp;
            var nb321k = this.confprix21k;
            var calcul21k = nb221k / nb121k;
  
            var nb14k = this.poids14k;
            var nb214k = this.amount14k;
            var nb314k = this.confprix14k;
            var calcul14k = nb214k / nb14k;
  
            var nbstone = this.poidsstone;
            var nb2stone = this.amountstone;
            var nb3stone = this.confprixstone;
            var calculstone = nb2stone / nbstone;
  
            var nb122k = this.poids22imp;
            var nb222k = this.amount22imp;
            var nb322k = this.confprix22k;
            var calcul22k = nb222k / nb122k;
  
            var nb1argent = this.poidsargent;
            var nb2argent = this.amountargent1;
            var nb3argent = this.confprixargent;
            var calculargent = nb2argent / nb1argent;
  
            var nb1argentor = this.poidsargent1or;
            var nb2argentor = this.amountargent1or;
            var nb3argentor = this.confprixargentor;
            var calculargentor = nb2argentor / nb1argentor;
            
            var nb1autre = this.poidsargentor;
            var nb2autre = this.amountargentorr;
            var nb3autre = this.confprixautre;
            var calculautre = nb2autre / nb1autre;
  
            var nb1brute = this.poids14local;
            var nb2brute = this.amount14local;
            var nb3brute = this.confprix18brute;
            var calculbrute = nb2brute / nb1brute;
  
            // Vérification des prix et affichage des alertes
            if (calcul18k > nb318k) {
              this.showAutorisationAlert('Gros',calcultotal,'18k');
            } else if (calcul18kloc > nb318kloc) {
              this.showAutorisationAlert('Gros',calcultotal,'18k local');
            } else if (calcul14k > nb314k) {
              this.showAutorisationAlert('Gros',calcultotal,'14k');
            } else if (calculstone > nb3stone) {
              this.showAutorisationAlert('Gros',calcultotal,'stone');
            } else if (calcul21k > nb321k) {
              this.showAutorisationAlert('Gros',calcultotal,'21k');
            } else if (calcul22k > nb322k) {
              this.showAutorisationAlert('Gros',calcultotal,'22k');
            } else if (calculargent > nb3argent) {
              this.showAutorisationAlert('Gros',calcultotal,'argent');
            }else if (calculargentor > nb3argentor) {
              this.showAutorisationAlert('Gros',calcultotal,'Argent or');
            } else if (calculautre > nb3autre) {
              this.showAutorisationAlert('Gros',calcultotal,'24k');
            } else if (calculbrute > nb3brute) {
              this.showAutorisationAlert('Gros',calcultotal,'brute');
            } else {
              // Appel de la fonction pour "Caisse Gros"
              this.updateProses(calcultotal, this.supplier_name, this.imgtest, this.imgtest2, this.imgtest3,this.commentaire);
            }
          }
        },
        {
          text: 'Réserver Bijoux',
          handler: (res) => {
            if (!this.validatePhone(res.phone)) {
              this.showInvalidPhoneAlert();
              return false;
          }
          this.supplier_name = res.supplier_name;
            this.pic_filename = this.imgtest;
            this.pic_filename1 = this.imgtest2;
            this.pic_filename2 = this.imgtest3;
  
            // Calculs de prix pour chaque catégorie
            var nb118k = this.poids18imp;
            var nb218k = this.amount18imp;
            var nb318k = this.confprix18imp;
            var calcul18k = nb218k / nb118k;
  
            var nb118kloc = this.poids18local;
            var nb218kloc = this.amount18local;
            var nb318kloc = this.confprix18loc;
            var calcul18kloc = nb218kloc / nb118kloc;
  
            var nb121k = this.poids21imp;
            var nb221k = this.amount21imp;
            var nb321k = this.confprix21k;
            var calcul21k = nb221k / nb121k;
  
            var nb14k = this.poids14k;
            var nb214k = this.amount14k;
            var nb314k = this.confprix14k;
            var calcul14k = nb214k / nb14k;
  
            var nbstone = this.poidsstone;
            var nb2stone = this.amountstone;
            var nb3stone = this.confprixstone;
            var calculstone = nb2stone / nbstone;
  
            var nb122k = this.poids22imp;
            var nb222k = this.amount22imp;
            var nb322k = this.confprix22k;
            var calcul22k = nb222k / nb122k;
  
            var nb1argent = this.poidsargent;
            var nb2argent = this.amountargent1;
            var nb3argent = this.confprixargent;
            var calculargent = nb2argent / nb1argent;

            var nb1argentor = this.poidsargent1or;
            var nb2argentor = this.amountargent1or;
            var nb3argentor = this.confprixargentor;
            var calculargentor = nb2argentor / nb1argentor;
  
            var nb1autre = this.poidsargentor;
            var nb2autre = this.amountargentorr;
            var nb3autre = this.confprixautre;
            var calculautre = nb2autre / nb1autre;
  
            var nb1brute = this.poids14local;
            var nb2brute = this.amount14local;
            var nb3brute = this.confprix18brute;
            var calculbrute = nb2brute / nb1brute;

            
            this.supplier_name = res.supplier_name;
            this.phone = res.phone;
            // Vérification des prix et affichage des alertes
            if (calcul18k > nb318k) {
              this.showAutorisationAlert('Reserve',calcultotal,'18k');
            } else if (calcul18kloc > nb318kloc) {
              this.showAutorisationAlert('Reserve',calcultotal,'18 local');
            } else if (calcul14k > nb314k) {
              this.showAutorisationAlert('Reserve',calcultotal,'14k');
            } else if (calculstone > nb3stone) {
              this.showAutorisationAlert('Reserve',calcultotal,'stone');
            } else if (calcul21k > nb321k) {
              this.showAutorisationAlert('Reserve',calcultotal,'21k ');
            } else if (calcul22k > nb322k) {
              this.showAutorisationAlert('Reserve',calcultotal,'22k');
            } else if (calculargent > nb3argent) {
              this.showAutorisationAlert('Reserve',calcultotal,'Argent');
            } else if (calculargentor > nb3argentor) {
              this.showAutorisationAlert('Reserve',calcultotal,'Argent or');
            } else if (calculautre > nb3autre) {
              this.showAutorisationAlert('Reserve',calcultotal,'24k');
            } else if (calculbrute > nb3brute) {
              this.showAutorisationAlert('Reserve',calcultotal,'Brute');
            } else {
              this.openReserveComponent(this.supplier_name);
              this.fermerModal();
            }
          

          }
        }
        ,
        {
          text: "Annuler",
          handler: (res) => {}
        }
      ]
    });
  
    // Affichage de l'alerte
    await alert.present();
  }
  
// ✅ Fonction pour valider le numéro de téléphone
validatePhone(phone: string): boolean {
  const phoneRegex = /^[0-9]{9,12}$/;  // Format pour un numéro entre 9 et 12 chiffres
  return phoneRegex.test(phone);
}

// ✅ Affiche une alerte si le téléphone est invalide
async showInvalidPhoneAlert() {
  const alert = await this.alertCtrl.create({
      header: 'Numéro invalide',
      message: 'Veuillez entrer un numéro de téléphone valide.',
      buttons: ['OK']
  });
  await alert.present();
}

  async openReserveComponent(supplier_name) {
    // Vous transmettez toutes les informations nécessaires pour la réservation
    if (!supplier_name) {
      this.showAlert2();
      return;
  }
  
    const modal = await this.modalController.create({
        component: ReserveComponent,
        componentProps: {
            supplier_name: this.supplier_name,
            phone:this.phone,
            poids: {
                poids18imp: this.poids18imp,
                poids18local: this.poids18local,
                poids21imp: this.poids21imp,
                poids22imp: this.poids22imp,
                poidsargent: this.poidsargent,
                poidsargentor: this.poidsargentor,
                poids14local: this.poids14local,
                poids14k: this.poids14k,
                poidsstone: this.poidsstone,
                poidsargent1or: this.poidsargent1or
            },
            amount: {
                amount18local: this.amount18local,
                amount18imp: this.amount18imp,
                amount21imp: this.amount21imp,
                amount22imp: this.amount22imp,
                amountargent: this.amountargent1,
                amountargentor: this.amountargentorr,
                amount14local: this.amount14local,
                amount14k: this.amount14k,
                amountstone: this.amountstone,
                amountargent1or: this.amountargent1or
            },
            confprix: {
                confprix18imp: this.confprix18imp,
                confprix18loc: this.confprix18loc,
                confprix21k: this.confprix21k,
                confprix14k: this.confprix14k,
                confprixstone: this.confprixstone,
                confprix22k: this.confprix22k,
                confprixargent: this.confprixargent,
                confprixargentor: this.confprixargentor,
                confprixautre: this.confprixautre,
                confprix18brute: this.confprix18brute
            }
        },
        cssClass: 'custom-modals',
    });

    modal.onDidDismiss().then((dataReturned) => {
        console.log('Modal dismissed', dataReturned);
    });

    return await modal.present();
}



  // Fonction d'affichage d'une alerte simple
  async showAlert(message: string) {
    const alert = await this.alertCtrl.create({
      header: 'Erreur',
      message: message,
      buttons: ['OK']
    });
    await alert.present();
  }
  
  async showAlert2() {
    const alert = await this.alertController.create({
        header: 'Attention',
        message: 'Veuillez indiquer le client et son numéro d\'abord !',
        buttons: ['OK']
    });
    await alert.present();
}
  // Fonction pour gérer l'alerte d'autorisation de vente
  async showAutorisationAlert(type: string, calcultotal: number, additionalInfo: string) {
    // Crée l'alerte d'autorisation
    const alert = await this.alertCtrl.create({
      header: `Demande d'Autorisation sur le prix - ${type} ${additionalInfo}`,
      message: `Avez-vous l'autorisation d'acheter ce produit à ce prix ?`,
      inputs: [
        {
          name: 'commentaire',
          type: 'text',
          placeholder: 'Veuillez entrer un commentaire valide ?',
        }
      ],
      buttons: [
        {
          text: 'Non',
          role: 'cancel',
          handler: () => {
            console.log('Achat annulé');
          }
        },
        {
          text: 'Oui',
          handler: async (data) => { // Utilisation de 'async' pour gérer la promesse
            if (type === 'Reserve') {
              // Si le type est 'Reserve', ouvrir le composant de réservation
              await this.openReserveComponent(this.supplier_name);
              // Fermer le modal après l'ouverture du composant
           //   this.fermerModal();
              return;
            }
  
            if (data.commentaire && data.commentaire.trim().length >= 10) {
              // Si le commentaire est valide, procéder avec l'achat
              console.log('Achat autorisé avec commentaire :', data.commentaire);
              await this.updateProses(calcultotal, this.supplier_name, this.imgtest, this.imgtest2, this.imgtest3, data.commentaire);
            } else {
              // Si le commentaire n'est pas valide, afficher un message d'erreur
              this.showAlert('Veuillez entrer un commentaire valide pour dire qui vous a donné l\'autorisation d\'abord ?');
              return false; // Empêche la fermeture de l'alerte
            }
          }
        }
      ]
    });
  
    // Afficher l'alerte
    await alert.present();
  }
  
  

  
  
  
  
  

  loadAchats2() {
    return new Promise(resolve => {
      let body = {
        aksi: 'getachatsprix',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
      };

      let body2 = {
        aksi: 'gettotalachats',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
      };

      this.postPvdr.postData(body, 'file_aksi.php').subscribe(data => {
        for (let achat of data.result) {
         this.nbre =0;
         
        
         
        this.confprix18imp=achat.confprix18imp;
        this.confprix18loc=achat.confprix18loc;
        this.confprix18brute=achat.confprix18brute;
        this.confprixargent=achat.confprixargent;
        this.confprix21k=achat.confprix21k;
        this.confprix14k=achat.confprix14k;
        this.confprixstone=achat.confprixstone;
        this.confprix22k=achat.confprix22k;
        this.confprixargentor=achat.confprixargentor;
        this.confprixautre=achat.confprixautre;
   
        
         
        }
        resolve(true);
      });

      this.postPvdr.postData(body2, 'file_aksi.php').subscribe(data => {
        for (let achat of data.result) {
         this.nbre =0;
          this.totalachats =this.amount18imp;
          this.totalpoids =achat.totalpoids;
        
         
        }
        resolve(true);
      });
    });
  }



  loadAchatsstock() {
    return new Promise(resolve => {
      let bodylistebijoux = {
        aksi: 'getdatabijouxboutique',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        identification:this.identification,
        datevente : this.datevente,
        dateventefin:this.dateventefin,
        item_location : this.item_location,
      };

   
      this.postPvdr.postData(bodylistebijoux, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
          this.nbre =0;
         // this.totalpoints =this.customersstock.etatprix;
          this.customersstock.push(customer);
         
        }
        resolve(true);
      });

    
    });
  }


  //fin achats
 // Mettez à jour la fonction validerBijou pour accepter l'item_id comme paramètre
async validerBijou(item_id: string) {
  // Vérifiez que l'item_id n'est pas nul ou vide
  if (!item_id) {
    const toast = await this.toastController.create({
      message: 'L\'ID du bijou n\'est pas trouvé',
      duration: 1000
    });
    toast.present();
    return;
  }

  // Continuer avec la mise à jour si l'item_id est valide
  let body = {
    aksi: 'confirmertransfert',
    item_id: item_id,
    // Autres paramètres...
  };

  this.postPvdr.postData(body, 'file_aksi.php').subscribe(async data => {
    var alertpesan = data.msg;
    if (data.success) {
      // this.router.navigate(['/barcodes']);
      this.ionViewWillEnter();
      const toast = await this.toastController.create({
        message: 'Le transfert est bien confirmé',
        duration: 500
      });
      toast.present();
    } else {
      const toast = await this.toastController.create({
        message: alertpesan,
        duration: 1000
      });
    }
  });
}


async updateProses(calcultotal, supplier_name, imgtest, imgtest2, imgtest3, commentaire) {
  let body = {
    aksi: 'updateachatbess',
    calcultotal: calcultotal,
    supplier_name: supplier_name,
    pic_filename: imgtest,
    pic_filename1: imgtest2,
    pic_filename2: imgtest3,
    identification: this.identification,
    date: this.heure,
    codeacces: this.codeacces,
    personne: this.personne,
    num_barcode: this.num_achat,
    num_achat: this.num_achat,
    commentaire: commentaire, // Inclure le commentaire
    poids18imp: this.poids18imp,
    poids14k: this.poids14k,
    poidsstone: this.poidsstone,
    amount14k: this.amount14k,
    amountstone: this.amountstone,
    amount18imp: this.amount18imp,
    poids18local: this.poids18local,
    amount18local: this.amount18local,
    poids14local: this.poids14local,
    amount14local: this.amount14local,
    poids21imp: this.poids21imp,
    amount21imp: this.amount21imp,
    poids22imp: this.poids22imp,
    amount22imp: this.amount22imp,
    poidsargent: this.poidsargent,
    amountargent1: this.amountargent1,
    poidsargentor: this.poidsargentor,
    poidsargent1or: this.poidsargent1or,
    amountargent1or: this.amountargent1or,
    amountargentor: this.amountargentorr
  };

  this.postPvdr.postData(body, 'file_aksi.php').subscribe(async data => {
    if (data.success) {
      this.fermerModal();
      this.router.navigate(['/customer']);

      const toast = await this.toastController.create({
        message: 'Achat bien effectué avec success',
        duration: 2000
      });
      toast.present();
    } else {
      const toast = await this.toastController.create({
        message: 'Ce numero de sachet est deja utilisé',
        duration: 2000
      });
      toast.present();
    }
  });
}

async updateProses2(calcultotal, supplier_name, imgtest, imgtest2, imgtest3, commentaire) {
  let body = {
    aksi: 'updateachatbess',
    calcultotal: calcultotal,
    supplier_name: supplier_name,
    pic_filename: imgtest,
    pic_filename1: imgtest2,
    pic_filename2: imgtest3,
    identification: this.identification,
    date: this.heure,
    codeacces: this.codeacces,
    personne: 546882,
    num_barcode: this.num_achat,
    num_achat: this.num_achat,
    commentaire: commentaire, // Inclure le commentaire
    poids18imp: this.poids18imp,
    poids14k: this.poids14k,
    poidsstone: this.poidsstone,
    amount14k: this.amount14k,
    amountstone: this.amountstone,
    amount18imp: this.amount18imp,
    poids18local: this.poids18local,
    amount18local: this.amount18local,
    poids14local: this.poids14local,
    amount14local: this.amount14local,
    poids21imp: this.poids21imp,
    amount21imp: this.amount21imp,
    poids22imp: this.poids22imp,
    amount22imp: this.amount22imp,
    poidsargent: this.poidsargent,
    amountargent1: this.amountargent1,
    poidsargentor: this.poidsargentor,
    poidsargent1or: this.poidsargent1or,
    amountargent1or:this.amountargent1or,
    amountargentor: this.amountargentorr
  };

  this.postPvdr.postData(body, 'file_aksi.php').subscribe(async data => {
    if (data.success) {
      this.fermerModal();
      this.router.navigate(['/customer']);

      const toast = await this.toastController.create({
        message: 'Achat bien effectué avec success',
        duration: 2000
      });
      toast.present();
    } else {
      const toast = await this.toastController.create({
        message: 'Ce numero de sachet est deja utilisé',
        duration: 2000
      });
      toast.present();
    }
  });
}



}
