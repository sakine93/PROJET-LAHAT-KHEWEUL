import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { PostProvider } from '../../providers/post-provider';
import { async } from 'q';
import { Storage } from '@ionic/storage';
import { QRCodeModule } from 'angularx-qrcode';
import { Network } from '@ionic-native/network/ngx';
import { Dialogs } from '@ionic-native/dialogs/ngx';

@Component({
  selector: 'app-changepassword',
  templateUrl: './changepassword.page.html',
  styleUrls: ['./changepassword.page.scss'],
})
export class ChangepasswordPage implements OnInit {

  full_name: string = '';
  phone_number: string = '';
  user_id: any;
  password: string = '';
  confirm_password: string = '';
  anggota: any;
   constructor(
     private router: Router,
     public toastController: ToastController,
     private postPvdr: PostProvider,
     private storage: Storage,
     ) { }
 
   ngOnInit() {
 
   }
   ionViewWillEnter() {
   
    this.storage.get('session_storage').then((res) => {
      this.anggota = res;
      this.user_id = this.anggota.user_id;
    //  this.codeacces = this.anggota.codeacces;
     
      
    });
  }
 
   formLogin() {
     this.router.navigate(['/customer']);
   }
 
   async changepassword() {
    if (this.password == '') {
       const toast = await this.toastController.create({
         message: 'Le mot de passe est obligatoire',
         duration: 2000
         });
       toast.present();
 
     } else if (this.password != this.confirm_password) {
       const toast = await this.toastController.create({
         message: 'Les deux mots de passe ne corespondent pas',
         duration: 2000
         });
       toast.present();
     } else {
       let body = {
        
        
         user_id: this.user_id,
         password: this.password,
         aksi: 'changer_password'
       };
       this.postPvdr.postData(body, 'file_aksi.php').subscribe(async data => {
        var alertpesan = data.msg;
        if (data.success) {
          this.router.navigate(['/login']);
          const toast = await this.toastController.create({
           message: 'Votre Mot de passe à étè bien modifié',
           duration: 2000
          });
          toast.present();
        } else {
          const toast = await this.toastController.create({
            message: alertpesan,
            duration: 2000
          });
        }
      });
 
     }
   }
 
}
