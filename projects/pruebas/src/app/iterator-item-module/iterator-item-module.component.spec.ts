import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IteratorItemModuleComponent } from './iterator-item-module.component';

describe('IteratorItemModuleComponent', () => {
  let component: IteratorItemModuleComponent;
  let fixture: ComponentFixture<IteratorItemModuleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IteratorItemModuleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IteratorItemModuleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
