import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardPsicoComponent } from './dashboard-psico.component';

describe('DashboardPsicoComponent', () => {
  let component: DashboardPsicoComponent;
  let fixture: ComponentFixture<DashboardPsicoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardPsicoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardPsicoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
