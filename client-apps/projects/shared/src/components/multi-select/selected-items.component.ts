import { Component, Input } from '@angular/core';

interface SelectedItem {
    id: string;
    label: string;
}

@Component({
    selector: 'app-selected-items',
    template: ``,
})
export class SelectedItemsComponent {
    @Input() items: SelectedItem[] = [];
    @Input() placeholder = '';

    // TODO Implement
}
