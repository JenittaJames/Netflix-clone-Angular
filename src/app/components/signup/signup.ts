import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

interface User {
  id: number,
  userName: string,
  password: string
}

@Component({
  selector: 'app-signup',
  imports: [FormsModule, RouterModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})


export class Signup {

  constructor(private router: Router) { }

  userEmail: string = ''
  userPassword: string = ''
  userArray: User[] = []
  errorMsg: string = ""

  register(email: string, password: string) {
    const storedUser = JSON.parse(localStorage.getItem('userArray') || '[]')
    const user = storedUser.find((un: User) => un.userName == email.trim())
    if(user){
      this.errorMsg = "User already exist"
    }else if(!email.trim() || !password.trim()){
      this.errorMsg = "Field can not be empty"
    }
    if (!user && email.trim() && password.trim()) {
      const newUser: User = {
        id: Date.now(),
        userName: email,
        password: password
      }
      storedUser.push(newUser)
      localStorage.setItem('userArray', JSON.stringify(storedUser))
      this.userEmail = ''
      this.userPassword = ''
      this.router.navigate(['/login'])
    }

  }

}
