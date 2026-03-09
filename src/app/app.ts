import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchBar } from './search-bar/search-bar';
import { Forecast } from './forecast/forecast';
import { Weather } from '../services/weather';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SearchBar, Forecast, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('weatherApp');

  weatherData: any = null;
  forcastData :any[] = [];

  constructor(private weatherSearvice: Weather){}

  // Jab search-bar event emit karega, ye function chalega

  handleNewSearch(city: string){
    // Current weather fetch karna
    this.weatherSearvice.getWeather(city).subscribe({
      next: (res) =>{
        this.weatherSearvice = res;
      },
      error: (err) =>console.error("Weather error:", err)
    });
    // Forecast fetch karna
    this.weatherSearvice.getForecast(city).subscribe({
      next: (res) =>{
        this.forcastData = res.list.filter((_: any, i:number) => i % 8 === 0)
      },
      error: (err) => console.error("Forecast error:", err)
    });
  }
}
