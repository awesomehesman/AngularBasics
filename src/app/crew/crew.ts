import { Component } from '@angular/core';
import { AddUser } from "../admin/add-user/add-user";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-crew',
  imports: [CommonModule, FormsModule, AddUser],
  templateUrl: './crew.html',
  styleUrl: './crew.css',
})
export class Crew {
  parentToChild: string = 'We add a number of users';
  maxNumOfUsers: number = 20;
  userName: string = '';
  firstName: string = '';
  lastName: string = '';
  message: string = '';
  isAdded: boolean = false;

  onAddedUser(user: { userName: string; firstName: string; lastName: string }) {
    this.userName = user.userName;
    this.firstName = user.firstName;
    this.lastName = user.lastName;
  }

  onVerifyUser(message: any){
    this.message = this.userName ? message : 'User not added yet❌'
  }
}
