import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ParticipanteService } from 'src/app/services/participante';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-participantes',
  templateUrl: './participantes.page.html',
  styleUrls: ['./participantes.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule]
})
export class ParticipantesPage {
  participantes: any[] = [];

  constructor(private participanteService: ParticipanteService) {}

  ionViewWillEnter() {
    this.participantes = this.participanteService.getParticipantes();
  }

  borrarParticipante(index: number) {
    this.participanteService.deleteParticipante(index);
    this.participantes = this.participanteService.getParticipantes();
  }
}
