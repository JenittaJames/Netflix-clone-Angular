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
  selector: 'app-movie-section',
  imports: [],
  templateUrl: './movie-section.html',
  styleUrl: './movie-section.css'
})
export class MovieSection {


   showModal: boolean = false;
  featuredMovie: Movie | null = null;


  popularMovies: Movie[] = [
    {
      id: 2,
      title: "Stranger Things",
      image: "/stranger-things.jpeg",
      year: 2023,
      rating: "8.6/10",
      description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl."
    },
    {
      id: 3,
      title: "Money Heist",
      image: "/money-heist.webp",
      year: 2022,
      rating: "8.2/10",
      description: "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history."
    },
    {
      id: 4,
      title: "Dark",
      image: "/dark.jpg",
      year: 2023,
      rating: "8.7/10",
      description: "A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes the relationships among four families."
    },
    {
      id: 5,
      title: "Ozark",
      image: "/Ozark.jpg",
      year: 2023,
      rating: "8.4/10",
      description: "A financial advisor drags his family from Chicago to the Missouri Ozarks, where he must launder money to appease a drug boss."
    },
    {
      id: 6,
      title: "The Crown",
      image: "/the-crown.jpeg",
      year: 2023,
      rating: "8.6/10",
      description: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the twentieth century."
    },
    {
      id: 7,
      title: "The Witcher",
      image: "/The-Witcher.jpeg",
      year: 2023,
      rating: "7.9/10",
      description: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world."
    }
  ]

  trendingMovies: Movie[] = [
    {
      id: 8,
      title: "Wednesday",
      image: "/Wednesday.jpeg",
      year: 2023,
      rating: "8/10",
      description: "Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while making new friends — and foes — at Nevermore Academy."
    },
    {
      id: 9,
      title: "Elite",
      image: "/Elite.webp",
      year: 2023,
      rating: "7.1/10",
      description: "When three working-class students enroll at an exclusive private school in Spain, the clash between them and the wealthy students leads to murder."
    },
    {
      id: 10,
      title: "Bridgerton",
      image: "/Bridgerton.jpeg",
      year: 2023,
      rating: "7.4/10",
      description: "Wealth, lust, and betrayal set in the backdrop of Regency era England, seen through the eyes of the powerful Bridgerton family."
    },
    {
      id: 11,
      title: "Friends",
      image: "/friends.jpeg",
      year: 1994,
      rating: "8.9/10",
      description: "Follow the lives of six reckless adults living in Manhattan, as they indulge in adventures which make their lives both troublesome and happening."
    },
    {
      id: 12,
      title: "The Umbrella Academy",
      image: "/The-Umbrella-Academy.jpeg",
      year: 2023,
      rating: "7.8/10",
      description: "A dysfunctional family of superheroes comes together to solve the mystery of their father's death, the threat of the apocalypse and more."
    },
    {
      id: 13,
      title: "Sex Education",
      image: "/Sex-Education.jpeg",
      year: 2023,
      rating: "8.2/10",
      description: "A teenage boy with a sex therapist mother teams up with a high school classmate to set up an underground sex therapy clinic at school."
    }
  ]

openModal(movie: Movie) {
    this.featuredMovie = movie;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.featuredMovie = null;
  }

}
