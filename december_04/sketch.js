function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0);
  xT = new xmasTree(width / 2, height - height / 4);
  xT.show(random(width / 2, width / 2 + 50), random(height - height / 4, (height - height / 4) + 50));
}

function draw() {
}


class xmasTree {

  constructor(posX, posY) {

    this.centerPosX = posX;
    this.centerPosY = posY;
    this.x1 = this.centerPosX - 70;
    this.y1 = this.centerPosY + 50;
    this.x2 = this.centerPosX;
    this.y2 = this.centerPosY - 200;
    this.x3 = this.centerPosX + 70;
    this.y3 = this.centerPosY + 50;


  }

  show(circleX, circleY) {

    fill("green");
    triangle(this.x1, this.y1, this.x2, this.y2, this.x3, this.y3);
    fill("red");
    circle(circleX, circleY, 20);
    fill("yellow");
    circle(circleX - 50, circleY - 50, 20);

  }

}