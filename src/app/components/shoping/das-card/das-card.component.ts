import { Component, computed, inject, signal } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
// import { DummyJsonService } from '../../services/dummy-json.service';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { UserService } from '../../../services/user.service';
import { CommonService } from '../../../services/common.service';
import { CommoncardComponent } from '../../../commoncard/commoncard.component';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { CartPayload } from '../../../product.interface'
import { MatIconModule } from '@angular/material/icon';
import { MatButton } from "@angular/material/button";
@Component({
  selector: 'app-das-card',
  imports: [MatCardModule, CommoncardComponent, MatPaginatorModule, MatIconModule, MatButton],
  templateUrl: './das-card.component.html',
  styleUrl: './das-card.component.scss'
})

export class DasCardComponent {
  toastrService = inject(ToastrService);
  service = inject(UserService);
  products = signal<any[]>([]);
  wishlistCount = computed(() => this.service.wishlistProducts().length);
  router = inject(Router);


  paginatedProducts = signal<any[]>([]);

  pageSize = 8;
  pageIndex = 0;
  length = 0;
  allProducts = signal<any[]>([]);

  productId: any = inject(CommonService);
  async ngOnInit() {
    this.product();
    // this.wishlistcounts.set(
    //   this.service.wishlistProducts().length
    // );
  }

  async product() {

    try {

      const data = await this.service.product();

      const list = Array.isArray(data)
        ? data
        : data.products || [];

      this.products.set(list);

      this.length = list.length;

      this.updatePagination();

    } catch (error) {
      console.error(error);
    }

  }
  trackById(index: number, product: any) {
    return product.id;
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
  async searchProduct(value: string) {

    value = value.trim();

    if (!value) {
      await this.product();   // Full product list
      return;
    }

    const data = await this.service.searchProducts(value);

    const list = data.products || [];

    this.products.set(list);
    this.length = list.length;
    this.pageIndex = 0;

    this.updatePagination();
  }
  async addCart(data: any) {

    this.service.addToWishlist(data);

    // this.wishlistcounts.set(
    //   this.service.wishlistProducts().length
    // );

    this.toastrService.success('Added to Wishlist');
  }
  updatePagination() {

    const start = this.pageIndex * this.pageSize;
    const end = start + this.pageSize;

    this.paginatedProducts.set(
      this.products().slice(start, end)
    );

  }
  onPageChange(event: PageEvent) {

    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;

    this.updatePagination();

  }
}
