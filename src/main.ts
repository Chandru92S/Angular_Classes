import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { App } from './app/app';
import { authInterceptor } from './app/auth-interceptor';
import { provideStore } from '@ngrx/store';
import { AUTH_TOKEN } from './app/auth.token';
import { appConfig } from './app/app.config';

console.log("min.ts Started");

bootstrapApplication(App, appConfig).then(()=>{
    console.log("2.App Boostrap")
});

console.log("main.ts finished");
