import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';

import { TopOfferBarComponent } from './top-offer-bar.component';

describe('TopOfferBarComponent', () => {
  let component: TopOfferBarComponent;
  let fixture: ComponentFixture<TopOfferBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopOfferBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopOfferBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update the countdown every second', fakeAsync(() => {
    fixture.componentRef.setInput('offerEndDate', new Date(Date.now() + 60_000));
    fixture.detectChanges();
    const initialSeconds = component.seconds;

    tick(1000);
    fixture.detectChanges();

    expect(component.seconds).not.toBe(initialSeconds);
    expect(fixture.nativeElement.textContent).toContain('Ends in');
  }));

  it('should show when the offer has ended', () => {
    fixture.componentRef.setInput('offerEndDate', new Date(Date.now() - 1000));
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Offer ended');
  });
});
