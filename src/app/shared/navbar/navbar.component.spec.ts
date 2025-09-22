import { TestBed } from '@angular/core/testing';
import { NavbarComponent } from './navbar.component';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

describe('NavbarComponent', () => {
  beforeEach(async () => {
    const authServiceMock = jasmine.createSpyObj('AuthService', ['getToken', 'login']);
    authServiceMock.getToken.and.returnValue('fake-jwt-token'); // or return null / ''
    TestBed.configureTestingModule({
      imports: [NavbarComponent],
      providers: [
        provideHttpClient(),
      ]
    });
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(NavbarComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
