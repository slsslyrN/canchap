import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ParticipanteService {
  private storageKey = 'participantes';
  private categoriasKey = 'categorias'; // nueva clave para categorías

  constructor() {}

  getParticipantes(): any[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  addParticipante(p: any) {
    const participantes = this.getParticipantes();
    participantes.push(p);
    localStorage.setItem(this.storageKey, JSON.stringify(participantes));
  }

  clearParticipantes() {
    localStorage.removeItem(this.storageKey);
  }

  deleteParticipante(index: number) {
    const participantes = this.getParticipantes();
    participantes.splice(index, 1);
    localStorage.setItem(this.storageKey, JSON.stringify(participantes));
  } 

  // 🔹 Categorías
  getCategorias(): string[] {
    const data = localStorage.getItem(this.categoriasKey);
    return data ? JSON.parse(data) : [];
  }

  setCategorias(categorias: string[]) {
    localStorage.setItem(this.categoriasKey, JSON.stringify(categorias));
  }
}
