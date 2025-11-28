import { Component, OnInit } from '@angular/core';
import { PostProvider } from '../../providers/post-provider';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertController, LoadingController, ToastController } from '@ionic/angular';
import { async } from 'q';
import { QRScanner, QRScannerStatus } from '@ionic-native/qr-scanner/ngx';
import { Storage } from '@ionic/storage';
import { Flashlight } from '@ionic-native/flashlight/ngx';
import { NativeAudio } from '@ionic-native/native-audio/ngx';
import { Network } from '@ionic-native/network/ngx';
import { Dialogs } from '@ionic-native/dialogs/ngx';
import { BarcodeScanner, BarcodeScannerOptions } from '@ionic-native/barcode-scanner/ngx';



@Component({
  selector: 'app-scaninventaire',
  templateUrl: './scaninventaire.page.html',
  styleUrls: ['./scaninventaire.page.scss'],
})
export class ScaninventairePage implements OnInit {
  scannedData: any;
  id:any;
  totalpoidsN:any;
  totalquantityN:any;
  stockss:any;
  stocks: any[];
  hiddenTerm: string = '';
  showHiddenSearchbar: boolean = false;
  totalstockn:any;
  totalpoids:any;
  term = '';
  user_id:any;
  totalstockpoids:any;
  totalluspoids:any;
  encodedData: '';
  encodeData: any;
  backupUpUsers: any = [];
  inputData: any;
  qrData = null;
  heure : Date = new Date();
  createdCode = null;
  scannedCode = null;
  searchTerm: string = ''; // Terme de recherche
  suggestedResults: any[] = []; // Résultats de suggestion
  comment: any = '';
  customers: any = [];
  customersb: any = [];
  limit: number = 10;
  start: number = 0;
  totallus:any;
  totalstock:any;
  totalstocklus:any;
  nbrepiece:any;
  nbre:any;
  selectedTab:any;
  description:any;
  code_inventaire:any;
  //sale_status: string = '';
  item_id: string = '';
  quantity: number = 0;
  prix_vente_g:number;
  poids: number = 0;
  item_location: number ;
 
  sale_id: number;
  codeacces: any;
  name:String ='';
  totalbarcodeslus:any;
  anggota: any;
  public showCamera = false;
  public textScanned: any = '';
  isFlashlight = false;
  constructor(  private postPvdr: PostProvider,
    private router: Router,
    public toastController: ToastController,
    private actRoute: ActivatedRoute,
    private storage: Storage,
    private qrScanner: QRScanner,
    private torchLight: Flashlight,
    private nativeAudio: NativeAudio, 
    private alertCtrl:AlertController,
    public network:Network,
      public dialog:Dialogs,
      private barcodeScanner: BarcodeScanner,
      public loadingController: LoadingController
      
     
    ) { 

     // this.scanCode();
    this.scanBarcode();
    this.selectedTab='reports';
      
    }

  

    scanBarcode() {
    const options: BarcodeScannerOptions = {
      preferFrontCamera: false,
      showFlipCameraButton: true,
      showTorchButton: true,
      torchOn: false,
      prompt: 'Place a barcode inside the scan area',
      resultDisplayDuration: 500,
      formats: 'EAN_13,EAN_8,CODE_128,QR_CODE,PDF_417',
      orientation: 'portrait',
    };

    this.barcodeScanner.scan(options).then(barcodeData => {
      if (barcodeData.cancelled) {
        console.log("User cancelled the action!");
        return false;
      }
      this.scannedData = barcodeData.text;
      this.term = this.scannedData;
    }).catch(err => {
      console.log('Error', err);
    });
  }

    doRefresh(event) {
      setTimeout(() => {
        this.ionViewWillEnter();
        event.target.complete();
      }, 100);
    }
  
    loadData(event: any) {
      this.start += this.limit;
      setTimeout(() => {
      this.loadCustomer().then(() => {
      event.target.complete();
      });
      }, 500);
    }
    filterItems(searchTerm) {
      console.log(searchTerm);
      return this.backupUpUsers.filter(customer => {
          return customer.name.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1;
      });
  }

searchAndFilterItems(searchTerm) {
  const filteredItems = this.customersb.filter(item => {
      // Apply filters
  });
  return filteredItems.filter(item => {
    return filteredItems.name.toLowerCase().indexOf(searchTerm.toLowerCase()) > -1;
  });
}
  
    ionViewWillEnter() {
     
      this.customers = [];
      this.customersb=[];
      this.start = 0;
      this.loadCustomer();
      this.storage.get('session_storage').then((res) => {
        this.anggota = res;

        this.codeacces = this.anggota.codeacces;
        this.anggota = res;
        this.codeacces = this.anggota.codeacces;
        this.user_id=this.anggota.user_id;
        this.description= this.anggota.description;
        this.code_inventaire=this.anggota.code_inventaire;
        this.item_location = this.anggota.item_location;
        this.item_location = this.anggota.item_location;
        this.nbre= 0;
      });

    
    }

  ngOnInit() {
    //this.ionViewWillEnter();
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
  addCustomer() {
    this.router.navigate(['/scanbijoux']);
  }
  retour(){
    this.router.navigate(['/customer']);
  }
  retour2(){
    this.router.navigate(['/customer']);
  }
  verifCode(){
    this.customers = [];
    return new Promise(resolve => {
      let body = {
        aksi: 'getqrcode',
        //limit : this.limit,
        //start : this.start,
        item_id : this.item_id,
        item_location:this.item_location,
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
  testconnecion(){
    this.network.onDisconnect().subscribe(()=>{
    
      setTimeout(()=>{
        this.dialog.alert('Attention !!! vous navez plus de connexion Internet Verifier Votre Wifi ou Donne Mobile');
              },3000);
  
    });
  }
  scanCode() {
    this.showCamera = true;
    // Optionally request the permission early
    this.qrScanner.prepare()
    .then((status: QRScannerStatus) => {
      if (status.authorized) {
        // start scanning
       // console.log('Scan en cours...' + JSON.stringify(status));
       
        let scanSub = this.qrScanner.scan().subscribe((text: String) => {
        //  console.log('Scanned something', text.result);
       
          this.textScanned = text;
          this.item_id=this.textScanned;
        
         // this.verif();
          this.createdProses(this.item_id);
         
         //this.createdProses();
          //this.comment=this.textScanned;
      //this.sale_status='1';
      
          //this.qrScanner.hide(); // hide camera preview
          //this.closeCamera();
          //this.addCustomer();
          
           
          
          
          
         
       
          scanSub.unsubscribe(); // stop scanning
          
          this.showCamera = false;
        
        });
      } else if (status.denied) {
        // camera permission was permanently denied
      } else {
        // permission was denied, but not permanently. You can ask for permission again at a later time.
      }
    })
    .catch((e: any) => console.log('Error is', e));
  }

  closeCamera() {
    this.showCamera = false;
    this.qrScanner.hide(); // hide camera preview
    this.qrScanner.destroy();
    this.turnOffTorch();
    this.retour();
    
  }
  closeCamera2() {
    this.showCamera = false;
    this.qrScanner.hide(); // hide camera preview
    this.qrScanner.destroy();
    this.turnOffTorch();
    this.retour2();
    
  }

  async presentLoading() {
   
    this.showAlert();
  }

  async qrcodeexist() {
    this.verifCode();
    if (this.poids == 0) {
      this.showAlert();
      
    

    }
   
  }

  async showAlert() {
    await this.alertCtrl.create({
header:"Validation du bijoux ",

buttons:[
{text:'Valider',handler:(res)=>{

    //this.playaudio();
    this.createdProses(this.item_id);
  
  

}

},{
text:"Annuler",handler:(res)=>{
  this.closeCamera();

}
}
]
    }).then(res =>res.present());
  }
  async verif(){
    const toast = await this.toastController.create({
      message: 'Verification en cours.... ',
      duration: 2000
    });
    toast.present();
  }

  async createdProses2() {
    if(this.codeacces==''){
     const toast = await this.toastController.create({
       message: 'Identifier vous pour valider',
       duration: 2000
     });
   }
  
    else {
     let body = {
       aksi: 'marquelu',
       comment : this.comment,
    
      // sale_status : '1',
       codeacces:this.codeacces,
       item_location : this.code_inventaire,
      
      
     };
     this.postPvdr.postData(body, 'file_aksi.php').subscribe( async data => {
       var alertpesan = data.msg;
       if (data.success) {
         
         const toast = await this.toastController.create({
           message: 'Les barcodes ont été bien validés',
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


 async confirmer(item_id) {
  if (window.confirm('Êtes-vous sûr de vouloir terminer le décompte ?')) {
      await this.createdProses(item_id);
  }
}


async deleteCharge(customer) {
  const alert = await this.alertCtrl.create({
    header: 'Confirmation',
    message: 'Êtes-vous sûr de vouloir supprimer cette id?',
    buttons: [
      {
        text: 'Annuler',
        role: 'cancel',
        handler: () => {
          console.log('Suppression annulée');
        }
      },
      {
        text: 'Supprimer',
        handler: () => {
          let body = {
            aksi: 'deletecode',
            num_sale: customer.inv_id,
            user_id:this.codeacces
          };

          this.postPvdr.postData(body, 'file_aksi.php').subscribe(data => {
            console.log(data); // Vérifiez la réponse du serveur si nécessaire
            this.ionViewWillEnter(); // Rafraîchir les données après suppression
          });
        }
      }
    ]
  });

  await alert.present();
}

annuler(){

}
checkAndAdd(term: string) {
  let body = {
    aksi: 'additemcart',
    item_id: term,
    codeacces: this.codeacces,
    date: this.heure,
    code_inventaire: this.code_inventaire
  };

  this.postPvdr.postData(body, 'file_aksi.php').subscribe(async data => {
    if (data.success) {
      this.term = '';
      this.customersb = [];
      this.loadCustomer();
    } else if (data.error) {
      const errorItem = data.error_data[0]; // Assuming only one error at a time
      const toast = await this.toastController.create({
        message: `Erreur: Ce bijou est trouvé sur ${errorItem.location_name}, n'appartient pas à la localisation indiquée.`,
        duration: 3000
      });
      toast.present();
    } else {
      this.playaudiofalse();
      const toast = await this.toastController.create({
        message: 'Erreur, Ce Bijoux est déjà Scanné',
        duration: 2000
      });
      toast.present();
     // this.closeCamera();
      this.scanBarcode();
    }
  });
}


toggleHiddenSearchbar() {
  this.showHiddenSearchbar = !this.showHiddenSearchbar;
}

validateHiddenSearchbar() {
  this.checkAndAdd(this.hiddenTerm);
  this.hiddenTerm = ''; // Réinitialiser le champ après validation
}

  async createdProses(item_id) {
   
      let body = {
        aksi: 'additeminventory',
        //comment : this.comment,
        item_id : item_id,
       // sale_status : '1',
        codeacces:this.codeacces,
       // quantity:this.quantity,
         //poids:this.poids,
        //item_location:this.item_location,
        //prix_vente_g:this.prix_vente_g,
       
      };
      this.postPvdr.postData(body, 'file_aksi.php').subscribe( async data => {
        var alertpesan = data.msg;
        if (data.success) {
          this.term='';
          this.customersb=[];
       this.loadCustomer();
          //this.router.navigate(['/scaninventaire']);
        } else {
          this.playaudiofalse();
          const toast = await this.toastController.create({
            message: 'Erreur Ce bijoux est deja Scanner ',
            duration: 2000
          });
          toast.present();
          this.closeCamera();
      this.scanBarcode();
        }
        
      });
    
  
}

suggestSearch() {
  if (this.searchTerm && this.searchTerm.trim() != '') {
    let body = {
      aksi: 'getlistebijoux',
      searchTerm: this.searchTerm,
      item_location:this.item_location,
      code_inventaire:this.code_inventaire
    };

    this.postPvdr.postData(body, 'file_aksi.php').subscribe(data => {
      if (data.success) {
       // this.suggestedResults = []; // Réinitialiser les résultats de la suggestion
        
        // Parcourir les résultats renvoyés et les stocker dans suggestedResults
        for (let result of data.result) {
          this.suggestedResults.push(result);
        }
      } else {
        console.error('Erreur lors de la récupération des suggestions de recherche.');
      }
    });
  } else {
    this.suggestedResults = []; // Réinitialiser les résultats de la suggestion si le champ de recherche est vide
  }
}



loadCustomer() {
  return new Promise(resolve => {
    let bodyliste = {
      aksi: 'getlistebijoux',
      limit : this.limit,
      start : this.start,
      codeacces : this.codeacces,
      item_location : this.stockss,
    };
    let body = {
      aksi: 'getdatainventaire',
      limit : this.limit,
      start : this.start,
      codeacces : this.codeacces,
      item_location : this.item_location,
    };

    
    let bodyplateau = {
      aksi: 'gettotalplateau',
      limit : this.limit,
      start : this.start,
      codeacces : this.codeacces,
      item_location : this.stockss,
    };

    let body2 = {
      aksi: 'gettotallus',
      limit : this.limit,
      start : this.start,
      codeacces : this.codeacces,
      item_location : this.item_location,
      code_inventaire:this.code_inventaire
    };
     let body3 = {
      aksi: 'gettotalnonlus',
      limit : this.limit,
      start : this.start,
      codeacces : this.codeacces,
      item_location : this.item_location,
      code_inventaire:this.code_inventaire
    };
    let body4 = {
      aksi: 'gettotalvalide',
      limit : this.limit,
      start : this.start,
      codeacces : this.codeacces,
      item_location : this.item_location,
    };
    let bodyst = {
      aksi: 'getallstockinv',
      limit : this.limit,
      start : this.start,
     // identification : this.identificationchoix,
    };
    

    this.postPvdr.postData(body, 'file_aksi.php').subscribe(data => {
      for (let customer of data.result) {
       
        this.customers.push(customer);
       
      }
      resolve(true);
    });
    this.postPvdr.postData(bodyst, 'file_aksi.php').subscribe(data => {
      this.stocks = data.result;
      resolve(true);
    });
    this.postPvdr.postData(bodyliste, 'file_aksi.php').subscribe(data => {
      for (let customer of data.result) {
       
        this.customersb.push(customer);
       
      }
      resolve(true);
    });

    this.postPvdr.postData(body2, 'file_aksi.php').subscribe(data => {
      for (let customer of data.result) {
        this.nbre =0;
        this.totallus = customer.totallus;
        this.totalluspoids=customer.totalluspoids;
       // this.nbrepiece= customer.nbrepiece;
      
       
      }
      resolve(true);
    });

    this.postPvdr.postData(bodyplateau, 'file_aksi.php').subscribe(data => {
      for (let customer of data.result) {
        this.nbre =0;
      //  this.totallus = customer.totallus;
        this.totalbarcodeslus=customer.totalbarcodeslus;
        this.totalpoids=customer.totalpoids;
        this.nbrepiece= customer.totalarticles;
       this.totalpoidsN= customer.totalpoidsN;
       this.totalquantityN= customer.totalquantityN;
      
       
      }
      resolve(true);
    });

    this.postPvdr.postData(body3, 'file_aksi.php').subscribe(data => {
      for (let customer of data.result) {
        this.nbre =0;
        this.totalstockn = customer.totalstockn;
        this.totalstockpoids=customer.totalstockpoids;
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


  });
}

validertableau(){
  this.showConfirmvente();
}

async showConfirmvente() {
  await this.alertCtrl.create({
header:"Voulez vous Confirmer la lecture de ce plateau ",

buttons:[
{text:'Confirmer',handler:(res)=>{


  //this.playaudio();
  this.createdProses2();



}

},{
text:"Annuler",handler:(res)=>{


}
}
]
  }).then(res =>res.present());
}




}