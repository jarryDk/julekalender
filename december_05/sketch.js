let n_fin = 48;
let r;

function setup() {
  createCanvas(600, 600);
  r = width * 0.09;
  noStroke();
  fill("brown");
  rect(width / 2 - width * 0.1, height * 0.8, width * 0.2, height * 0.2);
  fill("darkgreen");
  triangle(width / 2, 0, width * 0.2, height * 0.8, width * 0.8, height * 0.8);
  for (let i = 0; i < xs.length; ++i) {
    let cx = xs[i] * width, cy = (1 - ys[i]) * height;
    for (let j = 0; j < n_fin; ++j) {
      let th1 = 2 * PI / n_fin * j, th2 = 2 * PI / n_fin * (j + 1);
      fill(j % 2 == 0 ? 0 : 255);
      triangle(cx, cy,
        cx + cos(th1) * r, cy + sin(th1) * r,
        cx + cos(th2) * r, cy + sin(th2) * r,
      );
      fill(color(random(0.75 * 255, 255),
        random(0.75 * 255, 255),
        random(0.75 * 255, 255)))
      circle(cx, cy, 16);
    }
  }
}