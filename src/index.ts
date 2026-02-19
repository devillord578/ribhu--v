import express, { Request, Response } from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req: Request, res: Response) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>DIPRO PAL</title>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;500;700&display=swap" rel="stylesheet">

<style>
*{
  margin:0;
  padding:0;
  box-sizing:border-box;
  font-family:'Poppins',sans-serif;
}

body{
  height:100vh;
  display:flex;
  justify-content:center;
  align-items:center;
  background:linear-gradient(-45deg,#0f2027,#203a43,#2c5364,#1f1c2c);
  background-size:400% 400%;
  animation:bgMove 12s ease infinite;
  overflow:hidden;
  color:white;
}

@keyframes bgMove{
  0%{background-position:0% 50%;}
  50%{background-position:100% 50%;}
  100%{background-position:0% 50%;}
}

/* Particles */
canvas{
  position:fixed;
  top:0;
  left:0;
  z-index:-1;
}

/* Glass Card */
.card{
  backdrop-filter:blur(20px);
  background:rgba(255,255,255,0.05);
  border:1px solid rgba(255,255,255,0.1);
  padding:50px 40px;
  border-radius:25px;
  text-align:center;
  box-shadow:0 0 40px rgba(0,255,255,0.2);
  width:350px;
}

.profile{
  width:170px;
  height:170px;
  border-radius:50%;
  object-fit:cover;
  border:4px solid #00f5ff;
  box-shadow:0 0 25px #00f5ff,0 0 50px #ff00ff;
  animation:float 4s ease-in-out infinite;
}

@keyframes float{
  0%{transform:translateY(0);}
  50%{transform:translateY(-15px);}
  100%{transform:translateY(0);}
}

h1{
  margin-top:20px;
  font-size:40px;
  background:linear-gradient(90deg,#00f5ff,#8a2be2,#ff0080);
  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;
}

.btn{
  position:relative;
  display:block;
  margin:18px auto;
  padding:14px;
  width:220px;
  border-radius:30px;
  text-decoration:none;
  font-weight:bold;
  color:white;
  background:linear-gradient(90deg,#00f5ff,#ff0080);
  box-shadow:0 0 20px #00f5ff,0 0 40px #ff0080;
  overflow:hidden;
  transition:0.3s;
}

.btn:hover{
  transform:scale(1.08);
}

.btn span{
  position:relative;
  z-index:2;
}

/* Ripple */
.btn::after{
  content:'';
  position:absolute;
  width:0;
  height:0;
  background:rgba(255,255,255,0.4);
  border-radius:50%;
  transform:translate(-50%,-50%);
  top:50%;
  left:50%;
  transition:width 0.4s ease,height 0.4s ease;
}

.btn:active::after{
  width:300px;
  height:300px;
}

.footer{
  margin-top:25px;
  font-size:12px;
  opacity:0.6;
}
</style>
</head>

<body>

<canvas id="particles"></canvas>

<div class="card">
  <img class="profile"
  src="https://cdn.discordapp.com/attachments/1473712920071246008/1473976579657830440/IMG_20260219_150553.jpg">

  <h1>DIPRO PAL</h1>

  <a class="btn" target="_blank"
  href="https://www.instagram.com/dipro_official_2.0?utm_source=ig_web_button_share_sheet">
  <span>📸 Instagram</span></a>

  <a class="btn" target="_blank"
  href="https://youtube.com">
  <span>▶ YouTube</span></a>

  <a class="btn" target="_blank"
  href="https://facebook.com">
  <span>📘 Facebook</span></a>

  <div class="footer">Developed by Ribhu</div>
</div>

<script>
const canvas=document.getElementById("particles");
const ctx=canvas.getContext("2d");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];
for(let i=0;i<60;i++){
  particles.push({
    x:Math.random()*canvas.width,
    y:Math.random()*canvas.height,
    r:Math.random()*3+1,
    dx:(Math.random()-0.5),
    dy:(Math.random()-0.5)
  });
}

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="rgba(0,255,255,0.6)";
  particles.forEach(p=>{
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fill();
    p.x+=p.dx;
    p.y+=p.dy;
    if(p.x<0||p.x>canvas.width) p.dx*=-1;
    if(p.y<0||p.y>canvas.height) p.dy*=-1;
  });
  requestAnimationFrame(animate);
}
animate();
</script>

</body>
</html>
`);
});
