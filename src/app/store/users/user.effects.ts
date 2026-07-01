// user.effects.ts
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Injectable, inject } from '@angular/core';
import * as UserActions from './user.actions';
import { UserService } from '../../services/user.service';
import { catchError, map, mergeMap, of } from 'rxjs';

@Injectable()
export class UserEffects {

    private actions$ = inject(Actions);
    private userService = inject(UserService);

    loadUsers$ = createEffect(() =>
        this.actions$.pipe(
            ofType(UserActions.loadUsers),

            mergeMap(() =>
                this.userService.getUsers().pipe(

                    map(users =>
                        UserActions.loadUsersSuccess({ users })
                    ),

                    catchError(error =>
                        of(UserActions.loadUsersFailure({
                            error: error.message
                        }))
                    )
                )
            )
        )
    );
}