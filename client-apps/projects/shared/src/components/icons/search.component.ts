import { Component } from '@angular/core';

@Component({
    selector: 'app-icon-search',
    template: `
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            stroke="currentColor"
            fill="none"
        >
            <circle cx="22" cy="22" r="15" stroke-width="2" />
            <path stroke-width="3" stroke-linecap="round" d="m35 35 7 7" />
        </svg>
    `,
})
export class SearchIconComponent {}
