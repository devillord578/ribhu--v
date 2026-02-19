import express, { Request, Response } from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req: Request, res: Response) => {
  res.send(`
  <!DOCTYPE html>
  <html>
  <head>
    <title>AstraX - All In One Discord Bot</title>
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
        background:#000;
        color:white;
        text-align:center;
        overflow-x:hidden;
      }

      body::before{
        content:'';
        position:fixed;
        width:700px;
        height:700px;
        background:radial-gradient(circle,#00f5ff33,#ff008033);
        filter:blur(120px);
        top:20%;
        left:50%;
        transform:translateX(-50%);
        z-index:-1;
      }

      section{
        padding:80px 20px;
      }

      .logo{
        width:220px;
        margin-bottom:25px;
        animation: float 4s ease-in-out infinite;
        filter: drop-shadow(0 0 30px #ff0080);
      }

      @keyframes float {
        0% { transform: translateY(0px); }
        50% { transform: translateY(-15px); }
        100% { transform: translateY(0px); }
      }

      h1{
        font-size:60px;
        background: linear-gradient(90deg,#00f5ff,#8a2be2,#ff0080);
        -webkit-background-clip:text;
        -webkit-text-fill-color:transparent;
      }

      .tagline{
        opacity:0.85;
        margin:20px 0 40px;
        font-size:20px;
      }

      .btn{
        display:inline-block;
        padding:18px 45px;
        background: linear-gradient(90deg,#00f5ff,#ff0080);
        color:white;
        text-decoration:none;
        border-radius:40px;
        font-weight:bold;
        transition:0.3s;
        box-shadow:0 0 20px #00f5ff,0 0 30px #ff0080;
      }

      .btn:hover{
        transform:scale(1.08);
        box-shadow:0 0 35px #00f5ff,0 0 60px #ff0080;
      }

      .features{
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
        gap:30px;
        max-width:1000px;
        margin:auto;
      }

      .card{
        background:#111;
        padding:30px;
        border-radius:20px;
        transition:0.3s;
        border:1px solid #222;
      }

      .card:hover{
        transform:translateY(-10px);
        border-color:#ff0080;
      }

      footer{
        padding:40px 20px;
        background:#0a0a0a;
        opacity:0.7;
        font-size:14px;
      }
    </style>
  </head>
  <body>

    <section>
      <img class="logo" src="https://cdn.discordapp.com/attachments/1473712921103302688/1473947061971058699/IMG_20260209_144032.png?ex=69980fac&is=6996be2c&hm=7b4287ebad66d5112bb202ce0ae671ea76fe4a8cc5ce87f82be3ef7219363de4&" />
      <h1>ASTRAX</h1>
      <p class="tagline">All In One Discord Bot – Moderation • Music • Tickets • Giveaways • Utility</p>
      <a class="btn" href="https://discord.com/oauth2/authorize?client_id=1470688076358484080&permissions=8&integration_type=0&scope=bot+applications.commands" target="_blank">
        🚀 Invite AstraX
      </a>
    </section>

    <section>
      <h2 style="margin-bottom:50px;font-size:35px;">✨ Features</h2>
      <div class="features">
        <div class="card">
          <h3>🛡 Advanced Moderation</h3>
          <p>Auto moderation, logs, anti-spam, anti-link, and powerful admin tools.</p>
        </div>
        <div class="card">
          <h3>🎵 Music System</h3>
          <p>High quality music with smooth playback and fast response time.</p>
        </div>
        <div class="card">
          <h3>🎫 Ticket System</h3>
          <p>Professional support ticket panel with category & role management.</p>
        </div>
        <div class="card">
          <h3>🎉 Giveaways</h3>
          <p>Easy giveaway commands with reroll and multi-winner support.</p>
        </div>
        <div class="card">
          <h3>📊 Leveling System</h3>
          <p>XP system, rank cards, and leaderboard for community engagement.</p>
        </div>
        <div class="card">
          <h3>⚡ 24/7 Online</h3>
          <p>Fast & reliable uptime with optimized performance.</p>
        </div>
      </div>
    </section>

    <footer>
      © 2026 AstraX Bot | Made with ❤️ for Discord Communities
    </footer>

  </body>
  </html>
  `);
});

app.listen(PORT, () => {
  console.log("AstraX website running on port " + PORT);
});
