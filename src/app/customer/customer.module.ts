import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { CustomerPage } from './customer.page';
import { QRCodeModule } from 'angularx-qrcode';
import { TitrevendrePage } from '../titrevendre/titrevendre.page';
import { InventairePage } from '../inventaire/inventaire.page';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { PhotoProduitPage } from '../photo-produit/photo-produit.page';

import { MenutekPage } from '../menutek/menutek.page';
import { TypeventePage } from '../typevente/typevente.page';
import { ConfachatprixPage } from '../confachatprix/confachatprix.page';
import { PaimentmodalComponent } from '../paimentmodal/paimentmodal.component';
import { VentepagePage } from '../ventepage/ventepage.page';
import { BijouxetatComponent } from '../bijouxetat/bijouxetat.component';
import { ModalBijouxComponent } from '../modal-bijoux/modal-bijoux.component';
import { SystemventePage } from '../systemvente/systemvente.page';
import { DepotModalComponent } from '../depot-modal/depot-modal.component';
import { NumberAbbreviationPipe } from '../number-abbreviation.pipe';
import { ReserveComponent } from '../reserve/reserve.component';
import { PhotoInspectComponent } from '../components/photo-inspect/photo-inspect.component';
const routes: Routes = [
  {
    path: '',
    component: CustomerPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    QRCodeModule,
    Ng2SearchPipeModule,
    RouterModule.forChild(routes)
  ],
  declarations: [CustomerPage,TitrevendrePage,PhotoProduitPage,InventairePage,MenutekPage,TypeventePage,ConfachatprixPage,VentepagePage,PaimentmodalComponent,BijouxetatComponent,ModalBijouxComponent,SystemventePage,DepotModalComponent,NumberAbbreviationPipe,ReserveComponent,PhotoInspectComponent],
  entryComponents:[TitrevendrePage,PhotoProduitPage,InventairePage,MenutekPage,TypeventePage,ConfachatprixPage,VentepagePage,PaimentmodalComponent,BijouxetatComponent,ModalBijouxComponent,SystemventePage,DepotModalComponent,ReserveComponent,PhotoInspectComponent]

})
export class CustomerPageModule {}
