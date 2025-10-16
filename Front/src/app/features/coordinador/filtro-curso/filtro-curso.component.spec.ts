import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiltroCursoComponent } from './filtro-curso.component';

describe('FiltroCursoComponent', () => {
  let component: FiltroCursoComponent;
  let fixture: ComponentFixture<FiltroCursoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltroCursoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiltroCursoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
