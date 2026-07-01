import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MainService {

  private apiUrl = 'https://dummyjson.com/auth/';
  http = inject(HttpClient)




  // login(data: { username: string; password: string }): Promise<any> {
  login(): Promise<any> {
    const data = { username: 'emilys', password: 'emilyspass' }
    return firstValueFrom(
      this.http.post(this.apiUrl + 'login', data,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        })
    );
  }
  getCurrentUser(): Promise<any> {
    // const token = localStorage.getItem('Access Token:');

    return firstValueFrom(
      this.http.get(this.apiUrl + 'me'
      )
    );
  }

}
