import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from '../user-service';
import { User } from '../user.interface';

@Component({
  selector: 'app-user-edit-component',
  imports: [FormsModule],
  templateUrl: './user-edit-component.html',
  styleUrl: './user-edit-component.scss',
})
export class UserEditComponent implements OnInit {
  userId: string | null = null;
  user: User | null = null;
  
  firstName: string = '';
  lastName: string = '';
  phoneNumber: string = '';
  eMail: string = '';

  constructor(
    private route: ActivatedRoute,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.userId = params.get('id');
      if (this.userId) {
        const userIdNumber = parseInt(this.userId);
        this.user = this.userService.getUser(userIdNumber);
        if (this.user) {
          this.firstName = this.user.firstName;
          this.lastName = this.user.lastName;
          this.phoneNumber = this.user.phoneNumber;
          this.eMail = this.user.eMail;
        }
      }
    });
  }

  onSubmit(): void {
  }
}
