// Header and search results: where the camera stands in the same scene for every size. css: the picture in points, d: pixels to a point, safe: Apple's art safe area in pixels of the file.
'use strict';
const SCENE = { spirits:[0, 3, 2, 4, 1, 5], iz:3, x:-760, y:110, v:118, foes:[[30, 108, 20], [1100, -900, 30], [0, 1100, 30]], land:[[90, 110, 300, 3]] };
const MEN = { s:[[80, 0, 80, 44], [-65, -66, 46, 16], [-55, 58, 46, 16]], b:[[80, 0, 86, 46], [-65, -82, 50, 17], [-55, 72, 50, 17]] };
module.exports = { SCENE, MEN, FPS:30, LOOP:8, MIX:24, // the loop: seconds, and how many frames its end melts into its beginning
  still:{ header:{ w:1920, h:823, d:2, at:4.2, men:'s', cam:[146, -26, 1.75, .74], safe:[1097, 493, 1646, 661] }, 'search-results':{ w:1920, h:1280, d:2, at:4.2, men:'b', cam:[150, -17, 2.3, .74], safe:[836, 765, 2168, 1030] }, universal:{ w:2622, h:1475, d:2, at:4.2, men:'s', cam:[150, 132, 1.6, .74], safe:[1921, 660, 1402, 962] } },
  film:{ header:{ w:1920, h:823, d:2, from:1.6, men:'s', cam:[85, -16, 1.75, .74], safe:[1097, 493, 1646, 661] }, 'search-results':{ w:1920, h:1280, d:1, from:1.6, men:'b', cam:[85, -17, 2.3, .74], safe:[418, 382.5, 1084, 515] } } };
