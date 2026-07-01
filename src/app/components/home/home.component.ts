import { Component, inject, resource } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { toSignal } from '@angular/core/rxjs-interop';
import { firstValueFrom } from 'rxjs';

import { MainService } from '../../services/main.service';
import { selectCount } from '../../store/counter/counter.selectors';
import * as CounterActions from './../../store/counter/counter.actions';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatFormFieldModule,
    MatSelectModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  router = inject(Router);
  mainService = inject(MainService);
  store = inject(Store);
  selected: any = null;
  listCards = [
    { icon: "headphones", item: "Product", link: "https://dummyjson.com/products", color: "rgb(246, 126, 127)" },
    { icon: "add_shopping_cart", item: "Carts", link: "https://dummyjson.com/carts", color: "rgb(85, 185, 183)" },
    { icon: "account_circle", item: "Users", link: "https://dummyjson.com/users", color: "rgb(117, 123, 243)" },
    { icon: "pen", item: "Posts", link: "https://dummyjson.com/posts", color: "rgb(246, 124, 171)" },
    { icon: "comment", item: "Comments", link: "https://dummyjson.com/comments", color: "rgb(85, 185, 183)" },
    { icon: "format_quote", item: "Quotes", link: "https://dummyjson.com/quotes", color: "rgb(246, 126, 127)" },
    { icon: "assignment", item: "Todos", link: "https://dummyjson.com/todos", color: "rgb(246, 124, 171)" },
    { icon: "local_fire_department", item: "Recipes", link: "https://dummyjson.com/recipes", color: "rgb(117, 123, 243)" },
    { icon: "image", item: "Image", link: "https://dummyjson.com/image", color: "rgb(246, 126, 127)" },
    { icon: "lock", item: "Auth", link: "https://dummyjson.com/auth", color: "rgb(85, 185, 183)" },
  ]
  // Convert Observable to Signal
  count = toSignal(
    this.store.select(selectCount),
    { initialValue: 0 }
  );

  // Initial data fetching

  currentUserResource = resource({
    loader: async () => {
      return await this.mainService.getCurrentUser();
    }
  });

  increment() {
    this.store.dispatch(CounterActions.increment());
  }

  decrement() {
    this.store.dispatch(CounterActions.decrement());
  }

  reset() {
    this.store.dispatch(CounterActions.reset());
  }

  addValue() {
    this.store.dispatch(
      CounterActions.addValue({ value: 5 })
    );
  }
}