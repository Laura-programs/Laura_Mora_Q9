import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from '@angular/forms';
import { validate } from '@angular/forms/signals';

@Component({
  selector: 'app-validacion-formulario',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './validacion-formulario.html',
  styleUrl: './validacion-formulario.css',
})
export class ValidacionFormulario {
  tareaForm = new FormGroup ({
    nombre : new FormControl('', Validators.required),
    fechaIni : new FormControl('', Validators.required),
    fechaFin : new FormControl('', Validators.required),
    prioridad : new FormControl('', Validators.required),
    estado : new FormControl('', Validators.required),
    descripcion : new FormControl('', Validators.required)
  })

  prioridad = this.tareaForm.value.prioridad;

  enviar() {
    if(this.tareaForm.invalid) {
      this.tareaForm.markAllAsTouched();
      return;
    } else {
      confirm("Tarea guardada");
      this.tareaForm.reset();
    }
  }
}
