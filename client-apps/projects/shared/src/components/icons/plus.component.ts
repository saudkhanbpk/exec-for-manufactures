import { Component } from '@angular/core';

@Component({
    selector: 'app-icon-plus',
    template: `
        <svg
            viewBox="0 0 48 48"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
        >
            <rect x="22" y="10" width="4" height="28" />
            <rect x="10" y="22" width="28" height="4" />
        </svg>
    `,
})
export class PlusIconComponent {}
