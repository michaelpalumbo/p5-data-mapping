# Simple Systems
*Beginner Challenge: Class 8*

This week we read Reas' *Software Structures*. One of the ideas from that essay was about what happens when you write a rule and let it run. 

Each step below adds one new rule to your sketch. By step 3 you have a small system. Steps 4 and 5 make the rules talk to each other.

Before writing any code, write the rule as a comment at the top of your sketch.

## The Challenges

1. A single element on the canvas is governed by a self-generating value (see below for a list of self-generating values available in p5. Pick one) where it changes on its own, without mouse input
2. Add a second element governed by a different self-generating value
3. Add a third element governed by a third self-generating value
4. Pick any value already being calculated in your sketch and map it onto something in one of the other two rules
5. Write a condition: if two specific states in your sketch are not met simultaneously, one of the three elements disappears from the canvas 

## Self-Generating Methods

These methods output values on their own.

### Time-based
- `frameCount`  integer that increments every frame, counts up forever
- `millis()`  milliseconds since the sketch started, more precise than frameCount
- `second()`, `minute()`, `hour()`  actual clock time

### Noise
- `noise(x)`  Perlin noise, smooth pseudo-random values in roughly 0-1
- `noise(x, y)`  2D noise, useful for spatial variation
- `random()`  not smooth, new random value every call

### Oscillation
- `sin(frameCount * speed)`  oscillates between -1 and 1 smoothly
- `cos(frameCount * speed)`  same, offset by 90 degrees


## A note on mapping

All of the methods above output values in a specific range : `sin()` gives you -1 to 1, `noise()` gives you roughly 0 to 1, `frameCount` counts up forever. Use `map()` to translate those values into something visible: a size, a colour, a position.

```js
// example: map a sine wave to a circle diameter
let d = map(sin(frameCount * 0.05), -1, 1, 10, 300);
circle(width / 2, height / 2, d);
```