import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController } from '@ionic/angular';
import { ParticipanteService } from 'src/app/services/participante';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-tabla',
  templateUrl: './tabla.page.html',
  styleUrls: ['./tabla.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
})
export class TablaPage {
  equipos: { nombre: string; integrantes: any[]; puntosTotales: number; posicion?: number }[] = [];
  columnasExtra: string[] = [];

  constructor(
    private participanteService: ParticipanteService,
    private alertCtrl: AlertController
  ) {}

  ionViewWillEnter() {
    this.cargarEquipos();
  }

  cargarEquipos() {
    const participantes = this.participanteService.getParticipantes();
    const agrupados: Record<string, any[]> = {};

    participantes.forEach((p) => {
      if (!agrupados[p.equipo]) agrupados[p.equipo] = [];
      agrupados[p.equipo].push({ ...p, puntos: p.puntos || {} });
    });

    this.equipos = Object.keys(agrupados).map((nombre) => ({
      nombre,
      integrantes: agrupados[nombre],
      puntosTotales: 0,
    }));

    // 🔹 Recuperar categorías desde localStorage
    this.columnasExtra = this.participanteService.getCategorias();

    // Inicializar categorías nuevas en los integrantes si es necesario
    this.equipos.forEach(eq => {
      eq.integrantes.forEach(int => {
        if (!int.puntos) int.puntos = {};
        this.columnasExtra.forEach(col => {
          if (int.puntos[col] === undefined) int.puntos[col] = 0;
        });
      });
      eq.puntosTotales = this.getTotal(eq);
    });

    this.ordenarEquipos();
  }

  async agregarCategoria() {
    const alert = await this.alertCtrl.create({
      header: 'Agregar categoría',
      inputs: [
        { name: 'nombre', type: 'text', placeholder: 'Ej: Fuerza, Velocidad, etc.' }
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Agregar',
          handler: (data) => {
            const nombre = data.nombre?.trim();
            if (nombre && !this.columnasExtra.includes(nombre)) {
              this.columnasExtra.push(nombre);
              this.participanteService.setCategorias(this.columnasExtra); // guardar en localStorage

              this.equipos.forEach(eq => {
                eq.integrantes.forEach(int => {
                  if (!int.puntos) int.puntos = {};
                  int.puntos[nombre] = 0;
                });
                eq.puntosTotales = this.getTotal(eq);
              });
              this.ordenarEquipos();
            }
          }
        }
      ]
    });

    await alert.present();
  }

  async eliminarCategoria(col: string) {
    const alert = await this.alertCtrl.create({
      header: 'Eliminar categoría',
      message: `¿Deseas eliminar la categoría "${col}"? Esto borrará los puntos de todos los integrantes para esta categoría.`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => {
            // Eliminar la columna de columnasExtra
            this.columnasExtra = this.columnasExtra.filter(c => c !== col);
            this.participanteService.setCategorias(this.columnasExtra);

            // Eliminar la propiedad de puntos de cada integrante
            this.equipos.forEach(eq => {
              eq.integrantes.forEach(int => {
                if (int.puntos) delete int.puntos[col];
              });
              // Recalcular total
              eq.puntosTotales = this.getTotal(eq);
            });

            this.ordenarEquipos();
          }
        }
      ]
    });

    await alert.present();
  }

  actualizarPuntos(equipo: any, integrante: any, col: string, valor: string) {
    const puntos = Number(valor) || 0;
    if (!integrante.puntos) integrante.puntos = {};
    integrante.puntos[col] = puntos;

    equipo.puntosTotales = this.getTotal(equipo);
    this.ordenarEquipos();
  }

  getPuntosPorColumna(equipo: any, col: string): number {
    return equipo.integrantes.reduce((total: number, i: any) => total + (i.puntos?.[col] || 0), 0);
  }

  getTotal(equipo: any): number {
    return this.columnasExtra.reduce((total, col) => total + this.getPuntosPorColumna(equipo, col), 0);
  }

  ordenarEquipos() {
    this.equipos.sort((a, b) => b.puntosTotales - a.puntosTotales);
    this.equipos.forEach((eq, i) => (eq.posicion = i + 1));
  }
}
