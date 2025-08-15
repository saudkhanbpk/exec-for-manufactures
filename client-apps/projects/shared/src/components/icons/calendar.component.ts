import { Component } from '@angular/core';

@Component({
    selector: 'app-icon-calendar',
    template: `
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            stroke="currentColor"
            fill="none"
        >
            <rect x="8" y="10" width="32" height="30" rx="2" stroke-width="2" />
            <path
                stroke-width="3"
                stroke-linecap="round"
                d="M8 18h32M16 6v6M32 6v6"
            />
            <path
                stroke-width="2"
                d="M18 26h2m4 0h2m4 0h2m-12 6h2m4 0h2m4 0h2m-12 6h2m4 0h2"
            />
        </svg>
    `,
})
export class CalendarIconComponent {}
