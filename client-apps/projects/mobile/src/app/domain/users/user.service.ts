import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class UserService {
    // Current user is hard-coded until users are actually implemented.
    private currentUserId: number = 1;

    getCurrentUserId(): Promise<number> {
        return Promise.resolve(this.currentUserId);
    }
}
