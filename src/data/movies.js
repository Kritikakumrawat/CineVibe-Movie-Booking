
// This file contains all the movie details that we will display
// on the home page and movie details page.

const movies = [
  {
    id: 1,
    title: "Inception",
    genre: "Sci-Fi / Thriller",
    duration: "2h 28m",
    rating: "8.8",
    price: 250,
    image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    description: "A skilled thief enters people's dreams to steal secrets. He gets one final task that could change his life."
  },
  {
    id: 2,
    title: "Interstellar",
    genre: "Sci-Fi / Adventure",
    duration: "2h 49m",
    rating: "8.7",
    price: 300,
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    description: "A team of explorers travels through a wormhole in space to find a new home for humanity."
  },
  {
    id: 3,
    title: "Avatar",
    genre: "Sci-Fi / Fantasy",
    duration: "2h 42m",
    rating: "7.9",
    price: 280,
    image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    description: "A human soldier enters the beautiful world of Pandora and becomes part of an extraordinary adventure."
  },
  {
    id: 4,
    title: "The Dark Knight",
    genre: "Action / Crime",
    duration: "2h 32m",
    rating: "9.0",
    price: 300,
    image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description: "Batman faces the Joker, a criminal mastermind who brings chaos to Gotham City."
  },
  {
    id: 5,
    title: "Joker",
    genre: "Drama / Thriller",
    duration: "2h 2m",
    rating: "8.4",
    price: 220,
    image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    description: "A struggling comedian faces rejection and gradually transforms into the infamous Joker."
  },
  {
    id: 6,
    title: "Avengers: Endgame",
    genre: "Action / Adventure",
    duration: "3h 1m",
    rating: "8.4",
    price: 350,
    image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    description: "The Avengers unite for one final battle to bring back those lost after Thanos changed the universe."
  },
  {
    id: 7,
    title: "Spider-Man: No Way Home",
    genre: "Action / Fantasy",
    duration: "2h 28m",
    rating: "8.2",
    price: 280,
    image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    description: "Peter Parker asks for help with his secret identity, but a spell brings unexpected visitors."
  },
  {
    id: 8,
    title: "Titanic",
    genre: "Romance / Drama",
    duration: "3h 14m",
    rating: "7.9",
    price: 200,
    image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    description: "Two people from different backgrounds fall in love aboard the famous Titanic ship."
  },
  {
    id: 9,
    title: "The Batman",
    genre: "Action / Crime",
    duration: "2h 56m",
    rating: "7.8",
    price: 260,
    image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    description: "Batman investigates a series of mysterious crimes that reveal corruption across Gotham City."
  },
  {
    id: 10,
    title: "Doctor Strange",
    genre: "Fantasy / Action",
    duration: "1h 55m",
    rating: "7.5",
    price: 250,
    image: "https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg",
    description: "A brilliant surgeon discovers the hidden world of magic and alternate dimensions."
  },
  {
    id: 11,
    title: "Black Panther",
    genre: "Action / Adventure",
    duration: "2h 14m",
    rating: "7.3",
    price: 250,
    image: "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg",
    description: "T'Challa returns to Wakanda to become king and protect his nation from a powerful enemy."
  },
  {
    id: 12,
    title: "Frozen",
    genre: "Animation / Family",
    duration: "1h 42m",
    rating: "7.4",
    price: 180,
    image: "https://image.tmdb.org/t/p/w500/mINJaa34MtknCYl5AjtNJzWj8cD.jpg",
    description: "Two sisters discover the meaning of love and courage in a magical kingdom covered in ice."
  },
  {
    id: 13,
    title: "The Lion King",
    genre: "Animation / Adventure",
    duration: "1h 58m",
    rating: "8.5",
    price: 200,
    image: "https://image.tmdb.org/t/p/w500/2bXbqYdUdNVa8VIWXVfclP2ICtT.jpg",
    description: "Simba goes on a journey to accept his destiny and become the king of the Pride Lands."
  },
  {
    id: 14,
    title: "Dune",
    genre: "Sci-Fi / Adventure",
    duration: "2h 35m",
    rating: "8.0",
    price: 300,
    image: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    description: "Paul Atreides travels to a dangerous desert planet where his destiny begins to unfold."
  },
  {
    id: 15,
    title: "Oppenheimer",
    genre: "Drama / History",
    duration: "3h",
    rating: "8.3",
    price: 320,
    image: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
    description: "The story of scientist J. Robert Oppenheimer and his role in developing the atomic bomb."
  },
  {
    id: 16,
    title: "The Super Mario Bros. Movie",
    genre: "Animation / Comedy",
    duration: "1h 32m",
    rating: "7.0",
    price: 220,
    image: "https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg",
    description: "Mario and Luigi enter a magical world and begin an adventure to save the Mushroom Kingdom."
  }
];

export default movies;
