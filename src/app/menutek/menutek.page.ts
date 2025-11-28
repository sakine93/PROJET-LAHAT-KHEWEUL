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
import { CustomerPage } from '../customer/customer.page';
import { MiseajourapkPage } from '../miseajourapk/miseajourapk.page';
import { MoninventairePage } from '../moninventaire/moninventaire.page';
@Component({
  selector: 'app-menutek',
  templateUrl: './menutek.page.html',
  styleUrls: ['./menutek.page.scss'],
})
export class MenutekPage implements OnInit {
  description:string='';
  notificationEnabled: boolean = true;
  first_name:string='';
  last_name:string='';
  user_id:any;
  constructor(private modalController: ModalController,    private storage: Storage,    private router: Router,
    public toastController: ToastController) { }

  ngOnInit() {
    this.first_name=this.first_name;
  }

  closeModal(){
    this.modalController.dismiss();
  } 
  barcoder(){
    this.router.navigate(['/barcodes']);
    this.closeModal();
  } 

  async proseslogout() {
    this.storage.clear();
    this.router.navigate(['/login']);
    this.closeModal();
    const toast = await this.toastController.create({
      message: 'Vous etes Deconnecté !',
      duration: 2000
     });
    toast.present();
  
  }

  reportinv(){
    this.router.navigate(['/moninventaire']);
    this.closeModal();
   
  }

  async choixtitre() {
    this.closeModal();
    const modale = await this.modalController.create({
      component: TitrevendrePage,
      cssClass: 'my-custom-class',
    });
    return await modale.present();
  }

  faireachat(){
    
    this.router.navigate(['/updateachatpoids']);
    this.closeModal();
  }

  changepassword(){
    this.router.navigate(['changepassword']);
    this.closeModal();
  }
  

  historiquevente(){
    this.router.navigate(['/historiquevente']);
    this.closeModal();
  }
  historiqueachats(){
    this.router.navigate(['/historiqueachats']);
    this.closeModal();
  }

  mespoints(){
    this.router.navigate(['/mespoints']);
    this.closeModal();
  }

  

}
