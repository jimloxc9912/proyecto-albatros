import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  private fb = inject(FormBuilder);
  
  contactoForm: FormGroup;
  mensajeExito: string = '';

  constructor() {
    this.contactoForm = this.fb.group({
      nombreCompleto: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.pattern(/^\d{13}$/)]],
      mensaje: ['', [Validators.required, Validators.minLength(50)]],
      aceptarTerminos: [false, [Validators.requiredTrue]]
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.contactoForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit(): void {
    if (this.contactoForm.valid) {
      console.log('Formulario enviado:', this.contactoForm.value);
      this.mensajeExito = '¡Mensaje enviado correctamente! Nos pondremos en contacto contigo pronto.';
      
      // Resetear formulario después de 3 segundos
      setTimeout(() => {
        this.contactoForm.reset();
        this.mensajeExito = '';
      }, 3000);
    } else {
      // Marcar todos los campos como tocados para mostrar errores
      Object.keys(this.contactoForm.controls).forEach(key => {
        this.contactoForm.get(key)?.markAsTouched();
      });
    }
  }
}
