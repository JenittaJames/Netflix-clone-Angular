import { Component } from '@angular/core';
import { RouterModule,Router } from '@angular/router';
import { HeroSection } from '../hero-section/hero-section';
import { Header } from '../header/header';
import { MovieSection } from '../movie-section/movie-section';

@Component({
  selector: 'app-home',
  imports: [RouterModule,HeroSection,Header,MovieSection],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  constructor(private router :Router){}

}
