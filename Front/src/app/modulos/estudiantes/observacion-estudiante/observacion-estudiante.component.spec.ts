import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObservacionEstudianteComponent } from './observacion-estudiante.component';

describe('ObservacionEstudianteComponent', () => {
  let component: ObservacionEstudianteComponent;
  let fixture: ComponentFixture<ObservacionEstudianteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObservacionEstudianteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObservacionEstudianteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
