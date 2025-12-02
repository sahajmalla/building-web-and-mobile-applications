import { Injectable } from '@angular/core';
import { User } from './user.interface';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  users: User[] = [
    {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    phoneNumber: "123-456-7890",
    eMail: "john.doe@example.com",
    address: {
      street: "Main St",
      houseNumber: "123",
      postCode: "12345",
      city: "Anytown"
    }
  },
  {
    id: 2,
    firstName: "Jane",
    lastName: "Doe",
    phoneNumber: "123-456-7890",
    eMail: "jane.doe@example.com",
    address: {
      street: "Main St",
      houseNumber: "456",
      postCode: "12345",
      city: "Anytown"
    }
  },
  {
    id: 3,
    firstName: "Jim",
    lastName: "Doe",
    phoneNumber: "123-456-7890",
    eMail: "jim.doe@example.com",
    address: {
      street: "Main St",
      houseNumber: "789",
      postCode: "12345",
      city: "Anytown"
    }
  },
  {
    id: 4,
    firstName: "Alice",
    lastName: "Smith",
    phoneNumber: "123-456-7890",
    eMail: "alice.smith@example.com",
    address: {
      street: "Main St",
      houseNumber: "101",
      postCode: "12345",
      city: "Anytown"
    }
  },
  {
    id: 5,
    firstName: "Bob",
    lastName: "Johnson",
    phoneNumber: "123-456-7890",
    eMail: "bob.johnson@example.com",
    address: {
      street: "Main St",
      houseNumber: "321",
      postCode: "67890",
      city: "Riverside"
    }
  }
]

public getUsers(): User[] {
  return this.users;
}
}