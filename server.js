const express = require("express");

const app = express();

const PORT = 3000;

/* Movie Data */

const movies = [
  {
    title: "Avengers Endgame",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200",
    genre: "Action / Adventure"
  },
  {
    title: "Batman",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200",
    genre: "Action / Thriller"
  },
  {
    title: "Spider Man",
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1200",
    genre: "Marvel / Action"
  }
];

/* Home Route */

app.get("/", (req, res) => {

  let movieCards = "";

  movies.forEach(movie => {

    movieCards += `
    
      <div class="card">
        <img src="${movie.image}" />
        
        <div class="content">
          <h2>${movie.title}</h2>
          <p>${movie.genre}</p>
          <button>Book Now</button>
        </div>
      </div>
    
    `;
  });

  res.send(`

    <!DOCTYPE html>

    <html>

    <head>

      <title>Movie Booking App</title>

      <style>

        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:Arial;
        }

        body{
          background:#111827;
          color:white;
        }

        header{
          background:#1f2937;
          padding:20px;
          display:flex;
          justify-content:space-between;
          align-items:center;
        }

        header h1{
          color:red;
        }

        nav a{
          color:white;
          margin-left:20px;
          text-decoration:none;
        }

        .hero{
          height:400px;
          background:url('https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=1400') center/cover;
          display:flex;
          flex-direction:column;
          justify-content:center;
          align-items:center;
        }

        .hero h2{
          font-size:60px;
          margin-bottom:20px;
        }

        .hero button{
          padding:15px 30px;
          border:none;
          background:red;
          color:white;
          font-size:18px;
          cursor:pointer;
          border-radius:5px;
        }

        .movies{
          padding:40px;
        }

        .movies h2{
          margin-bottom:30px;
        }

        .grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
          gap:20px;
        }

        .card{
          background:#1f2937;
          border-radius:10px;
          overflow:hidden;
        }

        .card img{
          width:100%;
          height:350px;
          object-fit:cover;
        }

        .content{
          padding:20px;
        }

        .content h2{
          margin-bottom:10px;
        }

        .content p{
          color:#9ca3af;
        }

        .content button{
          width:100%;
          padding:12px;
          margin-top:15px;
          background:red;
          border:none;
          color:white;
          font-size:16px;
          cursor:pointer;
          border-radius:5px;
        }

        footer{
          background:#1f2937;
          text-align:center;
          padding:30px;
          margin-top:40px;
        }

      </style>

    </head>

    <body>

      <header>
        <h1>MovieZone</h1>

        <nav>
          <a href="#">Home</a>
          <a href="#">Movies</a>
          <a href="#">Bookings</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <section class="hero">
        <h2>Book Your Favorite Movies</h2>
        <button>Explore Movies</button>
      </section>

      <section class="movies">

        <h2>Trending Movies</h2>

        <div class="grid">
          ${movieCards}
        </div>

      </section>

      <footer>
        <p>© 2026 MovieZone. All rights reserved.</p>
      </footer>

    </body>

    </html>

  `);

});

/* Start Server */

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
