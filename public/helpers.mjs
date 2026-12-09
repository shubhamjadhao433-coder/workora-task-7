// Two helpers for the page that do not touch the page itself, so "npm test" can check them without a
// browser (see test/helpers.test.mjs). app.js imports them. The .mjs ending tells Node.js that this
// file is a module, as the browser already knows from <script type="module">.

// TODO 4: debounce(fn, ms) returns a new function that waits for a pause.
//   Each call starts the wait again. fn runs once, with the arguments of the last call, when ms
//   milliseconds pass with no new call: typing "cloud" quickly then sends one request, not five.
//   Keep the timer in a variable outside the function you return. In that function, clearTimeout()
//   the old timer, then start a new one: setTimeout(() => fn(...args), ms).
export function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

// TODO 6: which page buttons to show. The page draws each number as a button and 'gap' as "...".
//   7 pages or fewer: every page.
//   More than 7: always 7 items, so the buttons do not move under the mouse:
//     pageNumbers(3, 21)  -> [1, 2, 3, 4, 5, 'gap', 21]         current page 4 or lower
//     pageNumbers(10, 21) -> [1, 'gap', 9, 10, 11, 'gap', 21]   in the middle
//     pageNumbers(19, 21) -> [1, 'gap', 17, 18, 19, 20, 21]     current page total - 3 or higher
//   No pages at all (total 0): [].
export function pageNumbers(current, total) {
  if (total <= 0) return [];
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, 'gap', total];
  if (current >= total - 3) return [1, 'gap', total - 4, total - 3, total - 2, total - 1, total];
  return [1, 'gap', current - 1, current, current + 1, 'gap', total];
}
