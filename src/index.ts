
// Neon Link Website - TypeScript Version

document.body.innerHTML = `
<style>
body {
  margin: 0;
  padding: 0;
  font-family: 'Segoe UI', sans-serif;
  background: linear-gradient(-45deg, #0f0c29, #302b63, #24243e, #000000);
  background-size: 400% 400%;
  animation: gradientBG 10s ease infinite;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  color: white;
}

@keyframes gradientBG {
  0% {background-position: 0% 50%;}
  50% {background-position: 100% 50%;}
  100% {background-position: 0% 50%;}
}

.container {
  text-align: center;
  width: 90%;
  max-width: 400px;
}

.profile-img {
  width: 130px;
  height: 130px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #00f7ff;
  box-shadow: 0 0 20px #00f7ff, 0 0 40px #00f7ff;
  margin-bottom: 10px;
}

.name {
  font-size: 24px;
  font-weight: bold;
  color: #00f7ff;
  text-shadow: 0 0 10px #00f7ff, 0 0 20px #00f7ff;
  margin-bottom: 25px;
}

.link-btn {
  display: block;
  text-decoration: none;
  padding: 15px;
  margin: 15px 0;
  border-radius: 30px;
  font-weight: bold;
  color: white;
  border: 2px solid #00f7ff;
  transition: 0.4s ease;
  box-shadow: 0 0 10px #00f7ff;
}

.link-btn:hover {
  background: #00f7ff;
  color: black;
  box-shadow: 0 0 20px #00f7ff, 0 0 40px #00f7ff;
  transform: scale(1.07);
}

.footer {
  margin-top: 30px;
  font-size: 12px;
  opacity: 0.7;
}
</style>

<div class="container">

<img src="https://cdn.discordapp.com/attachments/1473712920071246008/1473976579657830440/IMG_20260219_150553.jpg" class="profile-img">

<div class="name">DIPRO PAL</div>

<a class="link-btn" href="https://youtube.com/YOURCHANNEL" target="_blank">
🎥 YouTube
</a>

<a class="link-btn" href="https://www.instagram.com/dipro_official_2.0" target="_blank">
📸 Instagram
</a>

<a class="link-btn" href="YOUR_FACEBOOK_LINK" target="_blank">
👍 Facebook
</a>

<div class="footer">
Developed by Ribhu
</div>

</div>
`;
