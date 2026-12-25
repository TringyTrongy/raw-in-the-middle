# Raw in the Middle

Why does a vada have a hole? Fry one without it and find out.

**[Fry one](https://tringytrongy.github.io/raw-in-the-middle/)**

![A ball of batter is fried and cut open, raw inside. Then one with a hole comes out cooked through.](media/raw-in-the-middle.gif)

Push your thumb through the batter, or leave it as a ball. Put it in the oil, take it out when you think it is done, and it is cut open for you.

| Same batter | Middle sets after | Outside by then |
|---|---|---|
| No hole | 8:30 | burnt |
| A dent | 6:48 | burnt |
| 4 mm hole | 4:10 | well browned |
| 11 mm hole | 3:27 | golden |
| 17 mm hole | 2:54 | golden |

## How it works

- `src/fry.js` splits a slice of the batter into small squares, 0.75 mm wide, and moves heat between them every 0.4 seconds. Water boils off at 100°C before a square can get hotter, and dry crust carries heat more slowly than wet batter.
- Every shape has the same 30 ml of batter. The thumb only moves it outwards.
- `src/look.js` draws the vada in WebGL 2. The pale and raw parts on the cut face come straight from the calculation.

Plain HTML, CSS and JavaScript, with no build step. `npm start` serves it and `npm test` runs the tests.

## Limits

- I took 80°C as the point where batter sets, and chose how fast the crust browns so that a good vada comes out golden. The order of the results does not depend on that. The exact minutes do.
- The heat numbers for batter and crust are round figures I chose, not measurements of urad dal batter.
- No puffing up, no turning over, no air whipped into the batter, and the oil never cools.
- It shows what a hole does, not why someone first made one. The pages I read do not say, for vadas. For doughnuts, Wikipedia quotes people who say it was to cook the middle, and says it is still debated.
- It is not a recipe.

Read: [Medu vada](https://en.wikipedia.org/wiki/Medu_vada), [Doughnut](https://en.wikipedia.org/wiki/Doughnut), [Deep frying](https://en.wikipedia.org/wiki/Deep_frying) (which gives 177 to 191°C as the usual range).

Built with Claude Code. Fonts: Modak and Mukta, both under the Open Font License. Code: MIT.
