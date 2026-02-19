import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Signup } from './components/signup/signup';
import { Home } from './components/home/home';

export const routes: Routes = [
    {
        path : '',
        component : Login,
        pathMatch : 'full'
    },
    {
        path : 'login',
        component : Login
    },
    {
        path : 'signup',
        component : Signup
    },
    {
        path : 'home',
        component : Home
    }
];
