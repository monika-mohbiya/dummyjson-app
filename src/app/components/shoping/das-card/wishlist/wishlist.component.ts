import { Component, effect, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { UserService } from '../../../../services/user.service';
import { MatCardModule } from '@angular/material/card';
import { CommoncardComponent } from '../../../../commoncard/commoncard.component';
import { CommonService } from '../../../../services/common.service';
import { Router } from '@angular/router';
import { MatPaginator, type PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-wishlist',
  imports: [MatIconModule, MatCardModule, CommoncardComponent, MatPaginator],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent {
  service = inject(UserService);

  productId = inject(CommonService);
  router = inject(Router);

  pageSize = 8;
  pageIndex = 0;
  length = 0;

  wishlistProducts = this.service.wishlistProducts;
  paginatedProducts = signal<any[]>([]);
  constructor() {
    effect(() => {
      if (this.wishlistProducts().length === 0) {
        this.router.navigateByUrl('/pagenotfound'); // apna route likho
      }
      this.length = this.wishlistProducts().length;

      const start = this.pageIndex * this.pageSize;
      const end = start + this.pageSize;

      this.paginatedProducts.set(
        this.wishlistProducts().slice(start, end)
      );
    });
  }

  ngOnInit() {
    this.refreshPagination();
  }

  refreshPagination() {
    this.length = this.wishlistProducts().length;

    const start = this.pageIndex * this.pageSize;
    const end = start + this.pageSize;

    this.paginatedProducts.set(
      this.wishlistProducts().slice(start, end)
    );
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;

    this.refreshPagination();
  }
  removeWishlist(id: number) {
    this.service.removeFromWishlist(id);

    // Agar current page empty ho gayi ho to previous page par aa jao
    if (
      this.pageIndex > 0 &&
      this.pageIndex * this.pageSize >= this.service.wishlistProducts().length
    ) {
      this.pageIndex--;
    }

    this.refreshPagination();
  }
  async searchProduct(value: string) {

    value = value.trim();

    if (!value) {
      await this.wishlistProducts();   // Full product list
      return;
    }

    const data = await this.service.searchProducts(value);

    const list = data.products || [];

    this.wishlistProducts.set(list);
    this.length = list.length;
    this.pageIndex = 0;

    this.refreshPagination();
  }
  async routeNav1(val: any) {

    // await this.requestPermissionAndGetToken();
    try {
      // await this.service.productview(val);
      this.productId.selectedId.set(val)
      this.router.navigateByUrl('/view-card')

    } catch (error) {
      console.error('❌ Failed to fetch product view:', error);
    }

  }
  async routeNav(val: any) {

    try {

      // this.productId.selectedId.set(val)
      this.router.navigateByUrl('/' + val)

    } catch (error) {
      console.error('❌ Failed to fetch product view:', error);
    }

  }
}