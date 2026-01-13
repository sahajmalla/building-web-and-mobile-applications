import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { UserService } from '../user-service';
import { User } from '../user.interface';
import { Address } from '../address.interface';

@Component({
  selector: 'app-material-user-edit-component',
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './material-user-edit-component.html',
  styleUrl: './material-user-edit-component.scss',
})
export class MaterialUserEditComponent implements OnInit {
  userId: string | null = null;
  
  user: User = {
    id: 0,
    firstName: '',
    lastName: '',
    phoneNumber: '',
    eMail: '',
    address: null
  };

  constructor(
    private route: ActivatedRoute,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.userId = params.get('id');
      if (this.userId) {
        const userIdNumber = parseInt(this.userId);
        const foundUser = this.userService.getUser(userIdNumber);
        if (foundUser) {
          this.user = { ...foundUser };
        }
      }
    });
  }

  onSubmit(): void {
    console.log('Form submitted:', this.user);
  }
}
