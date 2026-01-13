import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { UserService } from '../user-service';
import { User } from '../user.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-users-component',
  imports: [RouterLink],
  templateUrl: './users-component.html',
  styleUrl: './users-component.scss',
})
export class UsersComponent implements OnInit {
  constructor(private userService: UserService) {}

  users: User[] = [];
  isLoading: boolean = false;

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
