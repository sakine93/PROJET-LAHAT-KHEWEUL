import { Component, OnInit,ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController,AlertController,LoadingController, ModalController } from '@ionic/angular';
import { PostProvider } from '../../providers/post-provider';
import { Storage } from '@ionic/storage';
import { QRCodeModule } from 'angularx-qrcode';
import { Network } from '@ionic-native/network/ngx';
import { Dialogs } from '@ionic-native/dialogs/ngx';
import { BarcodeScanner, BarcodeScannerOptions } from '@ionic-native/barcode-scanner/ngx';
import { TitrevendrePage } from '../titrevendre/titrevendre.page';
import { InventairePage } from '../inventaire/inventaire.page';
import { TransfertmenuPage } from '../transfertmenu/transfertmenu.page';
import { PhotoProduitPage } from '../photo-produit/photo-produit.page';
import { MenutekPage } from '../menutek/menutek.page';
import { TypeventePage } from '../typevente/typevente.page';
import { MespointsPage } from '../mespoints/mespoints.page';
import { ConfachatprixPage } from '../confachatprix/confachatprix.page';
import { IonSlides } from '@ionic/angular';
import { PaimentmodalComponent } from '../paimentmodal/paimentmodal.component';
import { VentepagePage } from '../ventepage/ventepage.page';
import { ModalBijouxComponent } from '../modal-bijoux/modal-bijoux.component';
import { DatePipe } from '@angular/common';
import { SystemventePage } from '../systemvente/systemvente.page';
import { DepotModalComponent } from '../depot-modal/depot-modal.component';
import { Pipe, PipeTransform } from '@angular/core';
import { PhotoInspectComponent } from '../components/photo-inspect/photo-inspect.component';
@Pipe({
  name: 'spaceSeparator'
})
@Component({
  selector: 'app-customer',
  templateUrl: './customer.page.html',
  styleUrls: ['./customer.page.scss'],
  providers: [DatePipe],
})
export class CustomerPage implements OnInit {
  @ViewChild('slides') slides: IonSlides;
  slideOpts = {
    loop: false, // Permet au carrousel de boucler
    slidesPerView: 4, // Nombre d'éléments à afficher par slide
  };
  datedebuts: string;
  datedefins: string;
  
  
  totalpoints:any;
identification:any;
  user_id: any;
  prenom:string;
  phone:any;
  nom:string;
  type_piece: any;
  tontineType: any;
  first_name: any;
  heure : string;
  heure2 : string;
  selectedInvoiceStatus: string = 'non';
  description:string='';
  scannedData: any;
  selectedStock:any;
  poidschercher:any;
  selectedType:any;
  encodedData: '';
  personne:string='';
  full_name:any;
  totalparticipetontine:any;
  pet:any;
  encodeData: any;
  inputData: any;
  qrData = null;
  createdCode = null;
  scannedCode = null;
  item_id: string = '';
  item_ids:string='';
  customers: any = [];
  customersfacture:any=[];
  totalstockpoids:any;
  totalstockpiece:any;
  customersbijoux:any=[];
  customerstransf:any=[];
  customerstra:any=[];
  customerstransfsen:any=[];
  limit: number = 10;
  start: number = 0;
  username: string;
  anggota: any;
  boutique:string;
  comment:string;
  totalapayer:any;
  codeacces: any;
  phone_number:any;
  item_location:number;
  totalvente:any;
  totalpts:any;
  newticket:any;
  nbrerecus:any;
  totalmessage:any;
  nbrepoidsrecu:any
  nbrepiece:any;
  nbrepoids:any;
  totalachats:any;
  nbre:any;
  point:any;
  startDate: string = ''; // Date de début
  endDate: string = '';   // Date de fin

  require:any;
  num_sale:number=0;
  recording:boolean =false;
  public myAngularxQrCode: string = 'null'; 
  
 
 
  quantity: number = 0;
  prix_vente_g:number;
  poids: number = 0;
  public item_locationss: number ;
 
  public showCamera = false;
  public textScanned: any = '';
  public meseur:any='';
  isFlashlight = false;

  constructor(
    private router: Router,
    private modalCtrl: ModalController,
    private postPvdr: PostProvider,
    public toastController: ToastController,
    private storage: Storage,
    public network:Network,
    private datePipe: DatePipe,
    public dialog:Dialogs,
    public alertCtrl:AlertController,
    private barcodeScanner: BarcodeScanner,
    public loadingController: LoadingController,
    public modalController: ModalController,
    private alertController: AlertController,
    
    
    
  ) { 


    this.pet = "caissea";
    this.createQRCode();
    
    this.network.onDisconnect().subscribe(()=>{
    
    this.recording =false;
  
    });
    this.network.onConnect().subscribe(()=>{
    this.recording=true;
    })
  }


  getCurrentMonth(): string {
    const currentDate = new Date();
    return this.datePipe.transform(currentDate, 'MMMM yyyy', 'fr');
  }
  
  //pour changer des dates 

  async openDateRangePicker() {
    const alert = await this.alertController.create({
      header: 'Sélectionnez une plage de dates',
      inputs: [
        {
          name: 'startDate',
          type: 'date',
          label: 'Date de début',
          value: this.startDate,
        },
        {
          name: 'endDate',
          type: 'date',
          label: 'Date de fin',
          value: this.endDate,
        }
      ],
      buttons: [
        {
          text: 'Annuler',
          role: 'cancel',
          handler: () => {
            console.log('Sélection annulée');
          }
        },
        {
          text: 'Confirmer',
          handler: (data) => {
            this.startDate = data.startDate;
            this.endDate = data.endDate;
            this.loadTotals(); // Appel de la méthode pour charger les totaux avec le filtre
          }
        }
      ]
    });
  
    await alert.present();
  }
  
  loadTotals() {
    // Vérification des dates et application de valeurs par défaut si elles ne sont pas définies
    let startDate = this.startDate ? this.startDate : this.getFirstDayOfCurrentMonth(); 
    let endDate = this.endDate ? this.endDate : this.getLastDayOfCurrentMonth();
    
    // Corps de la requête avec les dates
    let bodya = {
      aksi: 'gettotalachatss',
      limit: this.limit,
      start: this.start,
      codeacces: this.codeacces,
      item_location: this.item_location,
      startDate: startDate, // Date de début sélectionnée ou par défaut
      endDate: endDate      // Date de fin sélectionnée ou par défaut
    };
  
    this.postPvdr.postData(bodya, 'file_aksi.php').subscribe(data => {
      // Gestion des résultats
      for (let customer of data.result) {
        this.nbre = 0;
        this.totalachats = customer.totalachats;
      }
      console.log("Données chargées avec succès :", data);
    });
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
  
  
  formatPoints(value: number): string {
    if (value != null && !isNaN(value)) {
      // Arrondir les points sans décimales
      return Math.round(value).toString();
    }
    return ''; // Si la valeur est invalide
  }
  
  
  // Fonction pour obtenir le premier jour du mois courant
  getFirstDayOfCurrentMonth(): string {
    let date = new Date();
    date.setDate(1); // Met la date au 1er jour du mois
    return this.formatDate(date);
  }
  
  // Fonction pour obtenir le dernier jour du mois courant
  getLastDayOfCurrentMonth(): string {
    let date = new Date();
    date.setMonth(date.getMonth() + 1); // Passe au mois suivant
    date.setDate(0); // Définit le dernier jour du mois précédent (donc le dernier jour du mois courant)
    return this.formatDate(date);
  }
  
  // Fonction pour formater la date au format 'YYYY-MM-DD'
  formatDate(date: Date): string {
    let year = date.getFullYear();
    let month = ('0' + (date.getMonth() + 1)).slice(-2); // Mois au format '01', '02', etc.
    let day = ('0' + date.getDate()).slice(-2); // Jour au format '01', '02', etc.
    return `${year}-${month}-${day}`;
  }
  

  //fin dates

  async presentDepotModal() {
    if (this.customerstra && this.customerstra.length > 0) {
      const modal = await this.modalController.create({
        component: DepotModalComponent,
        componentProps: {
          user_id: this.customerstra[0].user_id,  // Suppression de `?`
          num_compte: this.customerstra[0].num_compte  // Suppression de `?`
        }
      });
  
      return await modal.present();
    } else {
      console.error('Aucun utilisateur trouvé.');
    }
  }
  




  //test modal


  async ventebarcode(titre: string) {
    const modal = await this.modalCtrl.create({
      component: SystemventePage,
      cssClass: 'custom-modalsh' ,
      componentProps: { 
        titre: 'Ventes'
       }
    });

    await modal.present();
    // Rafraîchir la page après la fermeture du modal
  const { data } = await modal.onDidDismiss();
 
    this.ionViewWillEnter(); // Recharge les données automatiquement
  
  }
  //fin test modal 
  

  formatMoney(amount: number): string {
    return new Intl.NumberFormat('fr-FR').format(amount);
  }
  
  faireachats() {
    this.ouvrirModalAvecTitre('Achats');
  }
  
  transferts() {
    this.ouvrirModalAvecTitre('Transferts');
  }
  
  ventespoids() {
    this.ouvrirModalAvecTitre('Vente poids');
  }
  
  rangoux() {
    this.ouvrirModalAvecTitre('Rangoux');
  }

  stockboutique() {
    this.ouvrirModalAvecTitre('Stock Boutique');
  }
  
  mespointss() {
    this.ouvrirModalAvecTitre('Mes points');
  }
  
  rapports() {
    this.ouvrirModalAvecTitre('Rapports');
  }
  
  monstock() {
    this.ouvrirModalAvecTitre('Mon Stock');
  }

  ventegros() {
    this.ouvrirModalAvecTitre('Vente Gros');
  }
  
  async ouvrirModalAvecTitre(titre: string) {
    const modal = await this.modalController.create({
      component: VentepagePage,
      componentProps: {
        titre: titre
      }
      
      // Autres options de modal si nécessaire
    });
  
    return await modal.present();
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

  async verif2(){
    alert(this.selectedStock +this.selectedType);
    const loading = await this.loadingController.create({
      cssClass: 'my-custom-class',
      message: 'Recherche de correspondance  en cours...',
      duration: 1000
    });
    await loading.present();

    const { role, data } = await loading.onDidDismiss();
   this.ionViewWillEnter();
  }


  //pour le button
  async choixtitre() {
    const modale = await this.modalController.create({
      component: TitrevendrePage,
      cssClass: 'my-custom-class',
    });
    return await modale.present();
  }

  //fin button
  transfert(){
    this.router.navigate(['/transfert']);
  }

  //scammer carte 

  // Méthode pour scanner le QR Code
  async scanQRCode() {
    this.ionViewWillEnter();
    this.verif();
  }

   // Méthode pour récupérer les informations après le scan
   async getTransferInfo() {
    const loading = await this.loadingController.create({
      message: 'Récupération des informations...',
    });
    await loading.present();
  
    let body = {
      aksi: 'getinfotransferts',
      user_id: this.user_id,
      item_id: this.item_id,
      item_location: this.item_locationss,
    };
  
    this.postPvdr.postData(body, 'file_aksi.php').subscribe(
      async (data) => {
        this.customerstra = data.result;
  
        // Si des données sont renvoyées, on les affiche directement
        await loading.dismiss();
  
        if (this.customerstra && this.customerstra.length > 0) {
          // On a des résultats, donc on affiche les informations sans vérification supplémentaire
          console.log('Données reçues :', this.customerstra);
        } else {
          // Aucun résultat renvoyé, afficher une alerte correspondante
          this.alerteAucunResultat();
        }
      },
      async (error) => {
        console.error('Erreur lors de la récupération des données', error);
        await loading.dismiss();
        this.alerteErreur();
      }
    );
  }
  

  // Méthode pour afficher une alerte si le transfert n'est pas autorisé
  async alerteTransfertNonAutorise() {
    const alert = await this.alertController.create({
      header: 'Transfert non autorisé',
      message: 'Le transfert est interdit pour certains articles.',
      buttons: ['OK'],
    });
    await alert.present();
  }

  // Méthode pour afficher une alerte si aucun résultat n'est trouvé
  async alerteAucunResultat() {
    const alert = await this.alertController.create({
      header: 'Aucun résultat',
      message: 'Aucun résultat trouvé pour ce QR code.',
      buttons: ['OK'],
    });
    await alert.present();
  }

  // Méthode pour afficher une alerte en cas d'erreur
  async alerteErreur() {
    const alert = await this.alertController.create({
      header: 'Erreur',
      message: 'Une erreur est survenue lors de la récupération des informations.',
      buttons: ['OK'],
    });
    await alert.present();
  }

  // Méthode pour transférer (à définir selon vos besoins)

  //fin scan carte 

  scanBarcode() {
    const options: BarcodeScannerOptions = {
      preferFrontCamera: false,
      showFlipCameraButton: true,
      showTorchButton: true,
      torchOn: false,
      prompt: 'Place a barcode inside the scan area',
      resultDisplayDuration: 100,
      formats: 'EAN_13,EAN_8,CODE_128,QR_CODE,PDF_417,CODE_39',
      orientation: 'portrait',
    };

    this.barcodeScanner.scan(options).then(barcodeData => {
      if (barcodeData.cancelled) {
        alert("Vous avez annuler le scan !");
        this.router.navigate(['/customer']);
      
        return false;
      }
     // this.scannedCode=barcodeData.text;
     
      this.scannedData = barcodeData.text;
      this.item_id=this.scannedData;
      
       // this.verif();
        this.qrcodeexist();
    }).catch(err => {
      console.log('Error', err);
    });
  }
  createQRCode() {
    this.myAngularxQrCode = this.phone_number;
    this.phone_number = "";
  }

  ngOnInit() {
    this.ionViewWillEnter();
    this.createQRCode();

    const currentDate = new Date();
    
    // Date de début du mois
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    this.datedebuts = this.datePipe.transform(firstDayOfMonth, 'yyyy-MM-dd');
    this.heure = this.datePipe.transform(firstDayOfMonth, 'yyyy-MM-dd');
    // Date de fin du mois
    const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    this.datedefins = this.datePipe.transform(lastDayOfMonth, 'yyyy-MM-dd');
    this.heure2 = this.datePipe.transform(lastDayOfMonth, 'yyyy-MM-dd');
  
  }
montrer(){
  this.showAlert();
}

payment(){
  let paymentRequestUrl = "https://paytech.sn/api/payment/request-payment";
  //let fetch = this.require('node-fetch');// http client
  let params = {
  item_name:"Iphone 7",
  item_price:"560000",
  currency:"XOF",
  ref_command:"HBZZYZVUZZZV",
  command_name:"Paiement Iphone 7 Gold via PayTech",
  env:"prod",
  ipn_url:"https://mobile.khelcomgold.com/ipn",
  success_url:"http://mobile.khelcomgold.com/success",
  cancel_url:"http://mobile.khelcomgold.com/cancel",
  custom_field:JSON.stringify({
     custom_fiel1:"value_1",
     custom_fiel2:"value_2",
  })
  };

  let headers = {
  Accept: "application/json",
  'Content-Type': "application/json",
  "Access-Control-Allow-Origin": "*",
  API_KEY:"f86ab0aee1ae55d39e6924f7e9420fa2753525eb75de24e3302fb96e0eed4d9f",
  API_SECRET:"2ac585a09834ad412309a170b48fa166dca71284692d2f3976b96123675bcb5b",
  };

  fetch(paymentRequestUrl, {
  method:'POST',
  mode:'no-cors',
  body:JSON.stringify(params),
  headers: headers
  })
  .then(function (response) {
  return response.json()
  })
  .then(function (jsonResponse) {
  console.log(jsonResponse)
  /*
  {
      "success":1,
      "redirect_url":"https://paytech.sn/payment/checkout/98b1c97af00c8b2a92f2",
    token:"98b1c97af00c8b2a92f2"}

  */
  })
}
  
updateCustomert(){
  alert('Bijoux Disponible pour transfert');
}
async appelermodal() {
  const modal = await this.modalController.create({
    component: PaimentmodalComponent,
    cssClass: 'custom-modal', // Ajoutez votre classe CSS personnalisée ici

    componentProps: {},
  });
  await modal.present();
}

async showAlert() {
  await this.alertCtrl.create({
    header: "Entrer le prénom, le nom et le téléphone du Client",
    inputs: [
      {
        type: 'text',
        name: 'prenom',
        placeholder: 'Prénom',
      
      },
      {
        type: 'text',
        name: 'nom',
        placeholder: 'Nom',
     
      },
      {
        type: 'tel',
        name: 'phone',
        placeholder: 'Téléphone',
     
      },
      {
        type: 'text',
        name: 'comment',
        placeholder: 'Info du client',
      },
      {
        label: 'Avance / Reste',
        value: 'S\'il ya avance indiquer le montant',
        disabled: true,
      },
      {
        label: 'Total à payer',
        type: 'text',
        name: 'totalapayer',
        value: 0,
      },
    ],
    buttons: [
      {
        text: 'Valider et Envoyer',
        handler: (res) => {
          this.prenom = res.prenom;
          this.nom = res.nom;
          this.comment = res.prenom+' '+res.nom +' '+res.phone;
          this.totalapayer = res.totalapayer;
          this.createdProses();
        },
      },
      {
        text: 'Annuler',
      },
    ],
  }).then((res) => res.present());
}

isEveryItemPriceValid(): boolean {
  return this.customers && this.customers.length > 0 && this.customers.every(c => c.item_unit_price > 0);
}



  async verfiftransfer() {
    const loading = await this.loadingController.create({
      message: 'Vérification en cours...',
      spinner: 'dots',
    });
  
    loading.present();
  
    return new Promise(resolve => {
      let body = {
        aksi: 'getinfotransfert',
        user_id: this.user_id,
        item_id: this.item_id,
        item_location: this.item_locationss,
      };
  
      this.postPvdr.postData(body, 'file_aksi.php').subscribe(data => {
        this.customerstra = data.result;
  
        // Vérifier si la requête a renvoyé des résultats
        if (this.customerstra && this.customerstra.length > 0) {
          // Vérifier si tous les bijoux ont option_bijoux = 1
          const tousLesBijouxAutorises = this.customerstra.every(customer => customer.option_bijoux == 1);
  
          setTimeout(() => {
            loading.dismiss();
  
            if (tousLesBijouxAutorises) {
              this.transferer();
            } else {
              this.alerteTransfertNonAutorises();
            }
            resolve(true);
          }, 2000);
        } else {
          // Aucun résultat de la requête, traiter en conséquence
          loading.dismiss();
          this.alerteAucunResultats();
          resolve(true);
        }
      });
    });
  }

  async alerteTransfertNonAutorises() {
    const alert = await this.alertController.create({
      header: 'Alerte',
      message: "Transfert non autorisé. Certains bijoux ne sont pas activé pour le transfert dans la liste .",
      buttons: ['OK']
    });
  
    await alert.present();
  }

  async alerteAucunResultats() {
    // Logique pour afficher une alerte indiquant qu'aucun résultat n'a été trouvé
    const alert = await this.alertController.create({
      header: 'Alerte',
      message: "Aucun résultat trouvé pour la vérification de transfert.",
      buttons: ['OK']
    });
  
    await alert.present();

  }
  async transferer(){
    await this.alertCtrl.create({
      header:"Entrer le code du vendeur pour le transfert",
      inputs:[
        {
      type:'tel',name:'comment',placeholder:'Code du vendeur',
      
      
      
      }
      
      ],
      
      buttons:[
      {text:'Confirmer le transfert',handler:(res)=>{
        this.comment=res.comment;
        this.totalapayer= res.totalapayer;
        this.createdProsesrtrt();
      
      }
      
      },{
      text:"Annuler"
      }
      ]
          }).then(res =>res.present());
  }

  async showAlert2() {
    await this.alertCtrl.create({
header:"Entrer le nom et telephone du Client / Revendeur",
inputs:[
  {
type:'text',name:'comment',placeholder:'Info du client et Num Tel',



},

{
  label:'Total a payer',
  type:'text',name:'totalapayer',value:0
  
  
  
}

],

buttons:[
{text:'Confirmer le rangou',handler:(res)=>{
  this.comment=res.comment;
  this.totalapayer= res.totalapayer;
  this.createdProsesr();

}

},{
text:"Annuler"
}
]
    }).then(res =>res.present());
  }

  envoievente(){
   //this.showConfirmvente();
  }



  /*async showConfirmvente() {
    await this.alertCtrl.create({
header:"Etes vous sur de vouloir confirmer cette vente ",

buttons:[
{text:'Confirmer',handler:(res)=>{

  if(this.comment==''){
    alert('Entrer les infos du clients svp');
   // this.closeCamera();
  }else{
    //this.playaudio();
    this.createdProses();
  }
  

}

},{
text:"Annuler",handler:(res)=>{
 

}
}
]
    }).then(res =>res.present());
  }*/

  ionViewWillEnter() {
    this.customers = [];
    this.customerstransf =[];
    this.customerstransfsen =[];
    this.customersfacture=[];
    this.customersbijoux=[];
    this.start = 0;
    this.loadCustomer();
    this.loadTotals();
    this.storage.get('session_storage').then((res) => {
      this.anggota = res;
      this.username = this.anggota.username;
      this.identification=this.anggota.identification;
      this.description=this.anggota.description;
      this.personne = this.anggota.personne;
      this.full_name = this.anggota.full_name;
      this.codeacces = this.anggota.codeacces;
      this.user_id = this.anggota.user_id;
      this.phone_number = this.anggota.phone_number;
      this.item_location = this.anggota.item_location;
      this.boutique=this.anggota.boutique;
      this.nbre= 0;
    });
  }


  
  async proseslogout() {
    this.storage.clear();
    this.router.navigate(['/login']);
    const toast = await this.toastController.create({
      message: 'Logout successful',
      duration: 2000
     });
    toast.present();

  }


  addCustomer() {
  //  alert('test');
    //this.router.navigate(['/scanbijoux']);
    
  }

  async presentModal() {
    //const modal = await this.modalController.create({
      //component: ModalchoixComponent,
      //componentProps: { value: 0 }
    //});
    //return await modal.present();
    this.router.navigate(['/scanbijoux']);
  }

  home(){
   // this.nondispo();
   this.router.navigate(['/updateachatpoids']);
   
  }

  mespoints(){
    this.router.navigate(['mespoints']);
   //alert('voir points');
  }

  async nondispo() {
    await this.alertCtrl.create({
message:"Achats non dispo pour le moment",

buttons:[
{
text:"Daccord !",handler:(res)=>{
 

}
}
]
    }).then(res =>res.present());
  }

  async fairetransfert() {
    await this.alertCtrl.create({
message:"Etes vous sur de vouloir faire des transferts ",

buttons:[
{text:'Oui je confime',handler:(res)=>{

  this.router.navigate(['/scanbijouxtransfert']);
  

}

},{
text:"Annuler",handler:(res)=>{
 

}
}
]
    }).then(res =>res.present());
  }
  transfertpieces() {
     // alert('test');
   this.fairetransfert();
      
    }
  
    async goToParametrePrixBarcode(){
      const modale = await this.modalController.create({
        component: InventairePage,
        cssClass: 'my-custom-class',
      });
      return await modale.present();
    }

    async goToModificationPhoto(){
      const modale = await this.modalController.create({
        component: InventairePage,
        cssClass: 'my-custom-class',
      });
      return await modale.present();
    }


    goToRecherchePhoto() {
      this.presentConfirmationAlert();
    }
    

    async presentConfirmationAlert() {
      const alert = await this.alertController.create({
        header: 'Confirmation',
        message: 'Cette rubrique concerne les factures d\'arrivages et de transferts. Voulez-vous continuer ?',
        buttons: [
          {
            text: 'Annuler',
            role: 'cancel',
            cssClass: 'secondary',
            handler: () => {
             this.pet='caissea';
            }
          }, {
            text: 'Continuer',
            handler: () => {
              console.log('Continuer');
              this.pet = 'puppiess';
              this.ionViewWillEnter();
            }
          }
        ]
      });
    
      await alert.present();
    }
    

    homeretour(){
      this.pet='caisse';
    }

    

async goToParametrePrixAchats(){
  const modale = await this.modalController.create({
    component: ConfachatprixPage,
    cssClass: 'my-custom-class',
  });
  return await modale.present();
}
   

  async inventaire(){
  //alert('Non dispo pour ce compte');
 this.router.navigate(['/scaninventaire']);
  }

  achatsor(){
    //alert('test');
    this.router.navigate(['/scanachats']);
  }
  addCustomerb() {
    this.router.navigate(['/addcustomer']);
  
  }

  depot(){
    this.router.navigate(['/ventepoids']);
  }

 

  updateCustomer(id,name,item_unit_price,unit_price,poidsvendu,location_id) {
    this.router.navigate(['/updatecustomer/' + id + '/' + name + '/' + item_unit_price+ '/' + unit_price+ '/' + poidsvendu+ '/' + location_id]);
  }
  updateCustomertr(id,name,item_unit_price,prix_vente_g_tr,poidsvendu,location_id) {
    this.router.navigate(['/updatecustomer/' + id + '/' + name + '/' + item_unit_price+ '/' + prix_vente_g_tr+ '/' + poidsvendu+ '/' + location_id]);
  }
  
  updateCustomerpoids(id,name,item_unit_price,unit_price,location_id,systeme_vente,poids,quantity,item_ids) {
    this.router.navigate(['/updatecustomerpoids/' + id + '/' + name + '/' + item_unit_price+ '/' + unit_price+'/' + location_id+'/' + systeme_vente+'/' + poids+'/' + quantity+'/' + item_ids]);
  }
  updateCustomerpoidsvd(id,name,item_unit_price,prix_vente_g,location_id) {
    this.router.navigate(['/updatecustomerpoidsvd/' + id + '/' + name + '/' + item_unit_price+ '/' + prix_vente_g+'/' + location_id]);
  }

  showCustomer(id, name, item_unit_price) {
    this.router.navigate(['/showcustomer/' + id + '/' + name + '/' + item_unit_price + '/']);
  }
  envoicaisse(){
    alert('je marche lenvoie...');
  }

  doRefresh(event) {
    setTimeout(() => {
      this.ionViewWillEnter();
      this.verif();
      event.target.complete();
    }, 500);
  }
  async refresh(){
    const loading = await this.loadingController.create({
      message: 'Verification du panier ...',
      spinner: 'dots',
      duration: 500
    });
  
    loading.present();
    this.ionViewWillEnter();
  }


  

  loadData(event: any) {
    this.start += this.limit;
    setTimeout(() => {
    this.loadCustomer().then(() => {
    event.target.complete();
    });
    }, 500);
  }


  delCustomers(id,item_ids) {
    let body = {
        aksi: 'delete',
        num_sale : id,
        item_id:item_ids
      };

    this.postPvdr.postData(body, 'file_aksi.php').subscribe(data => {
        this.ionViewWillEnter();
      });
  }

  loadCustomer() {
    return new Promise(resolve => {
      let bodyb = {
        aksi: 'getdeclarations',
        limit : this.limit,
        start : this.start,
        prenompere:this.selectedStock,
        prenommere:this.selectedType,
        prenomEnfant:this.poidschercher,
        
        codeacces : this.codeacces,
        item_location : this.item_location,
      };
      let body = {
        aksi: 'getdataislam1',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
        identification:this.identification,
      };

      let body2 = {
        aksi: 'gettotal',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
      };
      let bodyticket={
        aksi: 'getnewticket',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
      }
      let bodyrecus={
        aksi: 'gettotalrecus',
        limit : this.limit,
        start : this.start,
        user_id:this.codeacces,
        codeacces : this.codeacces,
        item_location : this.item_location,
      }
      let body3 = {
        aksi: 'gettotalmessage',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
      };

      let body4 = {
        aksi: 'gettotalpts',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
      };
      let body5 = {
        aksi: 'getdataanta',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
      };
      let bodyv = {
        aksi: 'getdatavente',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        datevente : this.datedebuts,
        dateventefin:this.datedefins,
        item_location : this.item_location,
      };
      let bodyfact = {
        aksi: 'getdetailsrecufacture',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
        datedefault:this.heure,
        datedefaultsecond:this.heure2,
        selectedInvoiceStatus:this.selectedInvoiceStatus,
      };
      let bodyinventaire = {
        aksi: 'gettotalbarcodevitrine',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
      };
      

      let body6 = {
        aksi: 'getdatasengold',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
      };
      let body16 = {
        aksi: 'totaltontinesparticipe',
        limit : this.limit,
        start : this.start,
        item_location : this.item_location,
      
        
        
      
       
      };
      
      this.postPvdr.postData(bodyb, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
         
          this.customersbijoux.push(customer);
          this.meseur='Aucune correspondance trouvée ?';
        
         
        }
        resolve(true);
      });

      this.postPvdr.postData(bodyv, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
          this.nbre = 0;
      
          // Vérifier si totalpoids est supérieur à 0 avant de calculer etatprix
          if (customer.totalpoids > 0) {
            this.totalpoints = customer.etatprix;
          } else {
            // Si totalpoids est inférieur ou égal à 0, initialiser this.totalpoints à 0
            this.totalpoints = 0;
          }
      
          // Autres actions que vous pourriez effectuer ici...
      
          // this.customers.push(customer);
      
        }
        resolve(true);
      });
      
      this.postPvdr.postData(body, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
         
          this.customers.push(customer);
          this.meseur='Aucun bijoux en vente ?';
        
         
        }
        resolve(true);
      });

      this.postPvdr.postData(body16, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
          this.nbre =0;
        
          //this.nbreversement = customer.nbreversement;
          this.totalparticipetontine=this.nbre + customer.totalparticipetontine;
        
         
        }
        resolve(true);
      });

      this.postPvdr.postData(body2, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
          this.nbre =0;
          this.totalvente = parseFloat(customer.totalvente).toFixed(0);
          this.nbrepiece = customer.nbrepiece;
          this.nbrepoids = customer.nbrepoids;
       
          
        
         
        }
        resolve(true);
      });
      this.postPvdr.postData(bodyticket, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
          this.nbre =0;
          this.newticket = parseFloat(customer.newticket).toFixed(0);
        
        
         
        }
        resolve(true);
      });
      this.postPvdr.postData(bodyrecus, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
          this.nbre =0;
          this.nbrerecus = parseFloat(customer.nbrerecus).toFixed(0);
        
        
         
        }
        resolve(true);
      });

      this.postPvdr.postData(body3, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
          this.nbre =0;
          this.totalmessage = parseFloat(customer.totalmessage).toFixed(0);
          this.nbrepoidsrecu = parseFloat(customer.nbrepoidsrecu).toFixed(0);
        
         
        }
        resolve(true);
      });

      this.postPvdr.postData(body4, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
          this.nbre =0.1;
          this.point = 65.5;
          
        
          this.totalpts = parseFloat((((customer.totalpts)*this.nbre)/(this.point)).toFixed(0));
        
        
         
        }
        resolve(true);
      });

      this.postPvdr.postData(body5, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
         
          this.customerstransf.push(customer);
         // this.meseur='Aucun bijoux en vente ?';
        
         
        }
        resolve(true);
      });
      this.postPvdr.postData(bodyfact, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
         
          this.customersfacture.push(customer);
         // this.meseur='Aucun bijoux en vente ?';
        
         
        }
        resolve(true);
      });

      this.postPvdr.postData(bodyinventaire, 'file_aksi.php').subscribe(data => {
        for (let customerp of data.result) {
         
         // this.customersbarcodes.push(customerp);
          this.verif();
          this.totalstockpoids = parseFloat(customerp.totalstockpoids).toFixed(2);
          this.totalstockpiece = parseFloat(customerp.totalstockpiece).toFixed(0);
        }
        resolve(true);
        
      });
      this.postPvdr.postData(body6, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
         
          this.customerstransfsen.push(customer);
         // this.meseur='Aucun bijoux en vente ?';
        
         
        }
        resolve(true);
      });
    });
  }

  async validerStock(customer) {
    const alert = await this.alertController.create({
      header: 'Confirmation',
      message: `Bonjour, voulez-vous confirmer le stock reçu pour la facture Nº ${customer.receiving_id}   ?`,
      buttons: [
        {
          text: 'Annuler',
          role: 'cancel',
          cssClass: 'secondary',
        },
        {
          text: 'Confirmer',
          handler: () => {
            this.validation(customer); // Appel à votre fonction validation()
          },
        },
      ],
    });
  
    await alert.present();
  }

  async validation(customer) {
  
    let body = {
      receiving_id:customer.receiving_id,
      aksi: 'accept_recu',
      item_location:this.item_location,
      identification:this.identification,
     // num_sale : this.name,
    
    };
    this.postPvdr.postData(body, 'file_aksi.php').subscribe( async data => {
      var alertpesan = data.msg;
      if (data.success) {
       
        this.ionViewWillEnter();
        
        const toast = await this.toastController.create({
          message: 'le stock a été mis a jour ',
          duration: 2000
        });
        toast.present();
      } else {
        const toast = await this.toastController.create({
          message: 'Erreur ',
          duration: 2000
        });
      }
    });


  
}
  async menuApp(){
   // this.router.navigate(['menubijouterie']);
   const modal = await this.modalController.create({
    component: MenutekPage,
  
    cssClass:'shareModal',
    componentProps: {
      first_name : this.username,
      last_name:this.username
      
     
     
    },
  
  });
  await modal.present();
  }

  menuAppa(){
    this.router.navigate(['historiquevente']);
  }

  async ventepautre(){
    const modal = await this.modalController.create({
      component: TypeventePage,
    
      cssClass:'shareModal',
      componentProps: {
        first_name : this.username,
        last_name:this.username
        
       
       
      },
    
    });
    await modal.present();
  }

  async voirbijoux(receiving_id) {
    const bodyfactelement = {
      aksi: 'getelementsrecufacture',
      limit: this.limit,
      start: this.start,
      codeacces: this.codeacces,
      item_location: this.item_location,
      datedefault: this.heure,
      datedefaultsecond: this.heure2,
      selectedInvoiceStatus: this.selectedInvoiceStatus,
      receiving_id: receiving_id
    };
  
    try {
      const data = await this.postPvdr.postData(bodyfactelement, 'file_aksi.php').toPromise();
  
      if (data.success && data.result.length > 0) {
        const modalData = {
          receiving_id: receiving_id,
          bijouxDetails: data.result
        };
  
        const modal = await this.modalController.create({
          component: ModalBijouxComponent,
          componentProps: modalData
        });
  
        await modal.present();
      }
    } catch (error) {
      // Gérez les erreurs, par exemple, en affichant un message à l'utilisateur
      console.error("Une erreur s'est produite :", error);
    }
  }
  

  
  

  

  async faireinv(){
    const alert = await this.alertController.create({
      header: 'INVENTAIRE VITRINE',
      message: 'Entrer le Code Admin svp',
      inputs: [
        {
          name: 'code',
          type: 'tel',
          placeholder: 'Entrer Code Secret'
        }
      ],
      buttons: [
        {
          text: 'Annuler',
          role: 'cancel',
          cssClass: 'secondary',
          handler: () => {
            console.log('Annuler');
          }
        },
        {
          text: 'Valider',
          handler: async (data) => {
            if (data.code === '123487') {
              this.router.navigate(['/scaninventaire']);
            } else {
              const toast = await this.toastController.create({
                message: 'Code administrateur invalide',
                duration: 2000
              });
              await toast.present();
            }
          }
        }
      ]
    });
  
    await alert.present();

    }

  
  scanAchat(){
    this.router.navigate(['/scaninventaire']);
  }

  inventairer(){
    this.router.navigate(['/scanninginventaire']);
  }

  async createdProses() {
     if(this.comment==''){
      const toast = await this.toastController.create({
        message: 'Les infos du clients st obligatoires',
        duration: 2000
      });
    }
   
     else {
      let body = {
        aksi: 'envoiecaisse',
        comment : this.comment,
        prenom:this.prenom,
        nom:this.nom,
        phone:this.phone,
        totalapayer:this.totalapayer,
        identification:this.identification,
        //user_id:this.codeacces,
       // sale_status : '1',
        codeacces:this.codeacces,
        item_location : this.item_location,
       
       
      };
      this.postPvdr.postData(body, 'file_aksi.php').subscribe( async data => {
        var alertpesan = data.msg;
        if (data.success) {
          
          const toast = await this.toastController.create({
            message: 'Les ventes ont été bien envoyé a la caisse ',
            duration: 2000
          });
          toast.present();
          this.ionViewWillEnter();
        } else {
          const toast = await this.toastController.create({
            message: alertpesan,
            duration: 2000
          });
        }
      });
    }
  }

  async createdProsesr() {
    if(this.comment==''){
     const toast = await this.toastController.create({
       message: 'Les infos du clients st obligatoires',
       duration: 2000
     });
   }
  
    else {
     let body = {
       aksi: 'envoiecaisser',
       comment : this.comment,
       totalapayer:this.totalapayer,
      identification:this.identification,
      // sale_status : '1',
       codeacces:this.codeacces,
       user_id:this.user_id,
       item_location : this.item_location,
      
      
     };
     this.postPvdr.postData(body, 'file_aksi.php').subscribe( async data => {
       var alertpesan = data.msg;
       if (data.success) {
         
         const toast = await this.toastController.create({
           message: 'Les barcode ont été bien placé en attente ',
           duration: 2000
         });
         toast.present();
         this.ionViewWillEnter();
       } else {
         const toast = await this.toastController.create({
           message: alertpesan,
           duration: 2000
         });
       }
     });
   }
 }
 async createdProsesrtrt(){
  if(this.comment==''){
    const toast = await this.toastController.create({
      message: 'Les infos du clients st obligatoires',
      duration: 2000
    });
  }
 
   else {
    let body = {
      aksi: 'envoiecaissertr',
      comment : this.comment,
      totalapayer:this.totalapayer,
     identification:this.identification,
     // sale_status : '1',
      codeacces:this.user_id,
      item_location : this.item_location,
     
     
    };
    this.postPvdr.postData(body, 'file_aksi.php').subscribe( async data => {
      var alertpesan = data.msg;
      if (data.success) {
        
        const toast = await this.toastController.create({
          message: 'Les bijoux ont été bien transférés ',
          duration: 2000
        });
        toast.present();
        this.ionViewWillEnter();
      } else {
        const toast = await this.toastController.create({
          message: alertpesan,
          duration: 2000
        });
      }
    });
  }
 }


  async qrcodeexist() {
    this.verifCode();
    if (this.poids == 0) {
      this.presentLoading();
      
    

    }
   
  }

  async presentLoading() {
    const loading = await this.loadingController.create({
      cssClass: 'my-custom-class',
      message: 'Recherche du bijoux en cours...',
      duration: 1000
    });
    await loading.present();

    const { role, data } = await loading.onDidDismiss();
    this.showAlert();
  }

  verifCode(){
    return new Promise(resolve => {
      let body = {
        aksi: 'getqrcode',
        //limit : this.limit,
        //start : this.start,
        item_id : this.item_id,
        item_location:this.item_locationss,
      };

      this.postPvdr.postData(body, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
          this.customers.push(customer);
          this.poids = customer.poids;
          this.quantity=customer.quantity;
          this.prix_vente_g = customer.prix_vente_g;
         // this.item_location=customer.item_location;

        }
        resolve(true);
      });
    });
  }

 

 transfertmenu(){
  this.router.navigate(['transfertmenu']);
 //alert('Mise a jour des points en cours veuillez revenir ultérieurement');
 }



 async voirimage(pic_filename,item_ids) {
   //alert(pic_filename);
  const modale = await this.modalController.create({
    component: PhotoProduitPage,
    cssClass: 'my-custom-class',
    componentProps: {
      pic_filename:pic_filename,
      item_id:item_ids
    },

  });
  return await modale.present();
}

async photos() {
  const modale = await this.modalController.create({
    component: InventairePage,
    cssClass: 'my-custom-class',
  });
  return await modale.present();
}




}
