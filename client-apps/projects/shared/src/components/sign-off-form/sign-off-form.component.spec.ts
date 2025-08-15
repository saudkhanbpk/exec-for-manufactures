import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignOffFormComponent } from './sign-off-form.component';

describe('SignOffFormComponent', () => {
    let component: SignOffFormComponent;
    let fixture: ComponentFixture<SignOffFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [SignOffFormComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(SignOffFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
