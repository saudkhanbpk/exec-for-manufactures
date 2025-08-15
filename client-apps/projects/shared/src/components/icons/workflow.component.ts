import { Component } from '@angular/core';

@Component({
    selector: 'app-icon-workflow',
    template: `
        <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            stroke="currentColor"
        >
            <rect x="12" y="6" width="24" height="36" rx="2" stroke-width="3" />
            <path
                d="M24 6V2M18 6V2M30 6V2"
                stroke-width="2"
                stroke-linecap="round"
            />
            <path
                d="M16 16H32M16 22H32M16 28H32M16 34H32"
                stroke-width="2"
                stroke-linecap="round"
            />
            <path
                d="M20 16L22 18L26 14M20 22L22 24L26 20M20 28L22 30L26 26"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
            />
        </svg>
    `,
})
export class WorkflowIconComponent {}
