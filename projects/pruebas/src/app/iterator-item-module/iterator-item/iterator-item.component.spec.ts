import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IteratorItemComponent } from './iterator-item.component';

describe('IteratorItemComponent', () => {
  let component: IteratorItemComponent;
  let fixture: ComponentFixture<IteratorItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IteratorItemComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IteratorItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
