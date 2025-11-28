import { Component, OnInit } from '@angular/core';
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
declare var navigator: any;

@Component({
  selector: 'app-contact',
  templateUrl: './contact.page.html',
  styleUrls: ['./contact.page.scss'],
})
export class ContactPage implements OnInit {
  scannedData: any;
  encodedData: '';
  full_name:any;
  totalparticipetontine:any;
  pet:any;
  encodeData: any;
  inputData: any;
  qrData = null;
  createdCode = null;
  scannedCode = null;
  item_id: string = '';
  customers: any = [];
  customerstransf:any=[];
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
  totalmessage:any;
  nbrepoidsrecu:any
  nbrepiece:any;
  nbrepoids:any;
  nbre:any;
  point:any;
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
    private postPvdr: PostProvider,
    public toastController: ToastController,
    private storage: Storage,
    public network:Network,
    public dialog:Dialogs,
    public alertCtrl:AlertController,
    private barcodeScanner: BarcodeScanner,
    public loadingController: LoadingController,
    public modalController: ModalController,
    private alertController: AlertController
  ) { }

  ngOnInit() {
  }

  doRefresh(event) {
    setTimeout(() => {
      this.ionViewWillEnter();
     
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

  goBack(){
    this.router.navigate(['customer']);
  }

  ionViewWillEnter() {
    this.customers = [];
    this.customerstransf =[];
    this.customerstransfsen =[];
    this.start = 0;
    this.loadCustomer();
    this.storage.get('session_storage').then((res) => {
      this.anggota = res;
      this.username = this.anggota.username;
      this.full_name = this.anggota.full_name;
      this.codeacces = this.anggota.codeacces;
      this.phone_number = this.anggota.phone_number;
      this.item_location = this.anggota.item_location;
      this.boutique=this.anggota.boutique;
      this.nbre= 0;
    });
  }

  importContact() {
    /*
    const newContact = navigator.contacts.create();

    newContact.displayName = 'John Doess';

    const phoneNumbers = [];
    phoneNumbers[0] = new ContactField('mobile', '+1234567890', true);
    newContact.phoneNumbers = phoneNumbers;

    newContact.save(
      () => {
        console.log('Contact saved successfully.');
      },
      (error) => {
        console.error('Error saving contact:', error);
      }
    );
    */
  }

  loadCustomer() {
    return new Promise(resolve => {
      let body = {
        aksi: 'getcontact',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
      };

      let body2 = {
        aksi: 'gettotal',
        limit : this.limit,
        start : this.start,
        codeacces : this.codeacces,
        item_location : this.item_location,
      };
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
      

      this.postPvdr.postData(body, 'file_aksi.php').subscribe(data => {
        for (let contact of data.result) {
         
          this.customers.push(contact);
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
      this.postPvdr.postData(body6, 'file_aksi.php').subscribe(data => {
        for (let customer of data.result) {
         
          this.customerstransfsen.push(customer);
         // this.meseur='Aucun bijoux en vente ?';
        
         
        }
        resolve(true);
      });
    });
  }


}
