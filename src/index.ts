import express, { Request, Response } from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req: Request, res: Response) => {
  res.send(`
  <!DOCTYPE html>
  <html>
  <head>
    <title>Dipro Pal</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;500;700&display=swap" rel="stylesheet">
    <style>
      *{
        margin:0;
        padding:0;
        box-sizing:border-box;
        font-family:'Poppins',sans-serif;
      }

      body{
        background:linear-gradient(to bottom right, #111827, #4c1d95, #000000);
        color:white;
        text-align:center;
        min-height:100vh;
        display:flex;
        flex-direction:column;
        align-items:center;
        justify-content:center;
        overflow-x:hidden;
        position:relative;
      }

      body::before{
        content:'';
        position:fixed;
        width:700px;
        height:700px;
        background:radial-gradient(circle,#a855f7,#ec4899);
        filter:blur(120px);
        opacity:0.15;
        top:20%;
        left:50%;
        transform:translateX(-50%);
        z-index:-1;
      }

      .container{
        padding:20px;
        max-width:450px;
        width:100%;
      }

      .profile-container{
        position:relative;
        display:inline-block;
        margin-bottom:20px;
      }

      .profile-glow{
        position:absolute;
        top:-8px;
        left:-8px;
        right:-8px;
        bottom:-8px;
        background:linear-gradient(to right, #f472b6, #9333ea);
        border-radius:50%;
        filter:blur(15px);
        opacity:0.6;
        z-index:-1;
      }

      .profile-img{
        width:140px;
        height:140px;
        border-radius:50%;
        object-fit:cover;
        border:4px solid #111827;
        box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);
      }

      h1{
        font-size:38px;
        font-weight:800;
        margin-bottom:5px;
        background:linear-gradient(90deg,#ec4899,#a855f7);
        -webkit-background-clip:text;
        -webkit-text-fill-color:transparent;
      }

      .tagline{
        color:#d1d5db;
        margin-bottom:30px;
        font-weight:300;
      }

      .links{
        display:flex;
        flex-direction:column;
        gap:15px;
        width:100%;
      }

      .btn{
        display:flex;
        align-items:center;
        justify-content:center;
        padding:16px 24px;
        background:rgba(17,24,39,0.8);
        color:white;
        text-decoration:none;
        border-radius:50px;
        font-weight:bold;
        font-size:16px;
        transition:0.3s;
        border:1px solid;
        backdrop-filter:blur(4px);
      }

      .btn-insta{
        border-color:#ec4899;
      }
      .btn-insta:hover{
        background:rgba(236,72,153,0.2);
        box-shadow:0 0 25px rgba(236,72,153,0.5);
        transform:translateY(-3px);
      }

      .btn-youtube{
        border-color:#dc2626;
      }
      .btn-youtube:hover{
        background:rgba(220,38,38,0.2);
        box-shadow:0 0 25px rgba(220,38,38,0.5);
        transform:translateY(-3px);
      }

      .btn-facebook{
        border-color:#2563eb;
      }
      .btn-facebook:hover{
        background:rgba(37,99,235,0.2);
        box-shadow:0 0 25px rgba(37,99,235,0.5);
        transform:translateY(-3px);
      }

      .icon{
        margin-right:10px;
        font-size:18px;
      }

      footer{
        position:absolute;
        bottom:30px;
        font-size:12px;
        color:#6b7280;
        text-transform:uppercase;
        letter-spacing:2px;
      }
    </style>
  </head>
  <body>

    <div class="container">
      <div class="profile-container">
        <div class="profile-glow"></div>
        <img class="profile-img" src="https://cdn.discordapp.com/attachments/1473712920071246008/1473976579657830440/IMG_20260219_150553.jpg?ex=69982b29&is=6996d9a9&hm=8119550b1fb88c1ea7ef86a8fad54189d7c23bd6ada243b33f45a1ba27090ee9" alt="Dipro Pal" />
      </div>

      <h1>DIPRO PAL</h1>
      <p class="tagline">Welcome to my World</p>

      <div class="links">
        <a class="btn btn-insta" href="https://www.instagram.com/dipro_official_2.0?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank">
          <span class="icon">📸</span> Instagram
        </a>
        
        <a class="btn btn-youtube" href="https://www.youtube.com" target="_blank">
          <span class="icon">▶️</span> YouTube
        </a>
        
        <a class="btn btn-facebook" href="https://www.facebook.com" target="_blank">
          <span class="icon">📘</span> Facebook
        </a>
      </div>
    </div>

    <footer>Developed by Ribhu</footer>

  </body>
  </html>
  `);
});

app.listen(PORT, () => {
  console.log("Dipro Pal website running on port " + PORT);
});