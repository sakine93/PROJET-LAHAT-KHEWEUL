import { Component, Input } from '@angular/core';
import { ModalController, ToastController, LoadingController, AlertController, Platform } from '@ionic/angular';
import { PostProvider } from '../../../providers/post-provider';
import {Camera,CameraOptions} from '@ionic-native/camera/ngx'
interface ItemInfo {
  item_id: number;
  name: string;
  category: string;
  item_number?: string;
  pic_filename?: string;
  poids?: number;
  location_id?: number;
  location_name?: string;
}

@Component({
  selector: 'app-photo-inspect',
  templateUrl: './photo-inspect.component.html',
  styleUrls: ['./photo-inspect.component.scss']
})
export class PhotoInspectComponent {
  @Input() presetRef: string | undefined;

  ref = '';
  loading = false;
  item: ItemInfo | null = null;
  baseImageUrl = '';
  uploading = false;

  constructor(
    private modalCtrl: ModalController,
    private post: PostProvider,
    private toast: ToastController,
    private loadingCtrl: LoadingController,
    private alertCtrl: AlertController,
    private camera: Camera,
    private platform: Platform
  ) {}

  ionViewWillEnter() {
    if (this.presetRef) {
      this.ref = this.presetRef;
      this.onSearch();
    }
  }

  close() { this.modalCtrl.dismiss(); }

  async onSearch() {
    if (!this.ref || this.ref.trim().length < 1) {
      this.quickToast('Entre une référence valide.');
      return;
    }

    this.item = null;
    this.loading = true;
    const loader = await this.loadingCtrl.create({ message: 'Recherche...', spinner: 'crescent' });
    await loader.present();

    const body = {
      aksi: 'get_item_by_ref',
      ref: this.ref.trim()
    };

    this.post.postData(body, 'file_aksi.php').subscribe({
      next: async (res: any) => {
        this.loading = false;
        await loader.dismiss();

        if (res && res.success && res.item) {
          this.item = res.item as ItemInfo;
          this.baseImageUrl = res.base_image_url ? res.base_image_url : '';

          // ancien TS: pas de ??
          var p = (this.item && typeof this.item.poids === 'number') ? this.item.poids : 0;
          if (p <= 0) {
            this.quickToast('⚠️ Poids en stock ≤ 0 pour cet article.', 3000);
          }
        } else {
          this.quickToast((res && res.msg) ? res.msg : 'Aucun article trouvé.');
        }
      },
      error: async _ => {
        this.loading = false;
        await loader.dismiss();
        this.quickToast('Erreur réseau.');
      }
    });
  }

  // Getter compatible TS ancien (pas de optional chaining)
  get photoUrl(): string | null {
    if (!this.item) return null;
    if (!this.item.pic_filename) return null;

    if (this.baseImageUrl && this.baseImageUrl.length > 0) {
      return this.baseImageUrl + this.item.pic_filename;
    }
    return this.item.pic_filename;
  }

  async takePhoto() {
    if (!this.item) { this.quickToast('Cherche d’abord un article.'); return; }

    try {
      const options: CameraOptions = {
        quality: 70,
        destinationType: this.camera.DestinationType.DATA_URL,
        encodingType: this.camera.EncodingType.JPEG,
        mediaType: this.camera.MediaType.PICTURE,
        correctOrientation: true,
        allowEdit: false,
        targetWidth: 1280,
        targetHeight: 1280,
        sourceType: this.camera.PictureSourceType.CAMERA,
        saveToPhotoAlbum: false
      };

      const imageData = await this.camera.getPicture(options);
      const base64Data = 'data:image/jpeg;base64,' + imageData;

      const confirm = await this.alertCtrl.create({
        header: 'Utiliser cette photo ?',
        buttons: [
          { text: 'Annuler', role: 'cancel' },
          { text: 'Uploader', handler: () => this.uploadPhoto(base64Data) }
        ]
      });
      await confirm.present();
    } catch (e) {
      this.quickToast('Capture annulée.');
    }
  }

  private async uploadPhoto(imageBase64: string) {
    if (!this.item) return;

    this.uploading = true;
    const loader = await this.loadingCtrl.create({ message: 'Envoi photo...', spinner: 'crescent' });
    await loader.present();

    const body = {
      aksi: 'upload_item_photo',
      item_id: this.item.item_id,
      image_base64: imageBase64
    };

    this.post.postData(body, 'file_aksi.php').subscribe({
      next: async (res: any) => {
        this.uploading = false;
        await loader.dismiss();

        if (res && res.success) {
          if (res.pic_filename) {
            if (!this.item) this.item = { item_id: 0, name: '', category: '' };
            this.item.pic_filename = res.pic_filename;
          }
          this.quickToast('Photo enregistrée ✅');
        } else {
          this.quickToast((res && res.msg) ? res.msg : 'Échec upload.');
        }
      },
      error: async _ => {
        this.uploading = false;
        await loader.dismiss();
        this.quickToast('Erreur réseau upload.');
      }
    });
  }

  private async quickToast(message: string, duration = 1800) {
    const t = await this.toast.create({ message: message, duration: duration, position: 'top' });
    await t.present();
  }
}