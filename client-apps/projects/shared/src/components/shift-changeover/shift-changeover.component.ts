import { Component } from '@angular/core';

@Component({
    selector: 'app-shift-changeover',
    templateUrl: './shift-changeover.component.html',
    styleUrls: ['./shift-changeover.component.css'],
})
export class ShiftChangeoverComponent {
    onNavigateBack() {
        console.log('Back button clicked');
        // Add navigation logic here
    }

    onOpenSettings() {
        console.log('Settings button clicked');
        // Add settings logic here
    }
}
