import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardRectorComponent } from './dashboard-rector.component';

describe('DashboardRectorComponent', () => {
  let component: DashboardRectorComponent;
  let fixture: ComponentFixture<DashboardRectorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardRectorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardRectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
