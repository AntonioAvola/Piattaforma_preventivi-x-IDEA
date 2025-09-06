import { Component, OnInit } from '@angular/core';
import { AuthServiceService } from './services/auth-service.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  title = 'frontend';

  isLoggedIn: boolean = false;

  constructor(private authService: AuthServiceService){}

  ngOnInit() : void{
    this.authService.isLogged$.subscribe((logged) => {
      this.isLoggedIn = logged;
    });
  }

}
