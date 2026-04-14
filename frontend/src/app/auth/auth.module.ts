import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing.module';
import { RegisterComponent } from './components/auth/register/register.component';
import { LoginComponent } from './components/auth/login/login.component';
import { RouterModule } from '@angular/router';
import { AppRoutingModule } from '../app-routing.module';
import { ReactiveFormsModule } from '@angular/forms';



@NgModule({
  // declarations: [
  //   RegisterComponent,
  //   LoginComponent
  // ],
  imports: [
    CommonModule,
    AuthRoutingModule, ReactiveFormsModule
  ]
})
export class AuthModule { }
