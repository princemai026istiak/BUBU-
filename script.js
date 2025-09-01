const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

let fontSize = 14;
let letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%';
let columns, drops;

function sizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  fontSize = Math.max(12, Math.floor(canvas.width / 120));
  columns = Math.floor(canvas.width / fontSize);
  drops = Array.from({length: columns}, () => 1);
  ctx.font = fontSize + 'px monospace';
}

function draw(){
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = '#ff007f';
  for(let i=0;i<drops.length;i++){
    const text = letters.charAt(Math.floor(Math.random()*letters.length));
    ctx.fillText(text,i*fontSize,drops[i]*fontSize);
    if(drops[i]*fontSize > canvas.height && Math.random()>0.975) drops[i]=0;
    drops[i]++;
  }
  requestAnimationFrame(draw);
}

window.addEventListener('resize', sizeCanvas);
sizeCanvas();
requestAnimationFrame(draw);

const message = `🎉✨ Happy Birthday BUBU  ✨🎉

May your special day be filled with joy,
your heart with love, and your life with endless success.
Keep smiling always and may all your dreams come true.

💐 Sending lots of love & best wishes to you 💐`;

const typingEl = document.getElementById('typing');
let idx=0;
const speed=28;
function typeNext(){
  if(idx <= message.length){
    typingEl.textContent = message.slice(0,idx);
    idx++;
    setTimeout(typeNext,speed);
  }
}
setTimeout(typeNext,600);