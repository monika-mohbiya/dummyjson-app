// src/app/services/user.service.ts

import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import type { CartPayload } from '../product.interface';

@Injectable({
    providedIn: 'root'
})
export class UserService {

    wishlistProducts = signal<any[]>(
        JSON.parse(localStorage.getItem('wishlist') || '[]')
    );
    constructor(private http: HttpClient) { }
    apiURL = 'https://dummyjson.com/'
    getUsers() {
        return this.http.get<any[]>(
            'https://jsonplaceholder.typicode.com/users'
        );
    }
    async product(): Promise<any> {
        return await firstValueFrom(
            this.http.get(this.apiURL + 'products')
        );
    }
    async productview(id: any): Promise<any> {
        return await firstValueFrom(
            this.http.get(this.apiURL + 'products/' + id)
        );
    }
    async searchProducts(query: string): Promise<any> {
        return await firstValueFrom(
            this.http.get(this.apiURL + `/products/search?q=${query}`)
        );
    }
    async addtoCart(data: CartPayload): Promise<any> {
        return await firstValueFrom(
            this.http.post(this.apiURL + `/carts/add`, data)
        );
    }
    // async userwishlist(userId: number): Promise<any> {
    //     return await firstValueFrom(
    //         this.http.get(this.apiURL + `/carts/` + userId)
    //     );
    // }


    addToWishlist(product: any) {
        const currentWishlist = this.wishlistProducts();

        // Duplicate check (optional)
        const exists = currentWishlist.some(item => item.id === product.id);

        if (!exists) {
            const updatedWishlist = [...currentWishlist, product];

            this.wishlistProducts.set(updatedWishlist);

            // Save in localStorage
            localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
        }
    }

    removeFromWishlist(id: number) {
        const updatedWishlist = this.wishlistProducts().filter(
            item => item.id !== id
        );

        this.wishlistProducts.set(updatedWishlist);
        localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
    }
}