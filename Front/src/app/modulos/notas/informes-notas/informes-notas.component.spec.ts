import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformesNotasComponent } from './informes-notas.component';

describe('InformesNotasComponent', () => {
  let component: InformesNotasComponent;
  let fixture: ComponentFixture<InformesNotasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InformesNotasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InformesNotasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
