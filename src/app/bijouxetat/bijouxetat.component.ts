import { Component, OnInit,Input } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-bijouxetat',
  templateUrl: './bijouxetat.component.html',
  styleUrls: ['./bijouxetat.component.scss'],
})
export class BijouxetatComponent implements OnInit {
  @Input() venteInfo: any;
  constructor(private modalController: ModalController) { }

  ngOnInit() {}

  close() {
    this.modalController.dismiss();
  }

}
