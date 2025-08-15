import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TitleFormatService } from './core/services/title-format.service';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
    constructor(private readonly titleFormatService: TitleFormatService) {}

    ngOnInit(): void {
        this.titleFormatService.init();
    }
}
