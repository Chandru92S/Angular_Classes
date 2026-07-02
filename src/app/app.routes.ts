import { Routes } from '@angular/router';
import { HomeComponent } from './home';
import { ContactComponent } from './Contact';
import { LoginComponent } from './login';
import { DashboardComponent } from './dashboard';
import { authGuard } from './auth-guard';


export const routes: Routes = [

    { path: '', component: HomeComponent},
    {path: 'contact', component: ContactComponent},
    {path: 'about', loadComponent: ()=> import('./about').then(m => m.AboutComponent)},
    {path:'login', component:LoginComponent},
    {path:'dashboard', component: DashboardComponent, canActivate:[authGuard] }
   
    
];
