import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ParticipanteService } from 'src/app/services/participante';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule,RouterModule]
})
export class RegistroPage {
  form: FormGroup;

  constructor(private fb: FormBuilder, private participanteService: ParticipanteService) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      rut: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      telefono: ['', Validators.required],
      edad: ['', Validators.required],
      genero: ['', Validators.required],
      direccion: ['', Validators.required],
      discapacidad: [''],
      equipo: ['', Validators.required],
    });
  }

  registrarParticipante() {
    if (this.form.valid) {
      this.participanteService.addParticipante(this.form.value);
      this.form.reset();
      alert('✅ Participante registrado con éxito');
    }
  }
}
