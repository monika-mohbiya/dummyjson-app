import { Component, inject } from '@angular/core';
import { CommonService } from '../../../../services/common.service';
import { MainService } from '../../../../services/main.service';
import { UserService } from '../../../../services/user.service';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';


@Component({
  selector: 'app-das-view-card',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './das-view-card.component.html',
  styleUrl: './das-view-card.component.scss'
})
export class DasViewCardComponent {

  private readonly commonService = inject(CommonService);
  private readonly service = inject(UserService);
  router = inject(Router)
  product: any = null;

  constructor() {
    this.loadProduct();
  }
  async routeNav(val: any) {

    try {

      // this.productId.selectedId.set(val)
      this.router.navigateByUrl('/' + val)

    } catch (error) {
      console.error('❌ Failed to fetch product view:', error);
    }

  }
  async loadProduct(): Promise<void> {
    try {
      const id = this.commonService.selectedId();

      if (!id) return;

      this.product = await this.service.productview(id);

    } catch (error) {
      console.error('Failed to fetch product view:', error);
    }
  }
}