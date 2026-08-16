import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppLearning } from './app-learning';

describe('AppLearning', () => {
  let component: AppLearning;
  let fixture: ComponentFixture<AppLearning>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppLearning]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppLearning);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
