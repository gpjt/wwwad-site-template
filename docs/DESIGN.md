# The place

What this site is, and why it is built as it is. Keep it up to date as
the place changes: it is what the next person, or the next agent, reads
to learn what was meant.

## What it is

A walled courtyard, twenty metres square, open to a plain sky. At the
north end a terrace a metre and a half up, reached by a flight of
steps. A yellow wall and a blue pillar to walk round. In the east wall,
a doorway of moving colour with a picture of a tower drawn in ink in
it: a portal to the Interstice, the site whose doorways lead to all
the others.

Everything is a flat colour but that one picture. That is by decision:
this is a template, and anything with a look of its own would have to
be torn out before the place could become something else. Each of the
four walls is a different colour so that a visitor always knows which
way they are facing.

The picture is there as the example of a file served beside the page
(a "static file"). To be rid of it, remove the `picture(...)` call in
`src/60-portal.js`, the file, and the two specs `test/door*.json` with
their line in `package.json`; the doorway is then the sheet of light it
is whenever the picture has not arrived.

## Places

| Name | Where | In the menu |
|---|---|---|
| Courtyard | the middle of the yard, facing the steps | yes; where visitors start |
| Terrace | on the terrace, looking back down | yes |
| Far corner | the south-west corner, looking across | yes |
| Interstice door | just inside the portal | no: it is where the Interstice's doorway to this site would put people |

## How it is built

- The page draws the scene with three.js, from boxes and one cylinder
  (`src/20-build.js`, `src/40-scene.js`).
- Walking is the shared library `wwwad-walk`. It is given a list of
  colliders and a list of floors and knows nothing else about the
  scene.
- Seeing other people, their names, sign-in and chat are the shared
  code in `wwwad-core`, and so is the server. This site supplies how a
  visitor is drawn: a plain figure in their own colour.
- Voice chat is `wwwad-core`'s too (22 December 2026): the microphone,
  playing the people nearby, and the loudspeaker, microphone button
  and menu at the top right. `place.json` turns it on with a radius
  of 12 m; `src/85-sound.js` tells the shared code where people are
  and which way is the visitor's right. The reverb is the shared
  code's own: nobody has tuned it for this place. The pictures on
  all the round buttons at the top are the shared code's as well.
- The steps are drawn as ten steps and walked as one slope.
- The picture in the doorway is `static/pictures/interstice.jpg`,
  320 by 440, the shape of the doorway less a rim of 0.1 m. It is not
  in the page: the page asks for it once the place is up, and the
  doorway is drawn without it until it comes. It was made on 19
  December 2026 from the Interstice's own scene, in a copy of that
  site's repository (`gpjt/interstice`, at its commit `8fe6e01`),
  with:

  ```
  npm run shot -- '{"w":320,"h":440,"shots":[{"out":"shots/portal_view_for_template.jpg","ui":0,"place":0,"pitch":7,"fov":60,"t":3}]}'
  ```

  and copied here. It is the view from the Interstice's first place,
  the Concourse, which is where the portal puts people. Nothing
  remakes it when the Interstice changes.
- Under the steps and the terrace there is no floor, which is what
  keeps people out from under them.

## What has and has not been checked

Fill this in as you go: what the tests cover, what you looked at in
pictures, what has been tried on a real phone, and what nobody has
checked.

- The template's tests passed when it was made (December 2026), in
  headless Chromium at a desktop and a phone size.
- The picture in the doorway (17 December 2026): looked at in pictures
  from in front, close to and from one side, with the file and without
  it; the tests assert both states. Opened straight from disk, with no
  web server, the page starts and the doorway has no picture (seen in
  headless Chromium). It has not been seen on a deployed site, on a
  real phone or on a real graphics card.
- The portal turned to the Interstice (19 December 2026): the new
  picture looked at in the doorway from in front and close to, in
  headless Chromium. Nobody has walked through it to the real
  Interstice from a deployed copy of the template.
- Voice (22 December 2026): `npm run test:voice` passes, in two
  headless browsers with a sound file for a microphone, and the two
  pictures it takes were looked at. **Nobody has spoken or listened
  in the template itself.** The same shared code is in use in two
  deployed sites, where people have talked through it on desktops, an
  Android phone and an iPhone.
- Figures of a visitor's own, joined up (28 December 2026): the
  place file turns them on, and `npm run test:avatar` has a second
  part against the real server. It passes, and its two pictures were
  looked at: someone who sent a file and came in wearing it stands in
  the courtyard in his own figure with his name over its head, and
  the You panel has its row, reading "Your avatar: cat.glb, 722
  triangles" after a file was chosen through it. Headless Chromium.
  **No person has put a figure on in the template, on any device, and
  it has not been deployed with this.**
- Seeing yourself, and an avatar from an address (28 December 2026):
  `npm run test:avatar` passes and says the page shows the visitor
  their own figure. Pictures looked at, in headless Chromium: the
  chosen figure in its frame beside the panel on a desktop, above it
  at a phone's width upright, and beside it at a phone's width on its
  side; the courtyard's own figure in the frame, in the colour
  picked; both of those a metre and a half from the south wall,
  facing it, where each is drawn over the wall; and the address box
  open, on a desktop and at a phone's width, with the words it gives
  when a real host would not let the page read from it. **No person
  has seen themselves or fetched a figure from an address in the
  template, on any device.**
- Figures of a visitor's own, the drawing (28 December 2026):
  `npm run test:avatar` passes, and its five pictures were looked at:
  the shared code's four test figures stand, walk and run in the
  courtyard in flat colours, at the size they should be beside the
  courtyard's own figure, and two who cannot wear theirs are drawn as
  that figure. Headless Chromium, drawing in software, each picture a
  still. **Nobody has seen one move in the template, on any device.**
  `npm run test:presence` still passes with the change to how people
  are drawn.
- A head that tips with its visitor's view (31 December 2026): the
  courtyard's figure always sent how far up or down its visitor
  looked and drew nothing of it. Its head and visor now tip about the
  neck as far, up to 34 degrees. `npm run test:gaze` passes, two
  visitors against the real server, and its three pictures were
  looked at: the visor sits low on the head when she looks down and
  high when she looks up. Headless Chromium, each picture a still.
  The same thing in two of the keeper's own sites was tried by a
  person on the deployed sites that day; this one was not.
- Tours for the owner to look at (31 December 2026): `?tour=courtyard`
  opens the page alone at the first of four views, with a bar to
  step through them. `npm run test:tour` passes: the bar, each stop,
  the clock put to a stop's time, the view brought nearer at a stop
  that asks it, the address following the stop with the rest of it
  kept, no connection for presence, chat or voice, a shot that names
  a stop moving the bar to it, and at a phone's shape the stop's
  other framing and a bar that fits. Its pictures were looked at.
  The fourth view, the portal from across the yard, is there
  because the agent that keeps Vaporum Base read in the geometry
  that the portal cannot be seen from where a visitor arrives, which
  an example in `AGENTS.md` had sent the owner to look from: the
  freestanding wall is between. Its picture, at both shapes, shows
  the doorway clear. A
  first try of the bar wrapped its words one to a line on a phone,
  and a second cut them short: the count went under the words and
  the example's words were shortened. Headless Chromium for all of that.
  Giles opened the tour's links from a served working copy the same
  day and found it "worked well"; on which device was not said.
  That was before the agent that keeps Vaporum Base read it and
  asked for the nearer view, the address kept, and a named shot that
  moves the bar: nobody has opened a tour since those, nor since its
  second reading (the way out kept in step with the address, the
  fourth view, and "Showing the owner" made shorter and put in the
  order an agent meets its decisions). After that second reading
  `npm run check`, `test:tour` and `test:page` were run, and not the
  whole suite: nothing else in the page changed. On a third reading
  that agent tried the section as a stranger would (the owner asks
  for a bench along the yellow wall) and called it done: "I'd ship
  this to a new agent." Untried still, and the test that counts: a
  new agent, with a new owner and a new site, falling into this way
  of working from the instructions alone. The steps in `CHANGES.md`
  were taken by the palace the same day, a site older than this
  template; what they had left out is at their end.
  The whole suite passed (exit 0) with the code of core `0c841be`
  copied in before that core was on GitHub; once pinned to it, the
  installed copy was compared file by file and found the same, and
  `npm run test:tour` was run again.
  **Vaporum Base took the steps on 1 January 2027**, keeping its own
  tours, and its agent reported three things (`CHANGES.md`, "1
  January 2027"). Two were warnings for a site with tours of its
  own, now in the steps. The third was a hole here: these tests
  opened a tour by a test setting that stood in for the address, so
  nothing checked that the address is read. The setting is gone,
  core's shot tool opens a page at an address and loads it again,
  and the tests do both. Shown to bite: with the address written
  wrongly on purpose (the stop's name without the tour's), twelve
  of the eighteen checks fail. Its owner confirmed on a phone, in
  that site, that a stop survives a reload and replays from its
  start; nobody has reloaded this template's tour on a device.
  Pinned with it to `wwwad-walk` `6ef3ccb`, in which a touch
  numbered below zero is a touch like any other (`CHANGES.md`, the
  same entry): the published-page test's touch run checks it, and
  failed on the library as it was. The whole suite passes (exit 0)
  on both new pins, each installed copy compared with its
  repository and found the same. Not tried on an iPhone here; the
  same cure in a swimming site of the keeper's was, and held.
  **The steps for an existing site no longer ask for a tour of
  the place** (1 January 2027). They said to make the tour's list
  "your own place's", and the palace, the street and Nerathis
  each got a tour of its landmarks from them. Giles asked whether
  every site was meant to have one "as some kind of ritual": no.
  A site takes the means and the way of working, and two stops
  for the tests; tours are made when there is something to show.
  The Interstice took the steps as they then read, by its own
  agent, the first site to do so that this template's keeper
  does not keep: "taken in order they worked the first time", and
  its three notes on them are in steps 1, 2 and 5 (a copy with
  no `leftovers.mjs`, a place with a second clock, and what the
  test hooks may be called).
- The tests' turns are fair (2 January 2027): pinned to
  `wwwad-core` `3b745ca`, in which whoever has waited longest
  goes next. With five sites updated at once that day, a site
  with the turn had kept it for its whole suite and another had
  waited 48 minutes. Nothing here changed but the pin, a
  paragraph in `AGENTS.md` and an entry in `CHANGES.md`. `npm
  test` passes on that pin (exit 0), run alone.
- One site's browser tests at a time (1 January 2027): pinned to
  `wwwad-core` `47b8c79`, in which the first browser a test process
  starts waits for its turn on the machine. Asked for by the
  Interstice's agent, whose tests had met another site's. Nothing
  here changed but the pin, a paragraph in `AGENTS.md` and an entry
  in `CHANGES.md`. Seen to work between two of the keeper's sites:
  one's picture test waited for the other's, said whose, and went
  on when it ended.
- Hainmoor took the tours the same day, by its own agent, and
  found nothing wrong in the steps and two things missing: that
  sound which goes by a clock a stop can set has to be told of
  the jump (its horn and drums), and that a site sent for named
  entries may have others unread below them, which the top of
  `CHANGES.md` now says.
- **The instructions were twice as long as one agent loads** (1
  January 2027). Codex reads the first 32,768 bytes of `AGENTS.md`
  and warns once; this file was 65,000, having grown from 7,500 in
  seventeen days as each feature added its guide to it, and had
  been past the limit since 22 December. Vaporum's agent found it,
  from the warning, in its own copy. `AGENTS.md` is now 20,000
  bytes of rules, commands and the way of showing the owner, with
  seven guides under `docs/` that it lists, and a check in `npm run
  check` that fails past the limit. The hard rules that had been
  inside guides (microphones, what is not private, whose the
  sound's numbers are) were lifted into "Rules". What stays open:
  whether an agent reads a guide it is pointed to as surely as it
  reads what is loaded for it. "Showing the owner" keeps its four
  steps and each point's first sentence in the root file for that
  reason.
- **The voice numbers are the owner's "Tuning"** (2 January
  2027, `wwwad-core` `c8f8e23`). Giles raised that the sound
  menu's "Advanced" section, all of it to do with voices, was on
  show to every visitor, when it is what an owner sets a site up
  with. It is now shown only at `?sound=tune`, and remembers
  nothing. A switch in the site's code, turned on by its agent for
  the setting up, was his first thought and was set aside: voice
  is tuned on the deployed site, and that would be two deploys a
  sitting. The template's part is words: the guide to sound and
  the message for the owner. Sliders for a site's own sounds stay
  the site's to make for a while, as before; whether those should
  go into "Tuning" too is an idea of his held back for now.
- **The build checks what it is built from** (1 January 2027).
  Three deployed sites were found with no server program on disk,
  running from memory: each had been updated with `npm ci` and no
  `uv sync` or restart, on the say-so of a deploy note that called
  a moved pin a change to the page alone. The notes here were
  right, and the short update here never had `npm ci` in it; the
  fault was in what the sites' keeper told their owner. But a rule
  in a guide was not enough to stop it, so `build.mjs` now refuses
  when `node_modules` does not hold the pinned commits and says so
  when the server has no `.venv`: the build is the one step every
  update runs. Built in Amagasa Street by its new keeper and taken
  from there. Tried by hand in four cases in the palace; no test
  does it. A fifth was missed, and found by Tallowwick's keeper
  on 2 January 2027: with nothing installed at all, the build
  stopped with Node's own error before the check ran, because
  the shared code was loaded by an `import` at the top of the
  file. That line is now under the check (`CHANGES.md` has it).
  Tried here that day: the page is the same byte for byte, and
  `build.mjs` with `package.json` alone in an empty folder names
  each pin and says to run `npm ci`.
- Tallowwick took them last, by another model in another
  harness, and every site now has them. Its owner caught what
  the steps had not said: a stop with no time puts the view back
  and starts nothing again. The template's own first two stops
  have none and are left so, since nothing in their views moves
  but the portal's glow far off; the words now say when a stop
  wants one.
- An avatar's head tips too (31 December 2026), and the visitor's
  own avatar in the You panel's frame is seen level whichever way
  they are looking: the shared code's doing both, with nothing
  changed here but the pin. `npm test` passes on that core. The head
  was tried by a person in another site that day; the frame was seen
  only in pictures, here (`shots/avatars_you_panel_looking_up.jpg`)
  and there.
- Nothing here has been tried on a real phone or a real graphics card
  by the template's authors beyond one test deployment.

## Decisions

Write down choices that someone might otherwise undo by accident: why a
wall is where it is, why a place is left out of the menu.

- The portal's place is left out of the Places menu so that portals are
  found by walking.
- The portal leads to the Interstice, and not to any one other site
  (19 December 2026; until then it led to Amagasa Street). A site
  joined to the Interstice is joined to all the rest, and its doorways
  are made to be added to; a portal to one site asks that site's owner
  to build a way back for every newcomer.
- The portal asks the Interstice for `concourse`, its first place, by
  name. A template cannot ask for a doorway of its own there, because
  it has none until the site made from it asks for one (`README.md`,
  "Portals").
- The doorway's light shows as a rim round its picture, and is all
  there is until the picture has come: a visitor on a slow connection
  is in the courtyard at once, and the doorway reads as a way out
  either way.
