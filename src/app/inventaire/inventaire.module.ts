import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { InventairePage } from './inventaire.page';
import { QRCodeModule } from 'angularx-qrcode';
import { CustomerPage } from '../customer/customer.page';
import { UpdateitemPage } from '../updateitem/updateitem.page';
import { FaturerecuPage } from '../faturerecu/faturerecu.page';
import { FacturebijouxPage } from '../facturebijoux/facturebijoux.page';
const routes: Routes = [
  {
    path: '',
    component: InventairePage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    QRCodeModule,
    RouterModule.forChild(routes)
  ],

  declarations: [],
  entryComponents:[InventairePage,FaturerecuPage,FacturebijouxPage,CustomerPage]

})
export class InventairePageModule {}
