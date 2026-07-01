import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { userReducer } from './store/users/user.reducer';
import { UserEffects } from './store/users/user.effects';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { loaderInterceptor } from './main.interceptor';
import { counterReducer } from './store/counter/counter.reducer';
import { metaReducers } from './store/localstorage.metareducer';
import { provideToastr } from 'ngx-toastr';
export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes),

  provideHttpClient(withInterceptors([loaderInterceptor])),
  provideStore({
    users: userReducer, counter: counterReducer
  },
    {
      metaReducers
    }),

  provideEffects([
    UserEffects
  ]),
  // provideAnimations(),
  provideToastr(),
  ]
};
