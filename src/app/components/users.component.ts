// users.component.ts
import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import * as UserActions from '../store/users/user.actions';
import * as UserSelectors from '../store/users/user.selectors';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
    selector: 'app-users',
    templateUrl: '../components/users.component.html',
    standalone: true,
    imports: [CommonModule, AsyncPipe],

})
export class UsersComponent {

    private store = inject(Store);

    users$ = this.store.select(UserSelectors.selectUsers);

    loading$ = this.store.select(UserSelectors.selectLoading);

    ngOnInit() {
        this.store.dispatch(UserActions.loadUsers());
    }
}