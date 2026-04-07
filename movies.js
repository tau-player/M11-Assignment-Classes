// Define the Movie class
const movieDiv = document.getElementById("movie-info")

class movie {
  
  #title;
  #cast;
  #descrption;
  #rating;
  // title, cast, description, rating
  constructor(title,descrption,rating, cast){
    this.#title=title;
    this.#cast=cast;
    this.#descrption=descrption;
    this.#rating=rating;
    this.#cast=[];
  }

  // Method to update the rating of the movie
  updateRating(newRating){
    this.#rating=newRating;
  };

  // Method to display the movie's information
  displayInfo(){
    movieDiv.innerHTML += " Title: " + this.#title + "<br>" + "Cast: " + this.#cast + "<br>"  + "Description: " + this.#descrption + "<br>" + "Rating: " + this.#rating;  
  };

}
// Test your implementation
let m1 = new movie("Spaceballs", "In a distant galaxy, planet Spaceball has depleted its air supply, leaving its citizens reliant on a product called Perri-Air. In desperation, Spaceball's leader President Skroob (Mel Brooks) orders the evil Dark Helmet (Rick Moranis) to kidnap Princess Vespa (Daphne Zuniga) of oxygen-rich Druidia and hold her hostage in exchange for air. But help arrives for the Princess in the form of renegade space pilot Lone Starr (Bill Pullman) and his half-man, half-dog partner, Barf (John Candy).", " 7.1/10", ["Mel Brooks", "Rick Moranis", "Daphne zuniga", "Bill Pullman", "John Candy", "and others"])
let m2 = new movie("Idk", "yes", "4.6/10", ["E Gardner", "J Justice", "R Schutte"])
movies=[m1,m2]
// Display the initial information of the movie
movies[1].displayInfo()
// Update the rating of the movie
movies[1].updateRating("7.7/10")
// Display the updated information of the movie

movies[1].displayInfo()