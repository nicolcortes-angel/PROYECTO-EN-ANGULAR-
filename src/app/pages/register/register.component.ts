import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})

export class RegisterComponent {
 registerForm = new FormGroup({
  name: new FormControl(''),
  username: new FormControl(''),
  email: new FormControl(''),
  age: new FormControl<number | null>(null),
  password: new FormControl('')
 });

}


