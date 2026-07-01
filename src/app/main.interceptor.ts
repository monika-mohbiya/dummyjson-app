import {
  HttpInterceptorFn
} from '@angular/common/http';

import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LoaderService } from './services/loader.service';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';


export const loaderInterceptor: HttpInterceptorFn = (req, next) => {

  const loader = inject(LoaderService);

  const token = localStorage.getItem("Access Token:");
  const router = inject(Router);

  // ✅ Loader start
  loader.show();

  if (token) {
    try {
      const decoded: any = jwtDecode(token);
      const expiry = decoded.exp * 1000; // convert to ms

      if (Date.now() > expiry) {
        // Token expired → logout + redirect
        localStorage.removeItem('Access Token:');
        loader.hide();
        router.navigate(['/login']);
        return next(req); // stop API call
      }
    } catch (error) {
      // console.log("Invalid token");
      localStorage.removeItem('Access Token:');
      loader.hide();
      router.navigate(['/login']);
      return next(req);
    }
  }
  // ✅ Set header only if token exists
  const clonedReq = token
    ? req.clone({
      setHeaders: {
        'Authorization': token,
        'Content-Type': 'application/json',
      }
    })
    : req;

  // ✅ Send request and hide loader after response
  return next(clonedReq).pipe(
    finalize(() => loader.hide())
  );

};
