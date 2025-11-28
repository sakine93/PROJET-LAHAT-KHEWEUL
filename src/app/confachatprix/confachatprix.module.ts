import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { ConfachatprixPage } from './confachatprix.page';

const routes: Routes = [
  {
    path: '',
    component: ConfachatprixPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [], // Supprimez MenutekPage de cette liste
  entryComponents: [ConfachatprixPage]
})
export class ConfachatprixPageModule {}
