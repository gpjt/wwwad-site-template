// ===========================================================================
// Tours: a few views of one thing, for the owner to look at.
//
// When something has been built or changed, the owner is sent a link, and
// the link opens the page at a view of it with two arrows to step through
// the others. It is how they look at work on a phone without having to walk
// to it, and how the two of you come back to the same view after each
// change. AGENTS.md, "Make it easy for the owner to look", says when to make
// one.
//
//   ?tour=courtyard            the first stop of the tour called courtyard
//   ?tour=courtyard.portal     that tour, at its stop called portal
//
// A tour is walked alone: the page does not connect to the server, so nobody
// is met, nothing is sent, and no one need sign in. Walking and looking work
// as ever, and the arrows bring the view back. A tour is not a place: it is
// not in the Places menu, not in place.json, and no other site can ask for
// it. The same stops serve the pictures the tests take: a shot may name one
// ({ "tour": "courtyard.portal" } in a spec for the shot tool).
//
// To add a tour, add a list. To add a stop, add a row:
//   [name, what the bar says, x, z, heading, how far up they look, more]
// The numbers are as for PLACES in 90-walk.js (walk there with #position=on
// after the address to read them off). Keep the words short: about twenty
// letters fit a phone, and longer ones are cut off with dots. `more` may be
// left out. It can hold:
//   tall: [x, z, heading, up]    where to stand on a screen taller than it is wide, when the first framing loses the point there
//   t: seconds                   the page's clock is put to this on arriving, and again when the bar's words are pressed: for something
//                                that moves, a second or two before the moment worth seeing, so that it need not be waited for
//   under: y                     the floor at or below this height, where one floor is over another
// ===========================================================================
const TOURS = {
  courtyard: [
    ['arrival', 'On arriving', 0, 6, 0, 0],
    ['terrace', 'From the terrace', 0, -7.5, 180, -8, { tall: [0, -8.6, 180, -8] }],
    ['portal', 'The portal, dim first', 4.5, 0, 270, 0, { t: 3.6, tall: [2.5, 0, 270, 2] }],       // its glow rises and falls every 4.8 s, and is lowest at 3.6
  ],
};

// Which tour was asked for, by the page's address, or by a test in its settings. What the address says is only ever looked
// up in the lists above: a name that is not there opens the page as usual.
const tour = (() => {
  const asked = String((TEST && TEST.tour !== undefined ? TEST.tour : new URLSearchParams(location.search).get('tour')) || '');
  const [name, stop] = asked.split('.'), stops = Object.hasOwn(TOURS, name) ? TOURS[name] : null;
  return stops ? { name, stops, at: Math.max(0, stops.findIndex((row) => row[0] === stop)) } : null;
})();

// A stop as a view: where to stand, which way to look, and the clock's time if it sets one. The shot tool's shots are the
// same shape, which is how one row serves a picture and a tour.
function tourView(row) {
  const more = row[6] || {}, v = more.tall && camera.aspect < 1 ? more.tall : row.slice(2, 6);
  return { walk: [v[0], v[1]], yaw: v[2], pitch: v[3] || 0, under: more.under, t: more.t };
}
// The view of a stop named as an address names it ('courtyard.portal'), or null. For the test hooks in 90-walk.js.
function tourShot(asked) {
  const [name, stop] = String(asked).split('.'), stops = Object.hasOwn(TOURS, name) ? TOURS[name] : [], row = stops.find((r) => r[0] === stop) || (stop === undefined ? stops[0] : null);
  return row ? tourView(row) : null;
}
// Go to the stop `step` on from this one (0 is this one again, from its start), and say so in the bar and in the address, so
// that a link copied now, or a page loaded again, opens here.
function tourGo(step) {
  const n = tour.stops.length; tour.at = (tour.at + step + n) % n;
  const row = tour.stops[tour.at], v = tourView(row);
  placeAt(v.walk[0], v.walk[1], v.yaw, v.pitch, v.under);
  if (v.t !== undefined) clock = v.t;
  $('tourName').textContent = row[1]; $('tourCount').textContent = (tour.at + 1) + ' of ' + n;       // the words are this file's own, and are put in as text
  history.replaceState(null, '', '?tour=' + tour.name + '.' + row[0] + location.hash);
}
// Called once the place is made, if a tour was asked for: show the bar and go to the first stop asked for.
function tourBegin() {
  document.body.classList.add('tour');
  $('tourPrev').onclick = () => tourGo(-1); $('tourNext').onclick = () => tourGo(1); $('tourHere').onclick = () => tourGo(0);
  $('tourExit').href = location.pathname + location.hash;  // the page with no tour: the place as a visitor finds it
  tourGo(0);
}
