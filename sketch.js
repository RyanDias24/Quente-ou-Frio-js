let x
let y
let quente

function setup() {
  createCanvas(450, 450);
  x = random(400)
  y = random(400)
}

function draw() {
  background("black");
  x = x + random(-5,5);
  y = y + random(-5,5);
  quente = dist(mouseX, mouseY, x, y)
  circle(mouseX, mouseY, quente,fill('gold'));
  if (quente < 3){
  text("Encontrou!",180, 200)
  noLoop();
  }
}