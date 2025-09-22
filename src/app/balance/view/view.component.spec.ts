import { TestBed } from '@angular/core/testing';
import { ViewComponent } from './view.component';
import { BalanceService } from '../balance.service';
import { provideHttpClient } from '@angular/common/http';

describe('ViewComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ViewComponent],
      providers: [
        provideHttpClient(),
        BalanceService,
      ],
    });
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ViewComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
