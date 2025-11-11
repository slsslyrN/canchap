import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ParticipanteService } from 'src/app/services/participante';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-equipos',
  templateUrl: './equipos.page.html',
  styleUrls: ['./equipos.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule]
})
export class EquiposPage {
  equipos: { nombre: string; integrantes: any[] }[] = [];

  constructor(private participanteService: ParticipanteService) {}

  ionViewWillEnter() {
    const participantes = this.participanteService.getParticipantes();
    const agrupados: Record<string, any[]> = {};

    // Agrupar participantes por nombre de equipo
    participantes.forEach(p => {
      if (!agrupados[p.equipo]) agrupados[p.equipo] = [];
      agrupados[p.equipo].push(p);
    });

    // Convertir a arreglo para fácil manejo en la vista
    this.equipos = Object.keys(agrupados).map(nombre => ({
      nombre,
      integrantes: agrupados[nombre],
    }));
  }
}
