import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { TransfertmenuPage } from './transfertmenu.page';
import { QRCodeModule } from 'angularx-qrcode';
import { CustomerPage } from '../customer/customer.page';
const routes: Routes = [
  {
    path: '',
    component: TransfertmenuPage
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
  declarations: [TransfertmenuPage,],
  entryComponents:[TransfertmenuPage,CustomerPage]
})
export class TransfertmenuPageModule {}
