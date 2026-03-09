import { Component, input, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Weather } from '../../services/weather';

@Component({
  selector: 'forecast',
  imports: [CommonModule],
  templateUrl: './forecast.html',
  styleUrl: './forecast.css',
})
export class Forecast {

  currDate = new Date();


  // Parent se data receive karne ke liye variables
  @Input() forecastList: any[] = [];

}
