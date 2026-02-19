import { Component } from '@angular/core';

interface Movie {
  id: number;
  title: string;
  image: string;
  year: number;
  rating: string;
  description: string;
}

@Component({
  selector: 'app-hero-section',
  imports: [],
  templateUrl: './hero-section.html',
  styleUrls: ['./hero-section.css'] 
})
export class HeroSection {

  showModal = false

  featuredMovie : Movie = {
    id : 1,
    title : "Vampire Diaries",
    image : "/vampire-diaries.jpg",
    year : 2009,
    rating : "7.7/10",
    description : "Elena Gilbert, a high school student in Mystic Falls, Virginia, who falls for the mysterious Stefan Salvatore, a vampire, triggering a love triangle with his charming and dangerous brother, Damon. The show follows the trio as they navigate supernatural events, forbidden romance, and complex family legacies in a town filled with hidden mystical history."
  }


    openModal(){
      this.showModal = true
    }

    closeModal(){
      this.showModal = false
    }
}
