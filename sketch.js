// ============================================================
// HULLO! I've made this script so that you can experiment with different ways to modify data values in your code 
// MAPPING & RANGE METHODS IN P5.JS
//  Uncomment one section at a time to try each method.
//  Each section draws different shapes so they don't conflict.
// ============================================================

function setup() {
  createCanvas(640, 400);
  colorMode(HSB, 360, 100, 100);
  noStroke();
}

function draw() {
  background(0, 0, 15);

  // ------------------------------------------------------------
  // 1. map()
  // Remaps a value from one range to another (linear scaling).
  // map(value, inputMin, inputMax, outputMin, outputMax, withinBounds)
  // ------------------------------------------------------------
//   let diameter = map(mouseX, 0, width, 10, 200);
//   console.log("map() → diameter:", diameter.toFixed(2));
//   fill(200, 80, 90);
//   circle(width / 2, height / 2, diameter);


  // ------------------------------------------------------------
  // 2. constrain()
  // Clamps a value so it never leaves a given range.
  // constrain(value, minimum, maximum)
  // ------------------------------------------------------------
  // let x = constrain(mouseX, 100, width - 100);
  // console.log("constrain() → x:", x.toFixed(2));
  // fill(30, 80, 90);
  // rect(x - 25, height / 2 - 25, 50, 50);


  // ------------------------------------------------------------
  // 3. norm()
  // Normalizes a value to a 0–1 range. Shorthand for map(v, min, max, 0, 1).
  // norm(value, minimum, maximum)
  // ------------------------------------------------------------
//   let t = norm(mouseX, 0, width);
//   console.log("norm() → t (0 to 1):", t.toFixed(3));
//   for (let i = 0; i < 9; i++) {
//     let x = map(i, 0, 8, 60, width - 60);
//     let size = t * 80;
//     fill(120, 70, 90);
//     triangle(x, height/2 + size/2, x - size/2, height/2 - size/2, x + size/2, height/2 - size/2);
//   }


  // ------------------------------------------------------------
  // 4. lerp()
  // Interpolates between two values by an amount t (0 = start, 1 = stop).
  // lerp(start, stop, amount)
  // ------------------------------------------------------------
//   let t = norm(mouseX, 0, width);
//   let y = lerp(50, height - 50, t);
//   console.log("lerp() → y:", y.toFixed(2));
//   for (let i = 0; i < 12; i++) {
//     let x = map(i, 0, 11, 40, width - 40);
//     fill(280, 70, 90);
//     ellipse(x, y, 30, 30);
//   }


  // ------------------------------------------------------------
  // 5. dist()
  // Calculates the distance between two points.
  // dist(x1, y1, x2, y2)
  // — often used as the input value fed into map() or norm()
  // ------------------------------------------------------------
//   let d = dist(mouseX, mouseY, width / 2, height / 2);
//   let maxDist = dist(0, 0, width / 2, height / 2);
//   let brightness = map(d, 0, maxDist, 100, 20);
//   console.log("dist() → distance from centre:", d.toFixed(2));
//   let cols = 10, rows = 6;
//   for (let c = 0; c < cols; c++) {
//     for (let r = 0; r < rows; r++) {
//       let x = map(c, 0, cols - 1, 40, width - 40);
//       let y = map(r, 0, rows - 1, 40, height - 40);
//       let cellDist = dist(mouseX, mouseY, x, y);
//       let b = map(cellDist, 0, 200, 100, 20);
//       fill(60, 70, b);
//       rect(x - 20, y - 20, 40, 40, 6);
//     }
//   }


  // ------------------------------------------------------------
  // 6. mag()
  // Calculates the magnitude (length) of a vector defined by x and y components.
  // mag(x, y)
  // — like dist() from the origin; useful when working with direction vectors
  // mag(x, y)
// Returns the straight-line length of a vector — i.e. dist() from the origin.
//
// Example: mag(3, 4) → 5
// (3 blocks east, 4 blocks north — how far from start as the crow flies?)
//
// Use it when you already have a vector (a difference between two points)
// rather than the two original points themselves:
//
//   let vx = mouseX - width / 2;
//   let vy = mouseY - height / 2;
//   let m = mag(vx, vy);   // same as dist(mouseX, mouseY, width/2, height/2)
//
// Same maths as dist(), different framing — "length of this vector"
// rather than "distance between these two points". ------------------------------------------------------------
  // let vx = mouseX - width / 2;
  // let vy = mouseY - height / 2;
  // let m = mag(vx, vy);
  // let size = constrain(m, 10, 180);
  // console.log("mag() → vector length:", m.toFixed(2));
  // fill(340, 75, 90);
  // push();
  // translate(width / 2, height / 2);
  // for (let i = 0; i < 6; i++) {
  //   rotate(TWO_PI / 6);
  //   ellipse(size, 0, 18, 18);
  // }
  // pop();


  // ------------------------------------------------------------
  // 7. abs()
  // Returns the absolute (positive) value of a number.
  // abs(value)
  // — strips the sign; useful before mapping signed values like offsets
//   i.e. -5 becomes 5

  // ------------------------------------------------------------
//   let offset = mouseX - width / 2;
//   let absOffset = abs(offset);
//   let h = map(absOffset, 0, width / 2, 20, height - 40);
//   console.log("abs() → absolute offset:", absOffset.toFixed(2));
//   fill(170, 70, 85);
//   rect(width / 2 - 30, height / 2 - h / 2, 60, h, 8);


  // ------------------------------------------------------------
  // 8. min() / max()
  // Returns the smallest / largest of a set of numbers (or array).
  // min(a, b, c, ...)  |  max(a, b, c, ...)
  // — useful for clamping to one side, or finding bounds in a dataset
  // ------------------------------------------------------------
//   let vals = [mouseX, mouseY, 200, 300, width - mouseX];
//   let lo = min(vals);
//   let hi = max(vals);
//   console.log("min():", lo.toFixed(2), " max():", hi.toFixed(2));
//   fill(50, 80, 90);
//   circle(lo, height / 2, 40);
//   fill(10, 80, 90);
//   circle(hi % width, height / 2, 40);


  // ------------------------------------------------------------
  // 9. noise() → map()
  // Perlin noise returns smooth pseudo-random values in roughly 0–1.
  // noise(x)  |  noise(x, y)  |  noise(x, y, z)
  // — pipe the output through map() to shift it into any range
  // ------------------------------------------------------------
//   let t = frameCount * 0.01;
//   for (let i = 0; i < 14; i++) {
//     let x = map(i, 0, 13, 30, width - 30);
//     let n = noise(i * 0.4, t);
//     let y = map(n, 0, 1, 60, height - 60);
//     let size = map(n, 0, 1, 10, 50);
//     console.log("noise() →", n.toFixed(3), " mapped y:", y.toFixed(1));
//     fill(240, 70, 90);
//     circle(x, y, size);
//   }


  // ------------------------------------------------------------
  // 10. sin() / cos() → map()
  // Trig functions oscillate between -1 and 1. Map that to any range.
  // sin(angle)  |  cos(angle)   — angle in radians
  // — use frameCount as a timer for smooth looping animation
  // ------------------------------------------------------------
//   let t = frameCount * 0.03;
//   for (let i = 0; i < 10; i++) {
//     let x = map(i, 0, 9, 50, width - 50);
//     let phase = i * 0.6;
//     let s = sin(t + phase);          // -1 to 1
//     let y = map(s, -1, 1, 80, height - 80);
//     let size = map(cos(t + phase), -1, 1, 10, 45);
//     console.log("sin() →", s.toFixed(3), " mapped y:", y.toFixed(1));
//     fill(map(i, 0, 9, 0, 360), 75, 90);
//     circle(x, y, size);
//   }


  // ------------------------------------------------------------
  // 11. pow() + norm() — easing curve
  // Apply an exponent to a normalized value for ease-in / ease-out.
  // pow(base, exponent)   |   norm(value, min, max)
  // — exponent > 1 = ease in (slow start),  < 1 = ease out (slow end)
  // ------------------------------------------------------------
//   let t = norm(mouseX, 0, width);
//   let eased = pow(t, 3);             // cubic ease-in
//   let x = lerp(60, width - 60, eased);
//   let size = lerp(10, 80, eased);
//   console.log("norm:", t.toFixed(3), " pow(t,3):", eased.toFixed(3));
//   fill(160, 80, 90);
//   for (let i = 0; i < 20; i++) {
//     let tx = norm(i, 0, 19);
//     let ex = pow(tx, 3);
//     let px = lerp(60, width - 60, tx);
//     let py = map(ex, 0, 1, height - 60, 60);
//     let ps = lerp(4, 20, ex);
//     fill(map(i, 0, 19, 90, 200), 80, 90);
//     circle(px, py, ps);
//   }
//   fill(0, 0, 100);
//   circle(x, height / 2, size);
}