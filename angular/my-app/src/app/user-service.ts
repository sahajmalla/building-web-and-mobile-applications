import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from './user.interface';

const getUsersAPI = 'http://localhost:8081/users';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  users: User[] = [];

  constructor(private http: HttpClient) {}

  public fetchUsers(): Observable<User[]> {
    return this.http.get<{ users: User[] }>(getUsersAPI).pipe(
      map(data => {
        if (data?.users) {
          this.users = data.users;
          return data.users;
        }
        return [];
      })
    );
  }

  public getUsers(): User[] {
    return this.users;
  }

  public getUser(userId: number): User | null {
    return this.users.find(user => user.id === userId) ?? null;
  }
}