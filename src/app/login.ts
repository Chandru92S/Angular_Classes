import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { AuthService } from "./auth.service";
import { Router } from "@angular/router";


@Component({
    selector: 'app-login',
    imports:[FormsModule],
    standalone: true,
    templateUrl: './login.html'
})
export class LoginComponent{

    username = '';
    password = '';

    constructor(private auth: AuthService, private router: Router){
    }
    login(){
        
    }
    
}