import { NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { carModel } from '../../Model/car';
import { HttpClient } from '@angular/common/http';
import { Vehicles } from '../vehicles/vehicles';

@Component({
  selector: 'app-add-vehicles',
  imports: [FormsModule],
  templateUrl: './add-vehicles.html',
  styleUrl: './add-vehicles.scss',
})
export class AddVehicles {
  newCarObj: carModel;
  private http: HttpClient = inject(HttpClient);
  carList: carModel[] = [];

  constructor() {
    this.newCarObj = new carModel();
  }

  ngOnInit(): void {}

  onSave() {
    console.log(this.newCarObj);
    this.http
      .post(
        'https://freeapi.miniprojectideas.com/api/CarRentalApp/CreateNewCar',
        this.newCarObj
      )
      .subscribe({
        next: (res) => {
          console.log(res);
          alert('Car Added Successfully');
        },
        error: (err) => {
          console.log(err);
          alert('Error while adding the car');
        },
        complete: () => {
          console.log('Request completed');
        },
      });
  }

  onUpdate() {
    console.log(this.newCarObj);
    this.http
      .put(
        'https://freeapi.miniprojectideas.com/api/CarRentalApp/UpdateCar',
        this.newCarObj
      )
      .subscribe({
        next: (res) => {
          console.log(res);
          alert('Car Added Successfully');
        },
        error: (err) => {
          console.log(err);
          alert('Error while adding the car');
        },
        complete: () => {
          console.log('Request completed');
        },
      });
  }
}
