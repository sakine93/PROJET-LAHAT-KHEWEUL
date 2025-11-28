import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, LoadingController, ToastController } from '@ionic/angular';
import { PostProvider } from '../../providers/post-provider';
import { Storage } from '@ionic/storage';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  selectedProfile: string;
 username: string = '';
 username2: string = '';
 password: string = '';
 errorMessage:any;
 location_id: string;
  constructor(
    private router: Router,
    public toastController: ToastController,
    private postPvdr: PostProvider,
    private storage: Storage,
    private alertController: AlertController,
    private loadingController: LoadingController,
    ) {
      this.selectedProfile = '';
     }

  ngOnInit() {

  }

  async showProfile() {
    if (this.selectedProfile === '') {
      const alert = await this.alertController.create({
        header: 'Erreur',
        message: 'Veuillez sélectionner un profil',
        buttons: ['OK']
      });
      await alert.present();
    }
  }


  getBoutiqueName(id: string): string {
    switch (id) {
      case 'SC':
        return 'Boutique SACRE COEUR';
      case 'PK':
        return 'Boutique PIKINE';
  
      default:
        return '';
    }
  }

  vieux(){
    this.username='vieux';
    this.username2='Compte Vieux';
  }
  ibou(){
    this.username='ibrahima';
    this.username2='Compte Ibrahima';
  }
  fatou(){
    this.username='fatou';
    this.username2='Compte ND Fatou';
  }

  formRegister() {
    this.router.navigate(['/register']);
  }

  async proseslogin() {
    if (this.selectedProfile !== '' && this.password !== '') {
      const loading = await this.loadingController.create({
        message: 'Vérification de votre compte en cours...',
      });
      await loading.present();
  
      // Dictionnaire des noms de boutique
      const boutiqueNames = {
        IS: 'Islam 1',
        AT: 'Anta Niang',
        SG: 'Sengold',
      };
  
      // Récupérer le nom de la boutique sélectionnée
      const boutiqueName = boutiqueNames[this.location_id] || 'Inconnue';
  
      let body = {
        username: this.selectedProfile,
        password: this.password,
        location_id: this.location_id,
        aksi: 'login',
      };
  
      this.postPvdr.postData(body, 'file_aksi.php').subscribe(
        async (data) => {
          // Cacher le message de chargement
          await loading.dismiss();
  
          if (data.success) {
            if (data.result.identification !== this.location_id) {
              // Si la boutique actuelle est différente
              const changeBoutique = await this.alertController.create({
                header: 'Changement de boutique',
                message: `La boutique sélectionnée (${boutiqueName}) est différente de votre affectation actuelle. Nous allons effectuer un changement.`,
                buttons: [
                  {
                    text: 'Annuler',
                    role: 'cancel',
                    handler: () => {
                      console.log('Changement de boutique annulé.');
                    },
                  },
                  {
                    text: 'Continuer',
                    handler: async () => {
                      const updating = await this.loadingController.create({
                        message: 'Nous changeons votre boutique. Un instant...',
                      });
                      await updating.present();
  
                      let updateBody = {
                        user_id: data.result.user_id,
                        new_location_id: this.location_id,
                        aksi: 'update_location',
                      };
  
                      this.postPvdr.postData(updateBody, 'file_aksi.php').subscribe(
                        async (updateData) => {
                          await updating.dismiss();
                          if (updateData.success) {
                            this.storage.set('session_storage', data.result);
                            this.router.navigate(['/customer']);
                            const toast = await this.toastController.create({
                              message: `Bienvenue ! Boutique (${boutiqueName}) votre profil est bien a jour .`,
                              duration: 2000,
                            });
                            toast.present();
                          } else {
                            const toast = await this.toastController.create({
                              message: updateData.msg,
                              duration: 2000,
                            });
                            toast.present();
                          }
                        },
                        async (error) => {
                          await updating.dismiss();
                          console.error('Erreur de mise à jour :', error);
                          const toast = await this.toastController.create({
                            message: 'Erreur lors de la mise à jour de la boutique.',
                            duration: 2000,
                          });
                          toast.present();
                        }
                      );
                    },
                  },
                ],
              });
  
              await changeBoutique.present();
            } else {
              // Si la boutique est correcte
              this.storage.set('session_storage', data.result);
              this.router.navigate(['/customer']);
              const toast = await this.toastController.create({
                message: `Bienvenue dans la boutique ${boutiqueName} !`,
                duration: 2000,
              });
              toast.present();
            }
          } else {
            const toast = await this.toastController.create({
              message: data.msg,
              duration: 2000,
            });
            toast.present();
          }
        },
        async (error) => {
          // Cacher le message de chargement
          await loading.dismiss();
  
          console.error('Erreur lors de la connexion :', error);
          const toast = await this.toastController.create({
            message: 'Erreur de connexion. Veuillez réessayer.',
            duration: 2000,
          });
          toast.present();
        }
      );
    } else {
      const toast = await this.toastController.create({
        message: 'Veuillez remplir tous les champs.',
        duration: 2000,
      });
      toast.present();
  
      // Réinitialiser les champs d'identifiants
      this.clear();
    }
  
    // Vider les champs d'identifiants
    this.selectedProfile = '';
    this.password = '';
  }
  
  
  
  


    
    addNumber(num: number) {
     
      if (this.password.length < 6) {
       
        this.password += num;
        this.updateDots();
      }else if (this.password.length === 6) {
       
       // this.proseslogin();
      }
    }
    clear() {
      this.password = '';
      this.updateDots();
  
    }

  updateDots() {
    const dots = document.querySelectorAll('.password-dot');
    for (let i = 0; i < 6; i++) {
      if (i < this.password.length) {
        dots[i].classList.add('dot-active');
      } else {
        dots[i].classList.remove('dot-active');
      }
    }
  }
  }
