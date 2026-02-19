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
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;500;700;900&display=swap" rel="stylesheet">
    <style>
      *{
        margin:0;
        padding:0;
        box-sizing:border-box;
        font-family:'Poppins',sans-serif;
      }

      body{
        background:linear-gradient(to bottom right, #0f0f23, #1a1a3e, #0d0d1a);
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

      /* Background Image with Overlay */
      .bg-image{
        position:fixed;
        top:0;
        left:0;
        width:100%;
        height:100%;
        background:url('https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1920') center/cover no-repeat;
        opacity:0.12;
        z-index:0;
      }

      .bg-overlay{
        position:fixed;
        top:0;
        left:0;
        width:100%;
        height:100%;
        background:linear-gradient(to bottom right, rgba(15,15,35,0.92), rgba(26,26,62,0.85), rgba(13,13,26,0.95));
        z-index:1;
      }

      /* Animated Background Orbs */
      .orb{
        position:fixed;
        border-radius:50%;
        filter:blur(80px);
        z-index:2;
        animation: floatOrb 10s ease-in-out infinite;
      }

      .orb1{
        width:450px;
        height:450px;
        background:linear-gradient(45deg, #ff0080, #7928ca);
        top:-150px;
        left:-150px;
        animation-delay:0s;
      }

      .orb2{
        width:400px;
        height:400px;
        background:linear-gradient(45deg, #00f5ff, #7928ca);
        bottom:-120px;
        right:-120px;
        animation-delay:-5s;
      }

      .orb3{
        width:300px;
        height:300px;
        background:linear-gradient(45deg, #ff0080, #00f5ff);
        top:40%;
        left:60%;
        transform:translate(-50%,-50%);
        animation-delay:-2s;
        opacity:0.5;
      }

      .orb4{
        width:200px;
        height:200px;
        background:linear-gradient(45deg, #7928ca, #ff0080);
        top:10%;
        right:20%;
        animation-delay:-7s;
        opacity:0.3;
      }

      @keyframes floatOrb {
        0%, 100% { transform: translate(0, 0) scale(1); }
        25% { transform: translate(40px, -40px) scale(1.1); }
        50% { transform: translate(-30px, 30px) scale(0.95); }
        75% { transform: translate(20px, 20px) scale(1.05); }
      }

      .container{
        position:relative;
        z-index:10;
        padding:20px;
        max-width:480px;
        width:100%;
      }

      /* Profile Image with Multiple Glow Animations */
      .profile-container{
        position:relative;
        display:inline-block;
        margin-bottom:30px;
        animation: profileFloat 4s ease-in-out infinite;
      }

      @keyframes profileFloat {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        25% { transform: translateY(-12px) rotate(1deg); }
        50% { transform: translateY(0px) rotate(0deg); }
        75% { transform: translateY(-6px) rotate(-1deg); }
      }

      .profile-glow{
        position:absolute;
        top:-8px;
        left:-8px;
        right:-8px;
        bottom:-8px;
        background:linear-gradient(45deg, #ff0080, #00f5ff, #7928ca, #ff0080, #00f5ff);
        background-size:400% 400%;
        border-radius:50%;
        filter:blur(25px);
        z-index:-1;
        animation: glowRotate 5s linear infinite, glowPulse 2s ease-in-out infinite;
      }

      @keyframes glowRotate {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }

      @keyframes glowPulse {
        0%, 100% { opacity: 0.6; transform: scale(1); }
        50% { opacity: 0.9; transform: scale(1.05); }
      }

      .profile-img{
        width:160px;
        height:160px;
        border-radius:50%;
        object-fit:cover;
        border:4px solid rgba(255,255,255,0.15);
        box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);
        animation: profileBorder 3s ease-in-out infinite;
      }

      @keyframes profileBorder {
        0%, 100% { border-color: rgba(255,255,255,0.15); box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); }
        50% { border-color: rgba(255,0,128,0.4); box-shadow: 0 0 30px rgba(255,0,128,0.3), 0 25px 50px -12px rgba(0,0,0,0.5); }
      }

      /* Name with Typing & Shimmer Effect */
      h1{
        font-size:48px;
        font-weight:900;
        margin-bottom:10px;
        letter-spacing:3px;
        background:linear-gradient(90deg, #1a1a2e, #4a4a6a, #2d2d44, #1a1a2e);
        background-size:300% 300%;
        -webkit-background-clip:text;
        -webkit-text-fill-color:transparent;
        animation: shimmerText 4s ease-in-out infinite, fadeInUp 1s ease-out 0.3s both;
      }

      @keyframes shimmerText {
        0%, 100% { background-position: 0% center; }
        50% { background-position: 200% center; }
      }

      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .tagline{
        color:#9ca3af;
        margin-bottom:40px;
        font-weight:300;
        letter-spacing:4px;
        text-transform:uppercase;
        font-size:13px;
        animation: fadeInUp 1s ease-out 0.6s both;
      }

      /* Links Container */
      .links{
        display:flex;
        flex-direction:column;
        gap:20px;
        width:100%;
      }

      /* Buttons with Staggered Animations */
      .btn{
        position:relative;
        display:flex;
        align-items:center;
        justify-content:center;
        padding:20px 35px;
        background:rgba(255,255,255,0.03);
        color:white;
        text-decoration:none;
        border-radius:20px;
        font-weight:700;
        font-size:18px;
        transition:all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        border:1px solid rgba(255,255,255,0.08);
        overflow:hidden;
        z-index:1;
        opacity:0;
        transform:translateY(30px);
        animation: slideIn 0.6s ease-out forwards;
      }

      .btn:nth-child(1){ animation-delay: 0.8s; }
      .btn:nth-child(2){ animation-delay: 1s; }
      .btn:nth-child(3){ animation-delay: 1.2s; }

      @keyframes slideIn {
        to { opacity: 1; transform: translateY(0); }
      }

      /* Shine Effect */
      .btn::before{
        content:'';
        position:absolute;
        top:0;
        left:-100%;
        width:100%;
        height:100%;
        background:linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
        transition:0.6s;
        z-index:-1;
      }

      .btn:hover::before{
        left:100%;
      }

      /* Gradient Border */
      .btn::after{
        content:'';
        position:absolute;
        inset:0;
        border-radius:20px;
        padding:2px;
        background:linear-gradient(135deg, var(--gradient-start), var(--gradient-end));
        -webkit-mask:linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite:xor;
        mask-composite:exclude;
        opacity:0;
        transition:0.4s;
      }

      .btn:hover::after{
        opacity:1;
      }

      /* Button Hover Effects */
      .btn:hover{
        transform:translateY(-8px) scale(1.03);
        box-shadow:0 25px 50px -20px var(--glow-color);
      }

      /* Instagram */
      .btn-insta{
        --gradient-start: #f09433;
        --gradient-end: #e6683c;
        --glow-color: rgba(255, 0, 128, 0.6);
      }
      .btn-insta:hover{
        background:linear-gradient(135deg, rgba(255,0,128,0.25), rgba(131,58,253,0.25));
      }
      .btn-insta .btn-text{
        background:linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888);
        -webkit-background-clip:text;
        -webkit-text-fill-color:transparent;
      }

      /* YouTube */
      .btn-youtube{
        --gradient-start: #ff0000;
        --gradient-end: #cc0000;
        --glow-color: rgba(255, 0, 0, 0.6);
      }
      .btn-youtube:hover{
        background:linear-gradient(135deg, rgba(255,0,0,0.25), rgba(200,0,0,0.2));
      }
      .btn-youtube .btn-text{
        background:linear-gradient(135deg, #ff0000, #ff4444);
        -webkit-background-clip:text;
        -webkit-text-fill-color:transparent;
      }

      /* Facebook */
      .btn-facebook{
        --gradient-start: #1877f2;
        --gradient-end: #0d5ecb;
        --glow-color: rgba(24, 119, 242, 0.6);
      }
      .btn-facebook:hover{
        background:linear-gradient(135deg, rgba(24,119,242,0.25), rgba(24,119,242,0.15));
      }
      .btn-facebook .btn-text{
        background:linear-gradient(135deg, #1877f2, #4da6ff);
        -webkit-background-clip:text;
        -webkit-text-fill-color:transparent;
      }

      /* Icon Animation */
      .icon{
        margin-right:12px;
        font-size:22px;
        transition:0.3s;
      }

      .btn:hover .icon{
        transform:scale(1.2) rotate(5deg);
      }

      footer{
        position:absolute;
        bottom:40px;
        z-index:10;
        font-size:11px;
        color:#4b5563;
        text-transform:uppercase;
        letter-spacing:4px;
        transition:0.4s;
        animation: fadeInUp 1s ease-out 1.5s both;
      }

      footer:hover{
        color:#ff0080;
        text-shadow:0 0 20px rgba(255,0,128,0.5);
      }

      /* Cursor Follower */
      .cursor{
        position:fixed;
        width:20px;
        height:20px;
        border:2px solid rgba(255,0,128,0.5);
        border-radius:50%;
        pointer-events:none;
        z-index:100;
        transition:transform 0.1s;
        mix-blend-mode:difference;
      }

      /* Loading Screen */
      .loading{
        position:fixed;
        top:0;
        left:0;
        width:100%;
        height:100%;
        background:#0f0f23;
        z-index:100;
        display:flex;
        align-items:center;
        justify-content:center;
        flex-direction:column;
        animation:fadeOut 1s ease 2s forwards;
      }

      .loading-text{
        font-size:28px;
        font-weight:900;
        background:linear-gradient(90deg, #ff0080, #00f5ff, #7928ca, #ff0080);
        background-size:300%;
        -webkit-background-clip:text;
        -webkit-text-fill-color:transparent;
        animation: shimmer 1.5s ease-in-out infinite;
      }

      .loading-bar{
        width:150px;
        height:3px;
        background:rgba(255,255,255,0.1);
        margin-top:20px;
        border-radius:10px;
        overflow:hidden;
      }

      .loading-progress{
        height:100%;
        background:linear-gradient(90deg, #ff0080, #00f5ff);
        width:0%;
        animation: loadProgress 1.8s ease-out forwards;
      }

      @keyframes shimmer {
        0%, 100% { background-position: 0% center; }
        50% { background-position: 200% center; }
      }

      @keyframes loadProgress {
        0% { width: 0%; }
        100% { width: 100%; }
      }

      @keyframes fadeOut {
        to { opacity:0; visibility:hidden; }
      }

      /* Responsive */
      @media (max-width: 480px) {
        h1{ font-size:36px; }
        .profile-img{ width:130px; height:130px; }
        .btn{ padding:16px 28px; font-size:16px; }
        .orb1{ width:300px; height:300px; }
        .orb2{ width:250px; height:250px; }
      }
    </style>
  </head>
  <body>

    <!-- Loading Screen -->
    <div class="loading">
      <div class="loading-text">DIPRO PAL</div>
      <div class="loading-bar">
        <div class="loading-progress"></div>
      </div>
    </div>

    <!-- Cursor -->
    <div class="cursor" id="cursor"></div>

    <!-- Background Elements -->
    <div class="bg-image"></div>
    <div class="bg-overlay"></div>
    <div class="orb orb1"></div>
    <div class="orb orb2"></div>
    <div class="orb orb3"></div>
    <div class="orb orb4"></div>

    <div class="container">
      <div class="profile-container">
        <div class="profile-glow"></div>
        <img class="profile-img" src="https://cdn.discordapp.com/attachments/1473712920071246008/1473976579657830440/IMG_20260219_150553.jpg?ex=69982b29&is=6996d9a9&hm=8119550b1fb88c1ea7ef86a8fad54189d7c23bd6ada243b33f45a1ba27090ee9" alt="Dipro Pal" />
      </div>

      <h1>DIPRO PAL</h1>
      <p class="tagline">Welcome to my World</p>

      <div class="links">
        <a class="btn btn-insta" href="https://www.instagram.com/dipro_official_2.0?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank">
          <span class="icon">📸</span>
          <span class="btn-text">Instagram</span>
        </a>
        
        <a class="btn btn-youtube" href="https://www.youtube.com" target="_blank">
          <span class="icon">▶️</span>
          <span class="btn-text">YouTube</span>
        </a>
        
        <a class="btn btn-facebook" href="https://www.facebook.com" target="_blank">
          <span class="icon">📘</span>
          <span class="btn-text">Facebook</span>
        </a>
      </div>
    </div>

    <footer>Developed by Ribhu</footer>

    <script>
      // Custom Cursor
      const cursor = document.getElementById('cursor');
      document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';