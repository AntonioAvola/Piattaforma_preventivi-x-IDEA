import { Component } from '@angular/core';
import { AuthServiceService } from 'src/app/services/auth-service.service';
import { Router } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';



@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css'],
  animations: [
    trigger('fade', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms', style({ opacity: 1 })),
      ]),
      transition(':leave', [
        animate('300ms', style({ opacity: 0 })),
      ]),
    ]),
  ],
})
export class LoginPageComponent {
  state: boolean = false;
  isLoading: boolean = false;
  EmailIsInvalid: boolean = false;
  isPasswordInvalid: boolean = false;
  isPasswordVisible: boolean = false;
  errorMessage: string = '';
  feedback: string = '';  

  constructor(private authService : AuthServiceService, private router : Router) {}

  next() {
    const email = this.trim((document.getElementById('email') as HTMLInputElement).value);
  this.EmailIsInvalid = false; 
  this.errorMessage = ''; 

  if (email === '') {
    this.EmailIsInvalid = true;
    this.errorMessage = 'Il campo email è vuoto'; 
    document.getElementById('email')?.classList.add('error');
    this.triggerShake('email');
  } else if (this.isEmail(email)) {
    document.getElementById('backbtn')?.classList.add('active');
    document.getElementById('phase-form')?.classList.add('next');
    this.state = true; 
  } else {
    this.EmailIsInvalid = true; 
    this.errorMessage = 'Email non valida'; 
    document.getElementById('email')?.classList.add('error'); 
    this.triggerShake('email');
  }
  }

  submitForm() {
    const password = this.trim((document.getElementById('password') as HTMLInputElement).value);
    const email = this.trim((document.getElementById('email') as HTMLInputElement).value);
    
    this.errorMessage = '';
    this.isPasswordInvalid = false;
    this.feedback = '';

    if(password === ''){
      this.isPasswordInvalid = true;
      this.errorMessage = 'Il campo password è vuoto';
      document.getElementById('password')?.classList.add('error');
      this.triggerShake('password');
      return;
    
    }else if(password.length <= 5){
      this.isPasswordInvalid = true;
      this.errorMessage = 'la password deve essere di almeno 6 caratteri';
      document.getElementById('password')?.classList.add('error');
      this.triggerShake('password');
      return;
    }else{
     
      this.isPasswordInvalid = false;
      this.isLoading = true;
      this.feedback = '';
  
      this.authService.login(email, password).subscribe(
        response => {
          this.isLoading = false;
          this.errorMessage = '';
          const token = response.token;
          this.authService.setToken(token);
          this.router.navigate(['/home']);
        },
        error => {
          this.isLoading = false;
          document.getElementById('password')?.classList.add('error');
        
          if (error.status === 0) {
              this.errorMessage = 'Impossibile contattare il server. Controlla la tua connessione.';
          } else if (error.status === 400 || error.status === 404) {
              this.errorMessage = 'Credenziali errate. Riprova.';
          } else {
              this.errorMessage = 'Si è verificato un errore. Riprova più tardi.';
          }

          this.triggerShake('password');
      }
      );
    }
  }

  removeError(event: FocusEvent) {
    const input = event.target as HTMLInputElement | null;  
    if (input) {
      input.classList.remove('error');
    }
  }

  back(event: Event) {
    if (this.state) {
      document.getElementById('backbtn')?.classList.remove('active');
      document.getElementById('phase-form')?.classList.remove('next');
      this.state = false;
    }
  }

  trim(str: string): string {
    return str.replace(/^\s+|\s+$/g, '');
  }

  isEmail(str: string): boolean {
    const pattern = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return pattern.test(str);
  }

 

  togglePasswordVisibility() {
    this.isPasswordVisible = !this.isPasswordVisible;
  }

  GoToRegistrazione() {
    this.router.navigate(['/registrazione']);
  }

  triggerShake(inputId: string) {
    const inputElement = document.getElementById(inputId);
    if (inputElement) {
      inputElement.classList.add('shake');
      setTimeout(() => {
        inputElement.classList.remove('shake');
      }, 300); 
    }
  }
}
