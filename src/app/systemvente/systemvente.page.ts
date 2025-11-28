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
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-systemvente',
  templateUrl: './systemvente.page.html',
  styleUrls: ['./systemvente.page.scss'],
})
export class SystemventePage implements OnInit {
 
dataFound: boolean = true;      // évite le faux message au 1er rendu
hasSearched = false;            // pour contrôler l’affichage






  images = [];
  imagess = [];
  titre: string;
  autresContenus: any[]; // ou le type approprié pour votre contenu
  codeacces:any;
  personne:any;
  item_id: any;
  // Déclare une variable pour bloquer le bouton pendant le processus
isProcessing: boolean = false;
  identification:any;
  item_location:any;
  quantity:number=0;
  stockname:string='';
anggota: any;
totallus:any;
totalstock:any;
totalstockpoids:any;
totalstockpiece:any;
totalstocklus:any;
nbrepiece:any;
full_name:any;
customerss:any=[];
user_id:any;
user_id2:any;
location_id:number=0;
customersbarcodes: any =[];
customers:any=[];
infostock:any=[];
infostocktransfert=[];
infosventes:any=[];
limit: number = 10;
start: number = 0;
public item_locationss: number ;
  verifstockrangoux=[];
  customerautres:any=[];
  customerautretotals:any[];
  totalvente:any;
  customerstra:any=[];
  customersstock:any=[];
  item_cost_price:any;
  imagesss = [];
  confprix18imp:any;
  selectedStock: string;
  supplier_name:any;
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
  poidsargentor:any=0;
  amountargentorr:any=0;
  
  item_unit_price: number=0 ;
  systeme_vente:string='';
  id: number;
  prix_du_g:number;
  prix_vente_g:number;
  poids:number;
  poidsvendu:number;
  messerreur:string ='';

  constructor(
    private modalController: ModalController,
    private qrScanner: QRScanner,
    private storage: Storage,
    private barcodeScanner: BarcodeScanner,
    private postPvdr: PostProvider,
    private alertCtrl:AlertController,
    private changeDetectorRef: ChangeDetectorRef,
    private router: Router,
    private navController: NavController,
    public network:Network,
    private torchLight: Flashlight,
    private changeDetector: ChangeDetectorRef,
    private nativeAudio: NativeAudio, 
      public dialog:Dialogs,
      public toastController: ToastController,
      public loadingController: LoadingController,
      private alertController: AlertController,
  ) { }

  ngOnInit() {
  }

  playaudio(){
    this.nativeAudio.preloadComplex('right', 'assets/son.wav',3,1,1);
  this.nativeAudio.play('right');
  }
  playaudiofalse(){
    this.nativeAudio.preloadComplex('right', 'assets/false.wav',3,1,1);
  this.nativeAudio.play('right');
  }
  
  async ionViewWillEnter() {
    this.customers = [];
    this.customersbarcodes = [];
    this.customersstock = [];
    this.infostock = [];
    this.infosventes = [];
    this.start = 0;
  
    const res = await this.storage.get('session_storage');
    if (res) {
      this.anggota        = res;
      this.user_id        = res.user_id;
      this.user_id2       = res.user_id;
      this.codeacces      = res.codeacces;
      this.personne       = res.personne;
      this.full_name      = res.full_name;
  
      // ⬇️ Pas de "??" ici
      this.item_location  = Number((res.item_location !== undefined && res.item_location !== null) ? res.item_location : 0);
      this.identification = this.normalizeIdent(res.identification);
    }
  }
  sameIdent(c: any): boolean {
    var a = this.normalizeIdent(c && c.identification);
    var b = this.normalizeIdent(this.identification);
    return a === b;
  }
  
  sameLocation(c: any): boolean {
    var loc = (c && c.location_id !== undefined && c.location_id !== null) ? Number(c.location_id) : -1;
    var me  = (this.item_location !== undefined && this.item_location !== null) ? Number(this.item_location) : -2;
    return loc === me;
  }
  

  doRefresh(event) {
    setTimeout(() => {
     
      this.ionViewWillEnter();
      //this.controle();
      event.target.complete();
    }, 500);
  }



  


  private normalizeIdent(raw: any): string {
    var s = (raw !== undefined && raw !== null ? String(raw) : '').trim().toUpperCase();
    // supprime les espaces internes multiples
    s = s.replace(/\s+/g, ' ').trim();
  
    // normalisations les plus courantes
    if (s === 'SACRE COEUR' || s === 'SACRÉ COEUR' || s === 'SC') return 'SC';
    if (s === 'PIKINE' || s === 'PK') return 'PK';
  
    // si ta base a d'autres variantes, mappe-les ici
    return s;
  }

  //verif vente 
  async verfivente() {
    // Empêche d'autres clics pendant le traitement
    if (this.isProcessing) return;
    this.isProcessing = true;
  
    const loading = await this.loadingController.create({
      message: 'Vérification en cours...',
      spinner: 'dots',
    });
  
    await loading.present(); // Utilisation de await ici pour s'assurer qu'il est bien présenté avant de continuer
  
    try {
      let body = {
        aksi: 'getinfoventes',
        user_id: this.user_id,
        item_id: this.item_id,
        item_location: this.item_locationss,
      };
  
      const data = await this.postPvdr.postData(body, 'file_aksi.php').toPromise();
      this.customerstra = data.result;
  
      // Vérifier si la requête a renvoyé des résultats (article déjà vendu)
      if (this.customerstra && this.customerstra.length > 0) {
        this.alerteVenteImpossible();
        this.customerss = [];
        return; // Sortir de la méthode si la vente est impossible
      } else {
        // Appel à qrcodeexist() seulement si la vente est possible
        await this.qrcodeexist();
      }
  
      // Mise à jour de l'interface utilisateur
      this.changeDetectorRef.detectChanges();
    } catch (error) {
      console.error('Une erreur s\'est produite lors de la récupération des ventes :', error);
    } finally {
      this.isProcessing = false; // Réactive le bouton après le traitement
      loading.dismiss();
    }
  }
  
  async qrcodeexist() {
    // Appelle la vérification du code
    await this.verifCodes();
    if (this.poids == 0) {
      this.presentLoading();
    }
  }
  
  
  async verifCodes() {
    // Afficher le message de chargement
    const loading = await this.loadingController.create({
      message: 'Vérifications en cours...',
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
    this.dataFound = false;
    this.customerss = [];
  
    const body = {
      aksi: 'getqrcode',
      item_id: this.item_id,
      item_location: 0,
    };
  
    try {
      const data = await this.postPvdr.postData(body, 'file_aksi.php').toPromise();
      for (var i = 0; i < data.result.length; i++) {
        var raw = data.result[i];
  
        var customer = {
          ...raw,
          identification: this.normalizeIdent(raw && raw.identification),
          location_id:   (raw && raw.location_id   != null ? Number(raw.location_id)   : 0),
          is_valide:     (raw && raw.is_valide     != null ? Number(raw.is_valide)     : (raw && raw.is_valide === true ? 1 : 0)),
          poids:         (raw && raw.poids         != null ? Number(raw.poids)         : 0),
          quantity:      (raw && raw.quantity      != null ? Number(raw.quantity)      : 0),
          prix_vente_g:  (raw && raw.prix_vente_g  != null ? Number(raw.prix_vente_g)  : 0),
        };
  
        this.customerss.push(customer);
  
        // si tu utilises ces copies :
        this.poids        = customer.poids;
        this.quantity     = customer.quantity;
        this.prix_vente_g = customer.prix_vente_g;
        this.location_id  = customer.location_id;
      }
  
      this.dataFound = this.customerss.length > 0;
    } catch (error) {
      console.error('Une erreur s’est produite lors de la récupération des données :', error);
      throw error;
    }
  }
  
  //fin verifi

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
          this.fermerModal();
          
          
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
closeCamera() {
  //  this.showCamera = false;
    this.qrScanner.hide(); // hide camera preview
    this.qrScanner.destroy();
  //  this.turnOffTorch();
    this.retour();
    
  }


  retour() {
    // Logique de retour ici
    this.fermerModal();
    this.router.navigate(['/customer']);
  
   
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

    


  qrcodeexistS() {
    // Logique de vérification du code-barres ici
    console.log('Code-barres existant :', this.item_id);
    // Fermer le modal après la vérification
    this.fermerModal();
  }

 
  fermerModal() {
    //this.modalController.dismiss();
 this.modalController.dismiss({ refresh: true });
 //alert('ggd');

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

  
  
  



    // Méthode pour afficher l'alerte "Vente impossible"
    async alerteVenteImpossible() {
      const alert = await this.alertController.create({
        header: 'Vente Impossible',
        message: 'Cette Reference est déjà en cours de vente veuillez vous referer a la caisse pour son annulation',
        buttons: ['OK'],
      });
    
      await alert.present();
    }

}
