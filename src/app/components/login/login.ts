import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule,Router } from '@angular/router';

interface User {
  id: number,
  userName: string,
  password: string
}

@Component({
  selector: 'app-login',
  imports: [FormsModule,RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email : string = ''
  password : string = ''
  errorMsg : string = ''

  constructor(private router : Router){}

  login(email:string,password:string){
    const storedUser = JSON.parse(localStorage.getItem('userArray')||'[]')
    const findUser = storedUser.find((user:User) => user.userName == email.trim())
    const isMatch = storedUser.find((user:User) => user.password == password)
    if(!email.trim() || !password.trim()){
      this.errorMsg = "Field can not be empty"
      return
    }else if(!findUser){
      this.errorMsg = "Invalid username or password"
      return
    }
    if(findUser && isMatch){
      localStorage.setItem('currentUser',JSON.stringify('findUser'))
      this.errorMsg = ''
      this.router.navigate(['/home'])
    }
  }

}
