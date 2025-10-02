import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-add-user',
  imports: [],
  templateUrl: './add-user.html',
  styleUrl: './add-user.css'
})
export class AddUser {

  @Input() message: string = "";
  @Input() maxNoUsers: number = 0;

  @Output() userAdded = new EventEmitter<{userName: string, firstName: string, lastName: string}>
  @Output() messageToParent = new EventEmitter<string>;
  @Output() isAdded = new EventEmitter<boolean>();

  userName: string = "awesomehesman";
  firstName: string = "Luhle";
  lastName: string = "Hesman";

  onAddUser(){
    this.userAdded.emit({
      userName: this.userName,
      firstName: this.firstName,
      lastName: this.lastName
    });
  }

  onSendMessage(){
    this.messageToParent.emit("User has been added successfully!!✅");
  }

}
 