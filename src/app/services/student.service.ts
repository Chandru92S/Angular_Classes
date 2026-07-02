import { Injectable } from '@angular/core';

@Injectable({
  providedIn:'root'
})

export class StudentService{

 getStudent(){

   return {
      name:'Chandru',
      course:'Angular 21',
      company:'CTS'
   };

 }

}