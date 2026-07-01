import {
  Component,
  DestroyRef,
  inject,
  signal,
  OnInit
} from '@angular/core';

import { Router, RouterOutlet } from '@angular/router';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { fromEvent, type Observable } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { LoaderComponent } from './components/loader/loader.component';
import { MainService } from './services/main.service';
import { LoaderService } from './services/loader.service';
import { AuthService } from './services/auth.service';
import { AsyncPipe, JsonPipe } from '@angular/common';
// import { UsersComponent } from './components/users.component';
import { selectCount } from './store/counter/counter.selectors';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-root',

  imports: [
    LoaderComponent,
    RouterOutlet,

    MatToolbarModule,
    MatSidenavModule,
    MatListModule,

    MatButtonModule,
    MatIconModule,
  ],

  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})

export class AppComponent implements OnInit {

  private router = inject(Router);

  private mainService = inject(MainService);

  private destroyRef = inject(DestroyRef);
  private store = inject(Store);
  loader = inject(LoaderService);

  // Mobile Signal
  isMobile = signal(false);
  authService = inject(AuthService);

  count$: Observable<number>;

  constructor() {
    this.count$ = this.store.select(selectCount);
  }

  ngOnInit(): void {
    this.authService.checkLogin();
    this.checkScreen();

    fromEvent(window, 'resize')
      .pipe(
        debounceTime(200),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.checkScreen();
      });
  }

  checkScreen(): void {
    this.isMobile.set(window.innerWidth <= 768);
  }

  routeNav(path: string): void {
    this.router.navigate([path]);
  }

  async testNav(link: string): Promise<void> {

    try {

      const user = await this.mainService.getCurrentUser();

      // console.log('Logged user:', user);

      this.router.navigate([link]);

    } catch (err) {

      console.error('Unauthorized / token expired');
    }
  }
}