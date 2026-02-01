import { Injectable, signal, computed, effect, WritableSignal, Signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AppStateService {
  // WritableSignal to track the current user's email (empty string = not logged in)
  private _currentUser: WritableSignal<string> = signal('');

  // Public read-only signal for the current user
  currentUser: Signal<string> = this._currentUser.asReadonly();

  // Computed signal: isLoggedIn is derived from currentUser to avoid inconsistencies
  // User is logged in if currentUser is not an empty string
  isLoggedIn: Signal<boolean> = computed(() => this._currentUser() !== '');

  // WritableSignal for rememberMe, initialized from localStorage
  rememberMe: WritableSignal<boolean> = signal(localStorage.getItem('rememberMe') === 'true');

  constructor() {
    // Effect to sync rememberMe signal changes to localStorage
    effect(() => {
      console.log('Update - Remember me ' + this.rememberMe());
      localStorage.setItem('rememberMe', '' + this.rememberMe());
    });
  }

  // Login method: sets the currentUser to the provided email
  login(email: string): void {
    this._currentUser.set(email);
  }

  // Logout method: resets currentUser to empty string
  logout(): void {
    this._currentUser.set('');
  }
}
