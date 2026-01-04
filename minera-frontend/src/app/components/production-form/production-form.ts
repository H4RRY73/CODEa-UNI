import { Component } from '@angular/core';
import {Mining} from '../../services/mining';
import {Router} from '@angular/router';

@Component({
  selector: 'app-production-form',
  standalone: false,
  templateUrl: './production-form.html',
  styleUrl: './production-form.css',
})
export class ProductionForm {

  // Modelo de datos inicial (Coincide con el Backend)
  record = {
    date: '',
    shift: 'Día', // Valor por defecto
    zone: 'Norte',
    extractedTons: 0,
    operatingHours: 0,
    fuelConsumption: 0,
    incidents: 0,
    mineralGrade: 0,
    equipmentId: '',
    operatorName: ''
  };

  constructor(private miningService: Mining, private router: Router) {}

  onSubmit() {
    this.miningService.createRecord(this.record).subscribe({
      next: (id) => {
        alert(`¡Registro creado con éxito! ID: ${id}`);
        this.router.navigate(['/dashboard']); // Volver al dashboard
      },
      error: (err) => {
        console.error(err);
        alert('Error al guardar el registro. Revisa la consola.');
      }
    });
  }
}
