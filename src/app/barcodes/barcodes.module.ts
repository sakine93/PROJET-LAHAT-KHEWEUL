import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { BarcodesPage } from './barcodes.page';
import { ModalItemComponent } from '../modal-item/modal-item.component';

const routes: Routes = [
  {
    path: '',
    component: BarcodesPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [BarcodesPage,ModalItemComponent],
  entryComponents:[ModalItemComponent]
})
export class BarcodesPageModule {}
