import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterComponent } from './register';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule } from '@angular/forms';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let authService: AuthService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent, HttpClientTestingModule, RouterTestingModule, FormsModule],
      providers: [AuthService]
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call authService.register on valid form submission', () => {
    spyOn(authService, 'register').and.returnValue({ subscribe: () => {} } as any);
    component.registerData = {
      email: 'test@example.com',
      password: 'Password123!',
      fullname: 'John Doe',
      role: 'chef',
      phone: '+1234567890'
    };
    component.onRegister();
    expect(authService.register).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'Password123!',
      fullname: 'John Doe',
      role: 'chef',
      phone: '+1234567890'
    });
  });
});