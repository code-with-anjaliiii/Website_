import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Ios } from './ios';

describe('Ios', () => {
  let component: Ios;
  let fixture: ComponentFixture<Ios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ios],
    }).compileComponents();

    fixture = TestBed.createComponent(Ios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
