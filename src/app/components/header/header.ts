import { Component } from '@angular/core';
import { RouterModule,Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  currentUser = JSON.parse(localStorage.getItem('currentUser') || '[]')

  constructor(private router: Router){}
  dropDown = false

  toggleDropDown(){
    this.dropDown = !this.dropDown
  }

  closeDropDown(){
    setTimeout(()=>this.dropDown = false,200)
  }

  logout(){
    localStorage.removeItem('currentUser')
    this.router.navigate(['/login'])
  }
}
