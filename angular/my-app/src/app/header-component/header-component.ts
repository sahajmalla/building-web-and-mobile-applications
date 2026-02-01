import { Component } from '@angular/core';
import { AppStateService } from '../app-state.service';

@Component({
  selector: 'app-header-component',
  standalone: false,
  templateUrl: './header-component.html',
  styleUrl: './header-component.scss',
})
export class HeaderComponent {
  constructor(public appStateService: AppStateService) {}

  logout(): void {
    this.appStateService.logout();
  }
}
