import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-dashboard-component',
  imports: [CommonModule, MatSlideToggleModule],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.scss',
})
export class DashboardComponent {
  isEnabled = false;

  onToggleChange(checked: boolean) {
    this.isEnabled = checked;
    console.log('Toggle state:', checked);
  }
}
