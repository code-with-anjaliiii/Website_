import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EnquiriesComponent } from './enquiries';

describe('EnquiriesComponent', () => {

  let component: EnquiriesComponent;
  let fixture: ComponentFixture<EnquiriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnquiriesComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(EnquiriesComponent);
    component = fixture.componentInstance;

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});