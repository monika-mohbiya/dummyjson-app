import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})

export class AuthService {

    isLoggedIn = signal(false);

    login(token: string) {

        localStorage.setItem('Access Token:', token);

        this.isLoggedIn.set(true);
    }
    isLogged_In(): boolean {
        // return localStorage.getItem('isLoggedIn') === 'true';
        return !!localStorage.getItem('Access Token:');
    }
    logout(): void {

        return localStorage.removeItem('Access Token:');

        this.isLoggedIn.set(false);
    }

    checkLogin() {

        const token = localStorage.getItem('Access Token:');

        this.isLoggedIn.set(!!token);
    }
}