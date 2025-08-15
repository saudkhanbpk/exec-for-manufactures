import { Component } from '@angular/core';

@Component({
    selector: 'app-icon-bell',
    template: `
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            stroke="currentColor"
            fill="none"
        >
            <path
                stroke-width="2"
                d="M24 6c-5 0-9 4-9 9v4.5a12 12 0 0 1-2 7l-2 3.5h26l-2-3.5a12 12 0 0 1-2-7V15c0-5-4-9-9-9Z"
            />
            <path
                stroke-width="3"
                stroke-linecap="round"
                d="M18 38h12m-6 4v-4"
            />
            <circle cx="24" cy="10" r="1" fill="currentColor" />
            <!-- Optional: Notification dot -->
        </svg>
    `,
})
export class BellIconComponent {}
