import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AppStateService } from '../app-state.service';

@Component({
  selector: 'app-login-form-component',
  standalone: false,
  templateUrl: './login-form-component.html',
  styleUrl: './login-form-component.scss',
})
export class LoginFormComponent {
  loginForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private appStateService: AppStateService
  ) {
    // Initialize rememberMe form field from AppStateService signal value
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      rememberMe: [this.appStateService.rememberMe()]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      return;
    }
    
    const email = this.loginForm.get('email')?.value as string;
    const rememberMe = this.loginForm.get('rememberMe')?.value as boolean;
    
    // Update the rememberMe signal in AppStateService (localStorage sync happens via effect)
    this.appStateService.rememberMe.set(rememberMe);
    
    // Update the shared AppStateService
    this.appStateService.login(email);
    
    this.router.navigate(['/dashboard']);
  }
}
