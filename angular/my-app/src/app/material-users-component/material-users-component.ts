import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { UserService } from '../user-service';
import { User } from '../user.interface';

@Component({
  selector: 'app-material-users-component',
  imports: [CommonModule, RouterLink, MatButtonModule, MatTableModule],
  templateUrl: './material-users-component.html',
  styleUrl: './material-users-component.scss',
})
export class MaterialUsersComponent implements OnInit {
  constructor(private userService: UserService) {}

  users: User[] = [];
  isLoading: boolean = false;
  displayedColumns: string[] = ['name', 'actions'];

  ngOnInit(): void {
    this.isLoading = true;
    this.userService.fetchUsers().subscribe({
      next: (data) => {
        console.log('Received data:', data);
        this.users = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching users:', error);
        this.isLoading = false;
      }
    });
  }

  getUsers(): User[] {
    return this.userService.getUsers();
  }
}
