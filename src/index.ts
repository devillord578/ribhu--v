import express, { Request, Response } from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req: Request, res: Response) => {
  res.send(`
  <!DOCTYPE html>
  <html lang="en">
  <head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DIPRO PAL</title>

  <style>
  *{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family: Arial, sans-serif;
  }

  body{
    height:100vh;
    display:flex;
    justify-content:center;
    align-items:center;
    text-align:center;
    background: linear-gradient(-45deg,#0f2027,#203a43,#2c5364,#1f1c2c);
    background-size:400% 400%;
    animation: gradientMove 10s ease infinite;
    color:white;
  }

  @keyframes gradientMove{
    0%{background-position:0% 50%;}
    50%{background-position:100% 50%;}
    100%{background-position:0% 50%;}
  }

  .container{
    padding:20px;
  }

  .profile-img{
    width:180px;
    height:180px;
    border-radius:50%;
    object-fit:cover;
    border:4px solid #00f5ff;
    box-shadow:0 0 25px #00f5ff,0 0 50px #ff00ff;
    animation: float 4s ease-in-out infinite;
  }

  @keyframes float{
    0%{transform:translateY(0);}
    50%{transform:translateY(-10px);}
    100%{transform:translateY(0);}
  }

  .name{
    margin-top:20px;
    font-size:38px;
    font-weight:bold;
    background: linear-gradient(90deg,#00f5ff,#ff00ff);
    -webkit-background-clip:text;
    -webkit-text-fill-color:transparent;
  }

  .buttons{
    margin-top:30px;
    display:flex;
    flex-direction:column;
    gap:15px;
  }

  .btn{
    padding:12px 30px;
    border-radius:30px;
    text-decoration:none;
    font-weight:bold;
    color:white;
    background: linear-gradient(90deg,#00f5ff,#ff00ff);
    box-shadow:0 0 15px #00f5ff,0 0 30px #ff00ff;
    transition:0.3s ease;
  }

  .btn:hover{
    transform:scale(1.08);
    box-shadow:0 0 25px #00f5ff,0 0 50px #ff00ff;
  }

  .footer{
    margin-top:40px;
    font-size:12px;
    opacity:0.7;
  }
  </style>
  </head>

  <body>

  <div class="container">

    <img class="profile-img"
    src="https://cdn.discordapp.com/attachments/1473712920071246008/1473976579657830440/IMG_20260219_150553.jpg"
    alt="DIPRO PAL">

    <div class="name">DIPRO PAL</div>

    <div class="buttons">

      <a class="btn"
      href="https://www.instagram.com/dipro_official_2.0?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
      target="_blank">Instagram</a>

      <a class="btn"
      href="https://youtube.com"
      target="_blank">YouTube</a>

      <a class="btn"
      href="https://facebook.com"
      target="_blank">Facebook</a>

    </div>

    <div class="footer">
      Developed by Ribhu
    </div>

  </div>

  </body>
  </html>
  `);
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
