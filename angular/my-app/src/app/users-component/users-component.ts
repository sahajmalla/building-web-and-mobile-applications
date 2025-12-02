import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { UserService } from '../user-service';
import { User } from '../user.interface';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-users-component',
  imports: [ JsonPipe ],
  templateUrl: './users-component.html',
  styleUrl: './users-component.scss',
})
export class UsersComponent implements OnInit {
  constructor(private userService: UserService) {}

  users: User[] = [];

  ngOnInit(): void {
    this.users = this.userService.getUsers();
  }

  getUsers(): User[] {
    return this.userService.getUsers();
  }
}
