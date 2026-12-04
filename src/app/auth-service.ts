import { Injectable } from '@angular/core';
export interface User {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
}
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() {
    let users = JSON.parse(localStorage.getItem('users') || '[]');

    const adminExists = users.find(
      (u: User) => u.role === 'admin'
    );

    if (!adminExists) {
      const admin: User = {
        name: 'Admin',
        email: 'admin@spacesofttech.com',
        password: 'Admin@123',
        role: 'admin'
      };
      users.push(admin);
      localStorage.setItem('users', JSON.stringify(users));
    }
  }

  //Sign up 
  signup(user: any) {
    //string to js array

    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const existUser = users.find((u: any) => u.email === user.email
    );

    if (existUser) {
      alert('Email already registered!');
      return false;
    }
    user.role = 'user';
    users.push(user);
    //js array ko string
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }

  //login 
  login(email: string, password: string) {
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) =>
      u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      return user;
    }
    return false;
  }

  //logout user
  // logout() {
  //   localStorage.removeItem('loggedInUser');
  // }



  updateProfile(updatedData: any) {

    let user = JSON.parse(localStorage.getItem('loggedInUser') || 'null');
    let users = JSON.parse(localStorage.getItem('users') || '[]');

    if (!user) {
      return false;
    }

    let index = users.findIndex((u: any) => u.email === user.email);

    if (index === -1) {
      return false;
    }

    users[index] = {
      ...users[index],
      ...updatedData
    };

    localStorage.setItem('users', JSON.stringify(users));

    localStorage.setItem(
      'loggedInUser',
      JSON.stringify(users[index])
    );

    return true;
  }

  //forget password
  forgotPassword(email: string, newPassword: string) {
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const index = users.findIndex((u: any) => u.email === email);

    if (index === -1) {
      return false;
    }
    users[index].password = newPassword;
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }
}
