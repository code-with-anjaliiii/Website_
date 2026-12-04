import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyEnquiries } from './my-enquiries';

describe('MyEnquiries', () => {
  let component: MyEnquiries;
  let fixture: ComponentFixture<MyEnquiries>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyEnquiries],
    }).compileComponents();

    fixture = TestBed.createComponent(MyEnquiries);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
