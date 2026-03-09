import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Weather {
  // 1. Add API Key Here..
  private apiKey = '486b9b22be11c08fc699f3681424d094';
  private baseUrl = 'https://api.openweathermap.org/data/2.5';

  constructor(private http: HttpClient){}

  // 2. Current Weather ke liye function
  getWeather(city: string) : Observable<any>{
    return this.http.get(`${this.baseUrl}/weather?q=${city}&units=metric&appid=${this.apiKey}`);
  }

  // 3. 7-Day Forecast ke liye function
  getForecast(city: string) : Observable<any>{
      return this.http.get(`${this.baseUrl}/forecast?q=${city}&units=metric&appid=${this.apiKey}`);
  }

  getWeatherByCoords(lat: number, lon: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${this.apiKey}`);
  }
}
