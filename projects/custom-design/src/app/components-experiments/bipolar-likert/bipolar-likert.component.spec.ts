import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BipolarLikertComponent } from './bipolar-likert.component';

describe('BipolarLikertComponent', () => {
  let component: BipolarLikertComponent;
  let fixture: ComponentFixture<BipolarLikertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BipolarLikertComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BipolarLikertComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
