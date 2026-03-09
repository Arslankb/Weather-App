import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Weather } from '../../services/weather';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'search-bar',
  imports: [FormsModule, CommonModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {

  cityName: string = '';
  weatherData: any = null; // Isme data store hoga
  currentDate = new Date();

  constructor(private weatherService: Weather){}

  // Ye event parent ko city ka naam pass karega
  @Output() searchTriggered = new EventEmitter<string>();

  onSearch(){
    if(this.cityName.trim()){
      // 1. Parent ko city name bhejain taake Forecast load ho
      this.searchTriggered.emit(this.cityName);

      // 2. Apne component ka current weather load karein
      this.weatherService.getWeather(this.cityName).subscribe({
        next: (res) =>{
          this.weatherData = res;
        },
        error: (err) => alert("City Not Found!")
      })
    }
  }

  // Location wala button bhi yahan handle hoga
  getCurrentLocation(){
    navigator.geolocation.getCurrentPosition((pos) =>{
      this.weatherService.getWeatherByCoords(pos.coords.latitude, pos.coords.longitude).subscribe(res =>{
        this.weatherData = res;
      })
    })
  }
}
