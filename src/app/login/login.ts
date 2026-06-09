import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {




//child to parent data sharing
  @Output() messageEvent = new EventEmitter<string>();


  sendData(){
    this.messageEvent.emit('Hello from Parent Component');
  }

}
