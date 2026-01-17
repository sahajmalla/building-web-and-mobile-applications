import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';

import { LoginFormComponent } from './login-form-component';

describe('LoginFormComponent', () => {
  let component: LoginFormComponent;
  let fixture: ComponentFixture<LoginFormComponent>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [LoginFormComponent],
      providers: [
        { provide: Router, useValue: routerSpy }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginFormComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  
  it('should have an invalid form initially', () => {
    expect(component.loginForm.valid).toBeFalse();
  });
  
  it('should initialize email and password as empty strings', () => {
    expect(component.loginForm.get('email')?.value).toBe('');
    expect(component.loginForm.get('password')?.value).toBe('');
  });

  it('should be valid when email and password meet all criteria', () => {
    component.loginForm.controls['email'].setValue('test@example.com');
    component.loginForm.controls['password'].setValue('password123');
    
    expect(component.loginForm.valid).toBeTrue();
    expect(component.loginForm.controls['email'].valid).toBeTrue();
    expect(component.loginForm.controls['password'].valid).toBeTrue();
  });

  it('should be invalid when email is invalid', () => {
    component.loginForm.controls['email'].setValue('invalid-email');
    component.loginForm.controls['password'].setValue('password123');
    
    expect(component.loginForm.valid).toBeFalse();
    expect(component.loginForm.controls['email'].valid).toBeFalse();
    expect(component.loginForm.controls['password'].valid).toBeTrue();
  });

  it('should be invalid when password is empty', () => {
    component.loginForm.controls['email'].setValue('test@example.com');
    component.loginForm.controls['password'].setValue('');
    
    expect(component.loginForm.valid).toBeFalse();
    expect(component.loginForm.controls['email'].valid).toBeTrue();
    expect(component.loginForm.controls['password'].valid).toBeFalse();
  });

  it('should be invalid when email is empty', () => {
    component.loginForm.controls['email'].setValue('');
    component.loginForm.controls['password'].setValue('password123');
    
    expect(component.loginForm.valid).toBeFalse();
    expect(component.loginForm.controls['email'].valid).toBeFalse();
    expect(component.loginForm.controls['password'].valid).toBeTrue();
  });

  it('should store rememberMe as true in localStorage when form is submitted with rememberMe checked', () => {
    spyOn(localStorage, 'setItem');
    
    component.loginForm.controls['email'].setValue('test@example.com');
    component.loginForm.controls['password'].setValue('password123');
    component.loginForm.controls['rememberMe'].setValue(true);
    
    component.onSubmit();
    
    expect(localStorage.setItem).toHaveBeenCalledWith('rememberMe', 'true');
  });

  it('should store rememberMe as false in localStorage when form is submitted with rememberMe unchecked', () => {
    spyOn(localStorage, 'setItem');
    
    component.loginForm.controls['email'].setValue('test@example.com');
    component.loginForm.controls['password'].setValue('password123');
    component.loginForm.controls['rememberMe'].setValue(false);
    
    component.onSubmit();
    
    expect(localStorage.setItem).toHaveBeenCalledWith('rememberMe', 'false');
  });

  it('should not store to localStorage when form is invalid', () => {
    spyOn(localStorage, 'setItem');
    
    component.loginForm.controls['email'].setValue('');
    component.loginForm.controls['password'].setValue('password123');
    component.loginForm.controls['rememberMe'].setValue(true);
    
    component.onSubmit();
    
    expect(localStorage.setItem).not.toHaveBeenCalled();
  });
});
