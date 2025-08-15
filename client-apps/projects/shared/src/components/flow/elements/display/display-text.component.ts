import { Component, Input } from '@angular/core';
import type { ElementDisplay } from 'lib/types/flow.no-deps';

@Component({
    selector: 'app-flow-display-text',
    templateUrl: './display-text.component.html',
})
export class FlowDisplayTextComponent {
    @Input({ required: true }) element!: ElementDisplay;
}
