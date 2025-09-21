import { Router } from '@angular/router';
import { Component, inject } from '@angular/core';
import { carModel, carResponse } from '../../Model/car';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-vehicles',
  imports: [FormsModule, NgClass],
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.scss',
})
export class Vehicles {
  newCarObj: carModel;
  private http: HttpClient = inject(HttpClient);
  private Router = inject(Router);
  carList: carModel[] = [];

  constructor() {
    this.newCarObj = new carModel();
    console.log(this.newCarObj);
  }

  ngOnInit(): void {
    this.getAllcars();
  }

  getAllcars() {
    this.http
      .get<carResponse>(
        'https://freeapi.miniprojectideas.com/api/CarRentalApp/GetCars'
      )
      .subscribe({
        next: (res: carResponse) => {
          console.log(res);
          this.carList = res.data;
        },
      });
  }

  onEdit(item: any) {
    this.newCarObj = item;
    this.Router.navigate(['/add-vehicles']);
  }

  onDelete(id: any) {
    console.log(this.newCarObj);
    this.http
      .delete(
        'https://freeapi.miniprojectideas.com/api/CarRentalApp/DeleteCarbyCarId?carId=' +
          id
      )
      .subscribe({
        next: (res) => {
          console.log(res);
          alert('Car Added Successfully');
          this.getAllcars();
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
