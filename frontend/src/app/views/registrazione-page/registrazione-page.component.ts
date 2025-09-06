import { Component } from '@angular/core';
import { AuthServiceService } from 'src/app/services/auth-service.service';
import { Router } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';



@Component({
  selector: 'app-registrazione-page',
  templateUrl: './registrazione-page.component.html',
  styleUrls: ['./registrazione-page.component.css'],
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
export class RegistrazionePageComponent {
  state: boolean = false;
  isLoading: boolean = false;
  EmailIsInvalid: boolean = false;
  inputIsEmpty: boolean = false; 
  isPasswordInvalid: boolean = false;
  isPasswordVisible: boolean = false;
  errorMessage: string = '';
  feedback: string = '';
  
  
  constructor(private authService : AuthServiceService, private router: Router) {}

  next() {
  const email = this.trim((document.getElementById('email') as HTMLInputElement).value);
  const name = this.trim((document.getElementById('name') as HTMLInputElement).value);

  this.EmailIsInvalid = false;
  this.inputIsEmpty = false;
  this.errorMessage = '';

  if(email === '' && name === ''){
    this.EmailIsInvalid = true;
    this.inputIsEmpty = true;
    this.errorMessage = 'I campi email e nome sono vuoti';
    document.getElementById('email')?.classList.add('error');
    document.getElementById('name')?.classList.add('error');
    this.triggerShake('email');
    this.triggerShake('name');
  }else{
    if (email === '') {
      this.EmailIsInvalid = true;
      this.errorMessage = 'Il campo email è vuoto';
      document.getElementById('email')?.classList.add('error');
      this.triggerShake('email');
    } else if (!this.isEmail(email)) {
      this.EmailIsInvalid = true;
      this.errorMessage = 'Email non valida';
      document.getElementById('email')?.classList.add('error');
      this.triggerShake('email');
    } else {
      document.getElementById('email')?.classList.remove('error');
    }
  
    if (name === '') {
      this.inputIsEmpty = true;
      this.errorMessage = 'Il campo nome è vuoto';
      document.getElementById('name')?.classList.add('error');
      this.triggerShake('name');
    } else {
      document.getElementById('name')?.classList.remove('error');
    }
  
    if (!this.EmailIsInvalid && !this.inputIsEmpty) {
      document.getElementById('backbtn')?.classList.add('active');
      document.getElementById('phase-form')?.classList.add('next');
      this.state = true;
    }
  }

  }

  registerForm() {
    const password = this.trim((document.getElementById('password') as HTMLInputElement).value);
    const confirmPassword = this.trim((document.getElementById('confirm-password') as HTMLInputElement).value);
    const email = this.trim((document.getElementById('email') as HTMLInputElement).value);
    const username = this.trim((document.getElementById('name') as HTMLInputElement).value);
    
   
    this.errorMessage = '';
    this.isPasswordInvalid = false;
    this.inputIsEmpty = false;
    
    
    if (password === '' && confirmPassword === '') {
      this.inputIsEmpty = true;
      this.errorMessage = 'I campi password e conferma password sono vuoti';
      document.getElementById('password')?.classList.add('error');
      document.getElementById('confirm-password')?.classList.add('error');
      this.triggerShake('password');
      this.triggerShake('confirm-password');
      return;
    }
    
    
    if (password.length <= 5) {
      document.getElementById('password')?.classList.add('error');
      this.inputIsEmpty = false;
      this.isPasswordInvalid = true;
      this.errorMessage = 'La password deve contenere almeno 6 caratteri';
      this.triggerShake('password');
      return;
    }
    
    
    if (password !== confirmPassword) {
      document.getElementById('confirm-password')?.classList.add('error');
      this.inputIsEmpty = false;
      this.isPasswordInvalid = true;
      this.errorMessage = 'Le password non corrispondono';
      this.triggerShake('confirm-password');
      return;
    }
    
    
    this.isLoading = true;
    this.feedback = '';
    
    this.authService.register(username, email, password).subscribe(
      (response) => {
        this.isLoading = false;
        this.feedback = 'Registrazione avvenuta con successo';
        console.log(response);
        const token = response.token;
        this.authService.setToken(token);
        localStorage.setItem('username', response.username);
        this.router.navigate(['/home']);
      },
      (error) => {
        this.isLoading = false;
          document.getElementById('password')?.classList.add('error');
          document.getElementById('confirm-password')?.classList.add('error');
        
          if (error.status === 0) {
              this.errorMessage = 'Impossibile contattare il server. Controlla la tua connessione.';
          }else {
              this.errorMessage = 'Si è verificato un errore. Riprova più tardi.';
          }
          this.triggerShake('confirm-password')
          this.triggerShake('password'); 
      }
    );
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
