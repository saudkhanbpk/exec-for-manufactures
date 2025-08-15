import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
    selector: 'app-settings-button',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './settings-button.component.html',
    styleUrl: './settings-button.component.css',
})
export class SettingsButtonComponent {
    onOpenSettings() {
        console.log('Settings button clicked');
    }
}
