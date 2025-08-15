import { Component } from '@angular/core';

@Component({
    selector: 'app-grid-layout',
    template: `
        <div class="container p-4">
            <div
                class="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 auto-rows-auto gap-4"
            >
                <ng-content></ng-content>
            </div>
        </div>
    `,
})
export class GridLayoutComponent {}
