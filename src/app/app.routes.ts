import { Routes } from '@angular/router';

import { LoginComponent } from './components/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { authGuard } from './auth.guard';
import { UsersComponent } from './components/users.component';
import { ShopingComponent } from './components/shoping/shoping.component';
import { DasViewCardComponent } from './components/shoping/das-card/das-view-card/das-view-card.component';
import { WishlistComponent } from './components/shoping/das-card/wishlist/wishlist.component';
import { PageNotFoundComponentComponent } from './components/page-not-found-component/page-not-found-component.component';
import { LoaderComponent } from './components/loader/loader.component';

export const routes: Routes = [

    {
        path: '',
        component: HomeComponent
    },

    {
        path: 'login',
        component: LoginComponent,
    },
    {
        path: 'users',
        component: UsersComponent,
        canActivate: [authGuard]
    }, {
        path: 'shoping',
        component: ShopingComponent,
        canActivate: [authGuard]
    },
    {
        path: 'view-card', component: DasViewCardComponent,
        canActivate: [authGuard]
    },
    {
        path: 'wishlist', component: WishlistComponent,
        canActivate: [authGuard]
    },
    {
        path: 'loader',
        component: LoaderComponent
    },
    {
        path: 'pagenotfound',
        component: PageNotFoundComponentComponent
    },
    {
        path: '**',
        component: PageNotFoundComponentComponent
    }

];