function showPage(pageNumber){

document.querySelectorAll(".page")
.forEach(page=>{
page.classList.remove("active");
});

document
.getElementById("page"+pageNumber)
.classList.add("active");
}

/* LIGHT */

function turnOnLight(){

document
.getElementById("page4")
.classList.remove("active");

document
.getElementById("page5")
.classList.remove("hidden");

document
.getElementById("page5")
.classList.add("active");
}

/* MUSIC */

function playMusic(){

document
.getElementById("music")
.play();

document
.getElementById("musicBtn")
.style.display="none";

document
.getElementById("decorBtn")
.classList.remove("hidden");
}

/* DECORATION */

function decorate(){

document
.getElementById("decor")
.innerHTML="🎈 HAPPY BIRTHDAY 🎈";

document
.getElementById("decorBtn")
.style.display="none";

document
.getElementById("cakeBtn")
.classList.remove("hidden");

let container=
document.getElementById("balloons");

for(let i=0;i<20;i++){

let balloon=
document.createElement("div");

balloon.className="balloon";

balloon.style.left=
Math.random()*100+"%";

balloon.style.background=
`hsl(${Math.random()*360},70%,60%)`;

balloon.style.animationDuration=
(4+Math.random()*4)+"s";

container.appendChild(balloon);
}
}

/* CAKE */

let isCutting=false;
let startY=0;

function showCake(){

document
.getElementById("cakeBox")
.classList.remove("hidden");

document
.getElementById("cakeBtn")
.style.display="none";

let cake=
document.getElementById("cake");

cake.addEventListener(
"mousedown",
startCut
);

cake.addEventListener(
"touchstart",
startCut
);

document.addEventListener(
"mousemove",
moveCut
);

document.addEventListener(
"touchmove",
moveCut
);

document.addEventListener(
"mouseup",
endCut
);

document.addEventListener(
"touchend",
endCut
);
}

function startCut(e){

isCutting=true;

startY=
e.touches
? e.touches[0].clientY
: e.clientY;
}

function moveCut(e){

if(!isCutting) return;

let currentY=
e.touches
? e.touches[0].clientY
: e.clientY;

let diff=
currentY-startY;

if(diff>0){

document
.getElementById("cutLine")
.style.height=
diff+"px";
}
}

function endCut(){

if(!isCutting) return;

isCutting=false;

startFireworks();

setTimeout(()=>{

document
.getElementById("popup")
.classList.remove("hidden");

},1500);
}

/* FIREWORKS */

function startFireworks(){

const canvas=
document.getElementById("fireworks");

const ctx=
canvas.getContext("2d");

canvas.width=
window.innerWidth;

canvas.height=
window.innerHeight;

let particles=[];

for(let i=0;i<80;i++){

particles.push({

x:canvas.width/2,

y:canvas.height/2,

angle:
Math.random()*Math.PI*2,

speed:
Math.random()*6+2,

life:100

});
}

function animate(){

ctx.fillStyle=
"rgba(0,0,0,0.08)";

ctx.fillRect(
0,
0,
canvas.width,
canvas.height
);

particles.forEach((p,index)=>{

p.x+=
Math.cos(p.angle)
*p.speed;

p.y+=
Math.sin(p.angle)
*p.speed;

p.life--;

ctx.fillStyle=
`hsl(${Math.random()*360},
100%,60%)`;

ctx.fillRect(
p.x,
p.y,
4,
4
);

if(p.life<=0){

particles.splice(
index,
1
);
}
});

requestAnimationFrame(
animate
);
}

animate();
}