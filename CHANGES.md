# What has changed in the template

A site made from this template is a copy: it does not follow the
template afterwards. This file says what changed and when, newest
first, so that the builder of an earlier copy can see what they are
missing and whether it matters to them. Your own copy has this file as
it stood when you made it, so its top entry says how new your copy
is; the template's current one is at
https://github.com/gpjt/wwwad-site-template/blob/main/CHANGES.md.
A copy with no `CHANGES.md` was made before 18 December 2026.

**Read every entry above the newest one your copy has taken, not
only the ones you were sent for.** Someone who asks you to take a
change will name its entries, and there may be others between those
and where your copy stands. An entry that is this repository's own
files reaches you by no pin: if you leave one for later, say so in
your site's notes, so that its owner knows.

Most of what changes reaches a site through the two shared libraries,
by moving its pins (`README.md`, "What is here", has the command) and
running `npm test`. The rest is this repository's own files, and for
those you read the entry and take what you want by hand: `src/`,
`place.json`, `static/` and the tests of your place are yours, and
nothing here replaces them.

## 2 January 2027, last: the tests' turns go to whoever has waited longest

**In the shared library** (`wwwad-core` `3b745ca`): its test tools
alone. Since 1 January a site's browser tests wait for another
site's on the same machine. They waited in no order: a waiting
test asked again every two seconds or so, and a test just begun
asked at once. Your `npm test` is a chain of commands, each
starting a moment after the last lets go, so a site that had the
turn kept it for its whole suite. On 2 January, with five sites
updated at once, one waited 48 minutes for its first browser and a
nine-minute suite took 84.

Now a waiting test is told how many are ahead of it, prints that
every thirty seconds ("... 30 s so far, and 2 more ahead of this
one"), and goes when those have gone. Each command of a suite
waits afresh, so several sites' suites run a command each in
rotation. Nothing is kept on disk, and a test that is killed
leaves nothing behind, as before. `docs/TESTING.md` in the shared
library has it.

**In the template's own files:** the paragraph under "Run browser
tests one at a time" in `AGENTS.md` says that a wait is not a
hang.

**What to do in a copy:** nothing now. It is not worth an update
by itself: nothing a visitor meets changes. Move the pin with
whatever you next take, and take the paragraph into your own
instructions. A site on an older pin still takes turns with the
rest, and tends to go after those on this one. When every site is
updated at once again, each moves its pin before it runs its
tests, so that update is the first to be fair.

Found, measured and explained by the keepers of Tallowwick,
Vaporum, Hainmoor and the Interstice.

## 2 January 2027, later: the build's check runs before anything is loaded

**In the template's own files:** `build.mjs`, one line moved. The
check of 1 January (below) was written under an `import` of the
shared library, and an `import` at the top of a file is run before
anything else in it. So in a copy with nothing installed the build
stopped with Node's own `ERR_MODULE_NOT_FOUND`, and the check's
words, which say what to run, never came. A copy with the wrong
shared code installed was refused as meant. Now the line is under
the check, as

```js
const { default: staticFiles } = await import('wwwad-core/scripts/static.cjs');
```

**What to do in a copy that has the check:** take the `import` of
`wwwad-core/scripts/static.cjs` from the top of your `build.mjs`
and put the line above after the check's closing brace. Then `npm
run build`: the page should be the same, byte for byte. To see it
work, copy `build.mjs` and `package.json` alone into an empty
folder and run `node build.mjs` there: it should name each pin and
say "Run `npm ci`". No pin moves and nothing a visitor meets
changes, so it needs no deploy of its own.

Found by Tallowwick's keeper, who tried the check where nothing
was installed.

## 2 January 2027: the voice numbers are the owner's "Tuning", shown only at `?sound=tune`

**In the shared library** (`wwwad-core` `c8f8e23`): until now the
sound menu had a section, "Advanced", for everyone who had joined
in: the voice code's numbers (how far round a voice is heard, and
the place's echo), "Copy settings as JSON", and a line about the
nearest voice. Those are how an owner sets a site up by ear, and
no visitor's preference. Now:

- The section is called **"Tuning"**, and is **shown only when the
  page's address asks for it with `?sound=tune`**. It need not be
  the end of the address: it works among a site's own
  (`?sound=tune&radio=1`) and before a `#arrive=...` (corrected
  here after Vaporum's keeper tried it). At the plain address the
  menu holds the sliders for how loud things are, and their reset.
- **No browser remembers the numbers under "Tuning".** They last
  until the page is closed or loaded again. What a browser held
  from before is dropped when it next loads the page, so a
  visitor who once moved them hears the site's own from then on.
  The loudspeaker and the sliders for how loud are remembered as
  before.
- "Reset advanced" is "Reset tuning" (`data-key="resetTuning"`).
- Nothing is built or deployed to show the section or to hide it:
  the owner opens the address. Signing in comes back to the
  site's plain address, so **they sign in and join in first, and
  then open the address with `?sound=tune`**.

**In the template's own files:** `docs/SOUND.md` and the comment
over `SOUND_SETTINGS` in `src/85-sound.js` say the above, and the
message for the owner in `docs/SOUND.md`, "Say, in the same
message, how their settings get back to you", gives them the
address and tells them to copy before they leave the page.

**What to do in a copy that has voice:**

1. Move the pin to `wwwad-core` `c8f8e23`, `npm ci`, `uv sync`.
   `package.json` changes, so when it is deployed it is the whole
   update.
2. Search your tests for `details`, `resetAdvanced`, `Advanced`
   and `tune: {}`. A test that opened "Advanced" must now open the
   page at `?sound=tune` for whoever uses that section, after they
   have joined in (signing in loses the address), and `kept` no
   longer has a `tune` in it. Core's own `test/voice.test.cjs`
   shows both.
3. Search your code, your instructions and your notes for
   "Advanced" and "Reset advanced", and take the new words from
   `docs/SOUND.md`. If your instructions tell the owner how to
   send you their settings, they must now give the address.
4. `npm test`.
5. Tell the owner, once it is deployed: the tuning controls are at
   the site's address with `?sound=tune` on the end, and if they
   ever moved one, their browser has gone back to the site's own
   numbers. Sliders of your own making, for the site's own sounds,
   are untouched by this.

A site with no voice has nothing to do but move the pin when it
next moves it.

**In `AGENTS.md`, for every copy, voice or none:** one new rule,
under "Every command the owner must run goes in a command block".
The commands to deploy, and what to try after them, are given only
once what they deploy is pushed: the agent asks whether to commit
and push in a message with no deploy command in it, and gives the
commands in the message that reports the push. An owner handed
both at once can miss the question under the commands, run them,
and deploy what was pushed before. Take the rule into your own
instructions file.

## 1 January 2027, at the day's end: the build checks what it is built from

**Check this first, if your site is on a machine of your own**
(`docs/DEPLOY.md`), with your site's name in place of `courtyard`:

```
ls -l /opt/courtyard/node_modules/wwwad-core/server/.venv/bin/wwwad-server
```

If it says there is no such file, your server is running from
memory and will not start again after a restart, a crash or a
reboot. Run the whole of "Updating" in `docs/DEPLOY.md`, and check
for the file again before the restart. Three sites were found so on
1 January 2027, one within a day of the update that did it and two
after several days.

**How it happens.** `npm ci` empties `node_modules`, and the shared
library keeps its server's environment in there. An update that
moved a pin was taken for a change to the page alone ("the pin
brings only a test tool"), and was put out with `npm ci`, so that
the page would be built from the new shared code, and no `uv sync`
or restart after it. The site went on working, and nothing showed
it.

**In the template's own files:** `build.mjs`, two blocks, each under
its own comment. Before anything is written, the build compares each
dependency that `package.json` pins to a commit with what npm says
it installed (`node_modules/.package-lock.json`), and refuses if
they differ. After building, it prints a `NOTE` if the server has no
`.venv`; it does not fail, since a fresh copy has none until `npm
run serve` or a test makes one. `docs/DEPLOY.md`, "Updating", says
which update to use by one test alone: are `package.json` or
`place.json` touched?

**What to do in a copy.** Take the two blocks into your own
`build.mjs`: the first goes after `root` is set and before anything
is read from `node_modules`, the second at the very end. Take the
new words in "Updating". Then try it: `npm run build` should build
as before, and the page should be the same, byte for byte, as
without the blocks. Nothing a visitor meets changes, and no pin
moves. What the check prints names both guides to putting a site
up; a copy that has one of them should name that one.

The guard is from Amagasa Street, whose new keeper found the fault
on its first day and built it.

## 1 January 2027, last: `AGENTS.md` cut to a third, with guides beside it

**Check this first, whatever agent you use: how big is your own
`AGENTS.md`?**

```
wc -c AGENTS.md
```

One coding agent (Codex) loads only the first 32,768 bytes of a
project's instructions. It says so in a warning as it starts, and
then works on as if the rest were not there. This template's file
passed that size on 22 December 2026, when voice went in, and was
65,000 bytes by 1 January: for an agent with that limit, everything
after the middle of "Figures of a visitor's own" was out of reach,
the rules about microphones and the guide to putting a site on the
web among it. A site begun from the template since 22 December
began with a file already too long. Found by a site's agent when
the warning was noticed, ten days on.

**In the template's own files.** `AGENTS.md` is 20,000 bytes: the
rules, the commands, "Showing the owner" in short, and how the code
is laid out. What it held besides is in guides under `docs/`, word
for word but for the cross-references, and the file lists them
under "Read the guide before you work on these":

| Was in `AGENTS.md` | Is now |
|---|---|
| "Showing the owner", in full | `docs/SHOWING.md` (the four steps and each point's first sentence stay in `AGENTS.md`) |
| "Commands": recording a route, the shot tool, drawing visitors | `docs/TESTS.md` |
| "Figures of a visitor's own" | `docs/FIGURES.md` |
| "Pictures, models and sounds" | `docs/FILES.md` |
| "Sound" and "Voice" | `docs/SOUND.md` |
| "Helping the owner put the site on the web" | `docs/PUBLISHING.md` |
| "Things that are easy to get wrong" | `docs/BUILDING.md` |

**Older entries below name those sections as parts of `AGENTS.md`**,
as they were when each was written: read them by this table.

Three rules that lived in the guides are in "Rules" now, so that no
agent can be without them: only the visitor turns their microphone
on, and nothing it picks up is kept; tell no visitor that something
is private when it is not; and you cannot hear, so the numbers for
sound are the owner's. A fourth is new: "Keep this file short".
`agents-size.mjs`, new, is part of `npm run check`: it fails when
`AGENTS.md` is past 32,768 bytes, and says so when it is past
26,000.

**What to do in a copy.**

1. Take `agents-size.mjs`, and add `&& node agents-size.mjs` to the
   end of `check` in `package.json`. Run `npm run check`.
   The script reads `AGENTS.md` by name. If your instructions are
   in a file of another name (`CLAUDE.md`, say), put that name in
   the script, in its one `new URL(...)` and its words; or leave
   the script out and keep the file short by hand, and say in
   your notes which you did. The limit is that of one agent
   reading `AGENTS.md`: whatever reads your file may have
   another. (Added 2 January 2027: Hainmoor's keeper found the
   entry had no word for such a copy.)
2. If it fails or warns, split your file as this one is split. Your
   file is your own by now, so do not copy this one over it: move
   each long section to a file under `docs/` (take the template's
   guide where you have not changed the section, and your own words
   where you have), leave one line for it in a list near the top,
   and keep every rule in the root file. Take the four rules above.
3. Read the whole of your file once it is short, as an agent
   arriving would: what it has never seen is as likely to be your
   own later additions as the template's.
4. If your agent is one that had the limit, tell the owner which
   parts it had been working without, and look again at anything
   built in that time that those parts bear on: the microphone, what
   is in `static/`, what a visitor is told is private.

Nothing a visitor meets changes, and no pin moves.

## 1 January 2027, later: one site's browser tests at a time

A machine may have several sites being worked on at once, each by an
agent that knows nothing of the others, and a browser that draws
without a graphics card takes most of a machine: two sites' tests at
once were making each other slow, and some time out. An agent asked
for a lock, and the shared tools now have one.

**In the shared library** (`wwwad-core` at the commit in
`package.json` here): the first browser a test process starts waits
for its turn, and keeps it until the process ends. A second site's
tests print whose tests they are waiting for, and go on when those
end. It is per machine, it is never left behind by a test that was
killed, and it never stops a test from running (core's
`docs/TESTING.md`, "The tools", has how it works, and
`WWWAD_TEST_LOCK=off`).

**What to do in a copy.** Move the pin; nothing is by hand. A test
of your own has its turn if it starts its browser with `launch()`
from core's `browser.cjs`, as the template's do. Search your own
tests for `chromium.launch`: one that starts its browser itself
takes no turn and is waited for by nobody (a copy found its test of
its own sound was the one such).

```
npm install "git+https://github.com/gpjt/wwwad-core.git#47b8c793fad51ed40a48b3617f858395a6d3c5c3628eccbbe525e9de8268bcb4"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

A suite that has to wait takes longer: if you run yours under a time
limit, allow for another site's.

## 1 January 2027: a tour's tests open a real address; a touch numbered below zero

The site whose way of working the tours came from took the entry
below, keeping its own tours, and its agent reported three things.
Two are warnings, now written into that entry's steps. The third
was a hole in this template's own tests: they opened a tour by a
test setting that stood in for the page's address, so a broken
address would have passed.

**In the shared library** (`wwwad-core` at the commit in
`package.json` here): a spec for the shot tool may give `"address"`,
what follows the page's name in the address it is opened at
(`"?tour=courtyard.portal"`), and an entry `{ "reload": true }` among
its expressions loads the page again at whatever its address is by
then.

**In the walking library** (`wwwad-walk` at the commit in
`package.json` here): a touch whose number is below zero is a touch
like any other. The library kept the browser's number for the touch
on the joystick and for the one that looks, and took a number below
zero as no touch; an iPhone's numbers are reported to be large and
sometimes negative, and there a second thumb on one side took over
from the first. (A place with swimming code of its own, which asked
the same question where it mattered more, showed the stick on two
iPhones and did not move: cured, and confirmed on one of them.)
`npm run test:page` checks it. Nothing in a site's files changes
for it: move the pin.

**In the template's own files:**

- `src/70-tour.js`: the test setting `tour` is gone. A tour is
  opened by the page's address and by nothing else.
- `test/tour.json` and `test/tour-phone.json`: each opens the page
  at a real address. The first also walks away from a stop, loads
  the page again, and checks that it opens at that stop, from its
  start, as near as the stop brings the view, with the rest of the
  address kept.
- `AGENTS.md`: the command under "Look at every stop yourself" gives
  `"address"`.

**What to do in any copy.** Move both pins, and run `npm test`:

```
npm install "git+https://github.com/gpjt/wwwad-core.git#47b8c793fad51ed40a48b3617f858395a6d3c5c3628eccbbe525e9de8268bcb4"
npm install "git+https://github.com/gpjt/wwwad-walk.git#6ef3ccb8180cf0c23b585021e1c8cdabb97d64751a6d4c0e1a8debc51b400fac"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

**In a copy that took the entry below before this one**, then, by
hand:

1. In `src/70-tour.js`, take the template's `const tour`, which
   reads the address alone, and the comment above it.
2. In the two specs, and in any spec or command of your own that
   opens a tour, put `"address":"?tour=courtyard"` where
   `"cfg":{"manual":true,"tour":"courtyard"}` was (`manual` is what
   the shot tool sets when a spec gives no `cfg`).
3. Take the three checks round `{"reload":true}` in
   `test/tour.json`, with your own stop in them.
4. Run `npm run test:tour`.

**If your site has tours of its own and kept them**, test one the
same way: open it by a real address, step on, load the page again,
and check the list, the view and anything that replays.

## 31 December 2026, last: tours for the owner to look at

The site made from this template that got furthest did so by a way of
working its agent and owner fell into: every proposal came back as
links to views of it, which the owner opened on a phone, and nothing
was built in for good until they had looked. Its agent wrote up what
made that quick, and this is that, made the template's own. Three
faults in the tools that the same agent reported are cured with it.
That agent then read a first version, and a second, and said what
each lacked, which is in here too.

**In the shared library** (`wwwad-core` at the commit in
`package.json` here): the shot tool counts an error on the page's
console as a problem. three.js reports a shader that will not compile
there and then draws the scene without it, so a picture with a hole
in it was passing. **A site whose shots print such an error now fails
them**: that is the cure, and the error is the thing to fix. Not
every line that says `console.error` is counted: a slow graphics
card, and a file or a connection that did not come, are no fault of
the page's (`HARMLESS` in core's `test/tools/browser.cjs`). So a
test of a missing picture, or a shot with no server, prints such a
line and still ends with no problems, and is right to.

**In the template's own files:**

- `src/70-tour.js`, new: tours. A list of stops, each a row (a name,
  a few words, where to stand, which way to look, and optionally a
  second framing for an upright screen, a time for the page's clock,
  how much nearer the view is brought, and which floor).
  `?tour=courtyard` in the page's address opens the page at the
  first, alone, with no connection for presence, chat or voice, and
  with a bar to step through them. Whatever else is in the address
  is kept as the stops change, and by the way out. The template's
  own tour has four stops.
- `src/page.html`: the bar (`#tour`) and its styles.
- `src/80-visitors.js`: no server is connected to while a tour is
  open (the `url` line).
- `src/90-walk.js`: `tourBegin()` once the place is made. In the
  tests' `view`: a shot may name a stop of a tour (`"tour":
  "courtyard.portal"`), and if that tour is open its bar and the
  address go to the stop as well; any shot may give a time (`"t"`),
  which only a free camera's could before, or `"after"`, seconds
  later than a stop's own time; and any may bring the view nearer
  (`"zoom"`). Two things for the tests to read: `__dbg.clock` and
  `__dbg.zoom`.
- `test/tour.json` and `test/tour-phone.json`, and `npm run
  test:tour` in `package.json`, which is part of `npm test`.
- `leftovers.mjs`: a file under `static/` named in the middle of a
  web address is no longer looked for here; and when it cannot run
  git it says that nothing was checked and exits 1.
- `README.md`: "Looking at work as it is made", for the owner: how
  the working copy is served to a phone.
- `AGENTS.md`: a rule, "Make it easy for the owner to look too", and
  a section, "Showing the owner": the way of working, settling on the
  first day how the owner will see work in progress, deciding where
  the owner will stand as you decide what to build, what goes in a
  tour, what the message that carries the links says, switches and
  sliders for a choice, and one question at a time.

**What to do in a copy.** Move the pin for the shot tool's cure, and
run `npm test`; if a shot now fails on an error in the console, that
error was there before and is worth curing. (The commit is the
newest, which the two specs in step 6 need; this entry was first
written for `0c841be`.)

```
npm install "git+https://github.com/gpjt/wwwad-core.git#47b8c793fad51ed40a48b3617f858395a6d3c5c3628eccbbe525e9de8268bcb4"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

The rest is by hand, and worth it for any site whose owner looks at
work as it is made. **What you are taking is the means to show the
owner something, and the way of working in `AGENTS.md`. Your site
does not need a tour of itself**: a tour is made when there is
something to show, and taken out if the trial is dropped. **If your
site already has a way of its own to open at a view alone** (a
preview, a survey), keep it: its links are in your notes and your
owner's messages, and they should go on working. Take from here
only what it lacks.

1. Take `leftovers.mjs` whole, if your copy has one. (A copy made
   before that file can do without: most of what it lists is what
   a new copy has left over from the template.)
2. Take `src/70-tour.js`. Its list is the courtyard's: put in its
   place two stops of your own and no more, where a visitor arrives
   and one other view that you know to be good, so that the tests
   have something to step between. If your page's clock is not
   called `clock`, change the file to match. **If anything in your
   place goes by another clock** (the time of day, say, so that all
   visitors see it together), give a stop a way to set that one
   too, on arriving and when its name is pressed, or a tour cannot
   show the thing twice. **Sound that goes by such a clock has to
   be told that the clock jumped**: code that waits for the clock
   to pass a moment will, when it is put back, play what ends the
   thing and then keep silent until the clock is where it had been.
3. Take the `#tour` element and its styles from `src/page.html`.
4. In `src/80-visitors.js`, begin the `url` line with `tour ? null :`.
5. In `src/90-walk.js`, call `tourBegin()` where the template does.
   In the tests' `view`, do not take the template's whole: yours has
   likely grown things of its own. Add to yours the line that looks
   up `s.tour`, the line for `s.after`, the one that sets the clock
   from `s.t` for every kind of shot, and the one that sets
   `camera.zoom`. **Before you add that last line, find what else in
   your code sets the camera during a frame** (a stop's own framing,
   a camera that follows something, a last pass of your own over
   the picture): put after them, the line puts the zoom back to 1
   and says nothing. Then take a view that is brought nearer and an
   ordinary one after it, and check both. The clock's line uses
   `step`, which the template declares just above it (`const step =
   0.016`) and passes to both walking kinds' `update(step)` in place
   of the number: take that too. Add `clock` and `zoom` to what
   `__dbg` gives: the tests below read both. No shared tool reads
   either, only your own two specs, so if `clock` already means
   something else in your tests, call these what you like.
6. Take the two specs in `test/`, change what they expect to your
   two stops, and add `test:tour` to `package.json`, both as a
   script of its own and at the end of `test`. Where a check leans
   on a stop's own time or zoom, which yours need not have, give
   the time or the zoom in a shot that names the stop
   (`__dbg.view({ tour: 'yard.gate', zoom: 2 })`) and check that the
   view after it is back at 1.
7. Take the rule and the section from `AGENTS.md`, and "Looking at
   work as it is made" from `README.md`, and ask the owner how they
   want to look at work in progress.
8. Run `npm test` again, and look at the pictures `test:tour` leaves
   in `shots/`.

Found when the first site took these steps, one whose files are not
named as the template's are:

- **The tour's file must come before the file that starts the
  visitors code**, in the order the files are joined: that file
  reads `tour` as the page loads, to connect to nothing. Number it
  to suit (it was `82-tour.js` there, before `85-visitors.js`).
- The bar's styles use the template's names for its colours
  (`--accent`, `--dim`): change them to your page's.
- If your `npm run shot` does not build the page first, say so
  beside the command in your instructions, and keep `node build.mjs`
  at the front of `test:tour`.
- The section in `AGENTS.md` names the courtyard's stops and points
  at the template's "Sound": put your own in, and an example message
  about something in your own place.

Found when a site with tours of its own took these steps, keeping
its own (1 January 2027):

- **The line that sets `camera.zoom`** would have undone a zoom its
  own stops and its following camera had set: step 5 now says to
  look first.
- **Keep the link your tours are entered by.** Here an address
  names the tour and then the stop (`?tour=courtyard.portal`), so
  two tours may each have a stop of one name. If yours are entered
  another way, add the stop to that and keep the rest: an address
  that named the stop alone could open another list's stop of the
  same name when the page is loaded again, and every link you have
  already sent must go on working.
- **Test a real address**, opened and loaded again, and not a test
  setting that names the tour: the entry above.
- **If a stop of yours replays several things together**, or leaves
  some on ordinary time, do not take a blanket reset of the clock
  or the camera from here in its place. Test one of your own
  replays, with whatever moves along with it.

Found when a third site took them, the same day:

- **Whatever your page works out from the camera's field of view
  must take its zoom too.** That site sizes its rain's drops by a
  number worked out where the page is resized; in a view brought
  twice as near they would have been drawn half the size they
  should be. The number takes the zoom there now, and its tour
  sets a zoom through that function and not on the camera alone.
  Take a picture of a view brought nearer and look at what is
  small in it.
- **A place in the Places menu is where a visitor is put, and
  often no view of the thing.** A fourth site, one that is swum,
  took its first six stops from its Places: three were wrong (nose
  to a wall, the foot of a tower labelled as its inside, a look
  down at sand), and only the pictures showed it. Choose each
  stop as a view, and look at it.
- **A fifth site, whose place already went by the time of day**,
  found the three things now said in steps 1, 2 and 5. It also
  has one floor over another everywhere, and found that nearly
  every stop of such a place needs `under`, and that a stop's
  other framing (`tall`) is on the stop's own floor.
- **A sixth site, where drums and a horn go by the time of day**,
  found what step 2 now says of sound: with the clock put back in
  the middle of the thing, the horn that ends it would have blown
  and the drums kept silent. It was also sent for the three
  newest entries here and found a fourth, older and unread,
  between those and where it stood: the top of this file now says
  to read them all.
- **A seventh site, a town with hens, lutes and a clock**, was
  caught by its owner: a stop with no time put the view back
  while the hens and the music carried on, and only the stop that
  had a time had been tried. `AGENTS.md` and the top of
  `src/70-tour.js` now say to give every stop where something
  moves or sounds a time, and to press each name with the sound
  on. Its other points are in as well: what the shot tool does
  not count, what a stop's name that is not there opens, a
  phone's shot that is a touch screen too, and a test that starts
  its own browser.
- **Nobody needs a tour of their whole place.** Step 2 said to
  make the tour's list "your own place's", and three sites in a
  row each made six or eight stops of their landmarks. Their
  owner asked whether that was a ritual. It was: the steps now ask
  for two stops, for the tests.
- The reload in `test/tour.json` keeps `#kept` in the address and
  not `#position=on`, which it had for a day: loaded again with
  that, the page shows where the visitor stands, over every
  picture the spec then takes.

## 31 December 2026, later: an avatar's head tips, and its frame

A visitor wearing a figure of their own (an avatar) looked up at
someone, and its head did not move: nobody could see where they
looked. It tips now, as the site's own figures do.

And the same visitor, a cat looking up at a person, opened the You
panel and saw the cat's belly: the figure in the frame is stood along
the line of the view, and stood upright there. A figure from a file
is now turned to be seen level whichever way its wearer is looking
(core's `docs/AVATARS.md`, "Seeing yourself", "Seen level"). Only
that one figure is turned, and nothing in a site's files changes for
it. The site's own figure in the frame is not turned yet.
`npm run test:avatar` checks it and leaves
`shots/avatars_you_panel_looking_up.jpg` to look at.

**In the shared library** (`wwwad-core` at the commit in
`package.json` here,
`407838b7eaaa5121120643106f4a1bdb7944f1b174b702dd691cb2c34595a440`):
a figure's head is the bone its file's `eyes` hang from, and the
shared code tips that bone by its wearer's look, 34 degrees at most.
Core's `docs/AVATARS.md`, "A head that tips", has all of it.

**Nothing in the template's own files changed**, and nothing in a
site's does: the visitors code hands each wearer's look to their
figure before your `draw` is called, and the points `step` gives
back are already tipped.

**What to do in a copy.** Only a site that takes avatars
(`"avatars": true` in `place.json`) gains anything. Move the pin and
run the tests; the server and the page change together, so deploy
both and restart the server:

```
npm install "git+https://github.com/gpjt/wwwad-core.git#407838b7eaaa5121120643106f4a1bdb7944f1b174b702dd691cb2c34595a440"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

Two things to tell an owner who tries it:

- **A figure tips only if its file hangs its `eyes` from a head
  bone.** One with no `eyes`, or with eyes that hang from nothing,
  stands as before, and the checker says so
  (`uv run --project node_modules/wwwad-core/server python -m
  wwwad_server.avatar FILE.glb`).
- **A browser that fetched a figure before this keeps the old form
  for a year**, and in that browser the figure does not tip. A
  private window shows it; so does clearing the site's cached files.

## 31 December 2026: a figure's head tips with its visitor's view

People read each other's gaze. The template's page has always sent
how far up or down its visitor looks, and its figure showed none of
it: everyone stared level. Tried by people in the sites made from it
and beside it, that was noticed at once.

**In the template's own files** (nothing changed in either shared
library, and no pin moves):

- `src/80-visitors.js`: the head and its visor tip about the neck as
  far as the visitor looks (`headAt`, with `NECK` and `NECK_MOST` at
  the top), up to 34 degrees either way. The visitor's own figure in
  the You panel's frame goes through the same line. The two meshes
  have names, for the test.
- `test/gaze.cjs`, and `npm run test:gaze` in `package.json`, which
  is part of `npm test`: two visitors against the real server. One
  looks up, down past the limit, and level; the other's page must be
  told, and must tip the head as far about a neck that stays put. It
  leaves `shots/gaze_up.jpg`, `gaze_down.jpg` and `gaze_level.jpg`.
- `AGENTS.md`, under "Figures of a visitor's own": "Show where each
  visitor is looking", with what makes it show.

**What to do in a copy.** Nothing has to move, and a site that
already shows the look is done.

1. See whether your page sends the look: the fifth number of `me`
   where you call `wwwadVisitors` (`P.pitch`). A copy of the template
   does. A site made before the template, or one that wrote its own
   line, may send four numbers, and then every `v.pitch` is 0.
2. See whether your figures show it. Stand two visitors facing each
   other, have one look up and down, and look from the side too.
3. If they do not: in whatever draws a figure, turn the head (or
   what stands for one) about the neck by `v.pitch`, kept within
   what a neck does. The `headAt` lines here are a dozen and can be
   taken as they are by a site whose head is a mesh of its own. Give
   the head a front if it has none.
4. Take `test/gaze.cjs` and its line in `package.json`. Its first
   half holds for any site. Its second reads this template's own
   meshes: its top says what to change for yours.

A figure of a visitor's own (an avatar) is the shared code's to
tip, and did not when this was written: the entry above has it.

## 30 December 2026, later still: a link to a privacy page

A site that strangers can sign in to holds their email addresses in
its log, and nothing told a visitor so. A site can now show a
"Privacy" link in the row of buttons at the foot of its page, leading
to a page of the owner's.

**In the shared library** (`wwwad-core` at the commit in
`package.json` here,
`0ff39b763c2de7403f9530f433edf911d8a43fbce4be74aa46270398b0e0d345`):
an option to the visitors code, `privacy`, the address of the site's
privacy page. The link is last in the row of buttons, for a watcher
(beside "Sign in with Google") and for someone who has joined in
(after Chat, the count of watchers and You) alike, and opens in a tab
of its own. Like the buttons, it makes way while the panel or the box
for typing chat is open. With no address there is no link. (For an
hour that day the link went when a visitor joined in, at core
`149a785`; pin the commit above, not that one.) And a guide,
`docs/PRIVACY.md`: what the shared code keeps, logs, stores in a
browser and sends to anyone, for a privacy page to be written from,
and what is the owner's own to find out.

**In the template's own files:** `src/80-visitors.js` has a constant,
`PRIVACY`, empty, handed to the visitors code; `AGENTS.md`, "Helping
the owner put the site on the web", has what to tell an owner who
opens their site to everyone. Nothing in the tests.

**What to do in a copy.** Move the pin and run `npm test`: nothing
changes until an address is given. Then, where the site calls
`wwwadVisitors({ ... })`, add one line:

```js
  privacy: 'https://example.org/privacy.html',     // the address of this site's privacy page
```

Build, and look at the foot of the page on a phone's width too,
twice. As a visitor who has not signed in: "Privacy" should stand
beside "Sign in with Google". And as one who has joined in, with a
second window watching so that the count shows: Chat, "1 watcher",
You and "Privacy" should fit on one row. That second look is the one
that can go wrong, in a site whose own buttons are wide. A site with
buttons of its own class may want a rule for `.wwwad-privacy`; the
link takes its colours from `--wwwad-panel` and `--wwwad-dim` until
then. **Whether a site has a privacy page is its owner's choice.**
Tell them what `AGENTS.md` says to, and do not insist.

```
npm install "git+https://github.com/gpjt/wwwad-core.git#0ff39b763c2de7403f9530f433edf911d8a43fbce4be74aa46270398b0e0d345"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

## 30 December 2026, later: a site open to everyone

Until now a site's list of emails was of those who may join in, and
nobody else could. A site's owner may now turn that round: a list
of those kept out, and anyone else with a Google account may join
in.

**In the shared library** (`wwwad-core` at the commit in
`package.json` here,
`55b4e5f5660ba9318c991cd73321fce14f0b316d8e533161c8a7ff745c6e9545`):
a second setting, `WWWAD_BLOCKED_EMAILS`, which a site has in place
of `WWWAD_ALLOWED_EMAILS`; a server that will not start with both
or with neither; the address behind a name in the server's log on
each arrival, so that the owner can tell whom to keep out; and one
wording for whoever is turned away, "That Google account may not
join in here, so you are still watching."

**In the template's own files:** the two deploy guides say how to
open a site (`docs/DEPLOY.md`, "Installing", step 3;
`docs/PYTHONANYWHERE.md`, part 8, step 3). Nothing in `src/` or the
tests.

**What to do in a copy.** Move the pin and run `npm test`. **A site
goes on as it was**, with its list of those who may join in: nothing
opens by itself. Then tell the owner, and leave the choice to them:
it is theirs, not yours.

- Opening the site is one empty file and one line of its settings
  changed, on the machine it runs on, after the site is updated
  there. An older server given the new setting does not start.
- A stranger can then do whatever a friend can: be seen, chat,
  speak, and send a figure of their own if the site takes them.
- The list is all the moderation there is, and a low fence: someone
  kept out can make another Google account. wwwad-core's
  `docs/SIGN-IN-SETUP.md`, "Keeping someone out of an open site",
  has how.
- The server's log of an open site holds strangers' addresses.

```
npm install "git+https://github.com/gpjt/wwwad-core.git#55b4e5f5660ba9318c991cd73321fce14f0b316d8e533161c8a7ff745c6e9545"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

## 30 December 2026: seeing from your figure's eyes

Two visitors talking in the deployed sites on 29 December found
that each seemed to the other to be looking at the ground. People
see at once when a gaze misses them, so this one matters. It had
three causes: someone wearing a cat still saw from a person's
height; in a site whose own figures differ in height by colour,
everyone saw from the same one; and in every site each visitor's
figure is drawn a little larger or smaller than the next one's,
while every view was from the middle height. And a visitor who
changed their name, colour or avatar while speaking had their
microphone turned off.

**This is for every site, avatars or none.**

**In the shared libraries** (`wwwad-core` and `wwwad-walk` at the
commits in `package.json` here,
`01b5c9cadb0ae68588d8c4f2c7032ea5fbc03e1d66a163c6975c895da74f9c70`
and
`59b59ac158db267c77da6b533c76d5cc00af308f4ece719c3f69cb6e8de5953d`):

- **The walking library can be told where the eyes are**:
  `walker.setBody({ eye })`, eased, and never lower than 0.35 m.
- **The shared code tells a site what its own visitor is seen as**,
  each time they come in: `worn(figure, drawn)`. `figure` is the
  avatar they wear, or null for your own figure; `drawn` is how
  your own figure is drawn for them, as everyone else's page draws
  it: `{ s, tall, colour }`. The sizes are the ones every visitor
  has always had (`v.s` and `v.tall`: together from 9 per cent
  shorter to 8 per cent taller), which a visitor's own page did not
  work out until now.
- **Your `dress` is now called for the visitor's own figure too**,
  as for anyone's, with `v.self` true and no `v.el` or `v.person`.
  If it sets `v.s` and `v.tall` itself, `drawn` has what it set.
- **An avatar's eyes**: a file may mark them (a node called `eyes`;
  core's `docs/AVATARS.md`), and one that does not is taken to see
  from nine tenths of its height. The view is held back from the
  eyes wherever a wall is close, and a figure longer than it is
  wide is kept out of walls from nose to tail, so that nobody sees
  half a cat through a thin wall. Where it cannot be (turning round
  in a gap narrower than it is long) its ends are left in the
  walls: nobody is held fast. The body's width, its step and its
  drop are as they were.
- **The microphone stays on across a change of name, colour or
  avatar.** Nothing to do in a site.

**In the template's own files:** `EYES` and the `worn` line in
`src/80-visitors.js`; `body.eye` in `src/90-walk.js`, which is
`EYES` now; and two entries in `AGENTS.md`, "Figures of a visitor's
own".

**What to do in a copy.** Move both pins, `npm ci`, and then:

1. **Find where your own figure's eyes are**, in metres above its
   feet at scale 1, in the code that draws it. Give that a name
   (`EYES`, here) beside the figure, and use it for `body.eye` where
   you call `wwwadWalk`. In the template it was 1.68 against a
   visor at 1.63.
2. **Add the `worn` line** where `src/80-visitors.js` calls
   `wwwadVisitors`. If your figures are all one build, sized by
   `v.s` and `v.tall` as the template's are:

   ```js
   worn: (figure, drawn) => walker.setBody(figure ? { eye: figure.eyes, fore: figure.fore, aft: figure.aft } : { eye: EYES * drawn.s * drawn.tall }),
   ```

   **If the build goes by colour**, or by anything else you work
   out from the visitor, put the height of that build's eyes there
   instead, worked out from `drawn.colour` by the same code your
   drawing uses, so that the two cannot drift apart:

   ```js
   worn: (figure, drawn) => walker.setBody(figure ? { eye: figure.eyes, fore: figure.fore, aft: figure.aft } : { eye: eyesOf(drawn.colour) }),
   ```

   (`walker` is what your `wwwadWalk` call gave back; it is made
   later in the page than this line is read, and that is all right,
   since the line is not run until someone comes in. A site that
   takes no avatars is never handed a `figure`, and the line does
   no harm as it is. If your site moves its visitors by code of its
   own, `figure.eyes` is `[left, up, ahead]` in metres from the
   spot under the figure's middle, and what you do with all of this
   is yours.)
3. **If your figure changes shape as it goes** (a suit put on
   outdoors, a mount), decide where it sees from in each, and call
   `walker.setBody({ eye })` when it changes. `net.drawnAs` is what
   `worn` was last told.
4. Run `npm test`. Your walking routes should pass untouched: they
   check where the body goes, and not how high the view is. Do not
   record them again. If the site takes avatars, `npm run
   test:avatar` now checks both things: that the view moved by as
   much as your own figure is drawn larger or smaller for the
   visitor, and that it drops to the cat's eyes.
5. **Look at it**, with two visitors. Stand them two metres apart
   on level ground, facing each other, each looking level, and take
   a picture from each: the middle of the picture should be at the
   height of the viewer's own eyes, so a taller visitor sees the
   other's eyes a little below the middle and a shorter one a
   little above, and **each should seem to the other to be looking
   at them**. Do it for your tallest and your shortest. If the site
   takes avatars, put on a small figure too (wwwad-core's
   `test/avatars/cat.glb` is one, with its eyes marked) and walk
   your place: up to a wall, through your narrowest doorway, up and
   down your stairs, and under anything low. The view should never
   be inside anything. **If something is cut open that stands out
   from a wall and stops nobody** (a skirting, the base of a
   column), look at your camera's near limit, the third number
   where the camera is made: the template's is 0.1 m, and at 0.25
   m one site's cat saw into the base of a pilaster. Tell the
   owner what you saw and where.
6. Tell the owner: the server and the page change together, so
   update the site as a whole, and a visitor who kept the page open
   across the update should reload it.

```
npm install "git+https://github.com/gpjt/wwwad-core.git#01b5c9cadb0ae68588d8c4f2c7032ea5fbc03e1d66a163c6975c895da74f9c70"
npm install "git+https://github.com/gpjt/wwwad-walk.git#59b59ac158db267c77da6b533c76d5cc00af308f4ece719c3f69cb6e8de5953d"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

## 29 December 2026, last: the arrow keys look

**In the shared libraries** (`wwwad-walk` at the commit in
`package.json` here,
`a6aa1fdcc9d9324ef335edc2c80294e295bc0edba24b71763293ee686ab918e3`;
`wwwad-core` is unchanged):

- **W, A, S and D walk, and the four arrow keys look**, as dragging
  does: left and right turn, up and down tip the view. Until now
  the up and down arrows walked, as W and S do. A visitor asked for
  it and the project's owner agreed. The hint reads "W A S D to
  walk, arrows or drag to look, Shift to hurry".

**In the template's own files:** `README.md` says which keys do
what.

**What to do in a copy:** move the pin of `wwwad-walk`, `npm ci`, and
run `npm test`. This needs nothing of a newer `wwwad-core`, and has
nothing to do with avatars: a copy can take it alone. If your site
says anything of its own about the arrow keys (a help panel, a
README), change it. If your site moves its visitors by code of its
own and not the walking library's, the change is yours to make
there. Tell the owner: nobody walks by the arrows alone any more.

```
npm install "git+https://github.com/gpjt/wwwad-walk.git#a6aa1fdcc9d9324ef335edc2c80294e295bc0edba24b71763293ee686ab918e3"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

## 29 December 2026, later still: joining in with an avatar

The box for joining in is now the You panel: the same avatar row,
the same frame with the visitor's own figure in it, and "Join in"
where the other says "Change". Before this it could only say what
the browser remembered. It took a change to the protocol (the
project's decision 34), all of it in the shared code. Nothing in the
template's own files but the pin and two sentences in `AGENTS.md`.

**In the shared libraries** (`wwwad-core` at the commit in
`package.json` here,
`081245f3389a3fadb7be25245be6d289a71475a374a7db79b54504664c8f36d5`;
`wwwad-walk` is unchanged):

- **The server tells every page that the site takes avatars**, as
  the page connects, and **takes a file from anyone who has signed
  in**, joined in or not. Someone not signed in can still send
  nothing.
- **A figure chosen in the box for joining in** is checked at once,
  shown in the frame, and worn from the moment of joining in. A
  figure the browser remembers and the server has forgotten is sent
  as the box opens.
- **The tick for showing a position** is in the box for joining in
  too, and its second button says "Cancel" there as well.
- **The cursor goes to the name box** only for someone who has
  given no name in this browser. Anyone else has the keys on the
  main button, so that a phone's keyboard does not cover their
  figure.

**What to do in a copy:** move the pin of `wwwad-core`, `npm ci`, and
run `npm test`. **The server and the page go together**: update the
deployed site whole, and restart its server. If your place draws the
visitor's own figure (`self: true`), look at the box for joining in
once: your drawing is now handed that figure before the visitor has
joined in, and must not wait for them to have.

```
npm install "git+https://github.com/gpjt/wwwad-core.git#081245f3389a3fadb7be25245be6d289a71475a374a7db79b54504664c8f36d5"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

## 29 December 2026, later: the You panel on a phone

Three cures in the shared code, from a second trial in the palace
on a phone. Nothing in the template's own files but the pin.

**In the shared libraries** (`wwwad-core` at the commit in
`package.json` here,
`309d04835c43216ef9a0d175d7dc2f430ee99c52b149f95f86189f248fe89d7a`;
`wwwad-walk` is unchanged):

- **The box for an address stays open** when a phone lets go of
  the connection, as it may while the visitor is in another app
  copying one. The You panel no longer blinks out and back then,
  either.
- **The frame round a visitor's own figure keeps above a phone's
  keyboard**, or is left out where the keyboard leaves it no room.
- **Pressing You no longer brings the keyboard up.** The name box
  takes the cursor only for someone joining in.

**What to do in a copy:** move the pin of `wwwad-core`, `npm ci`, and
run `npm test`.

```
npm install "git+https://github.com/gpjt/wwwad-core.git#309d04835c43216ef9a0d175d7dc2f430ee99c52b149f95f86189f248fe89d7a"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

## 29 December 2026: what the first person to wear one found

Giles put a figure on in the palace, the first deployed site with
avatars, on a desktop and a phone. It worked. Four things came of
it.

**In the shared libraries** (`wwwad-core` at the commit in
`package.json` here,
`2aed125570f92cd12e3aca122fc0fb56306948f147dd84663daa921c53b32aac`;
`wwwad-walk` is unchanged):

- **A lost connection no longer shuts the You panel.** On a phone,
  the panel was found shut on coming back from the file chooser,
  and the file not worn. A phone may let go of its connection while
  another app is in front, and that shut the panel and forgot the
  file. Now the panel stays as it is, and a file chosen while the
  connection is down waits for it. (The likely cause, not a proven
  one.)
- **The box for joining in says what will be worn**, where the
  browser remembers a figure: "Your avatar: cat.glb, 722
  triangles", with "Take it off". Until now someone joining in was
  drawn in a remembered figure without a word.
- **The frame round a visitor's own figure is thicker**, and is
  yours to dress: an element with the class `wwwad-self`. A border
  of your own on it may be as wide as you like, since the figure is
  fitted to what the border leaves.
- **`v.square`**, on the visitor's own entry: the four corners, in
  the place, of the square inside that frame, for drawing something
  behind the figure.

**In the template's own files:** `src/80-visitors.js` washes out the
scene inside the frame, with a pale sheet across `v.square`, so that
the figure reads as a picture of the visitor and not as someone
standing in the courtyard.

**What to do in a copy:** move the pin of `wwwad-core`, `npm ci`, and
run `npm test`. That is all the first three need.

```
npm install "git+https://github.com/gpjt/wwwad-core.git#2aed125570f92cd12e3aca122fc0fb56306948f147dd84663daa921c53b32aac"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

Then, if you want them, two things by hand:

1. **The wash.** In your drawing, beside where you made the
   visitor's own figure draw over everything, make the sheet (find
   `const wash` in this template's `src/80-visitors.js`: three
   lines). In your `drawVisitors`, note `v.square` when you meet
   `v.self`, and after the loop show the sheet and put its four
   corners there, or hide it (find `framed` in the same file: four
   lines). Give it a colour that suits your place. If your figures
   are on a layer of their own, put the sheet on it too.
2. **A frame in keeping with your place**, in `src/page.html`'s
   styles: a rule for `.wwwad-self` with a border of your own (the
   palace's is a gilt picture frame, drawn as a small SVG picture
   and stretched round with `border-image`). Give it no background:
   the figure is drawn in the view underneath, and would be
   covered.

Look at `shots/avatars_you_panel.jpg` and
`shots/avatars_you_panel_phone.jpg` after either.

## 28 December 2026, later: what Blender and the first site found

Two cures in the shared code, and a correction to the steps below.
Found by putting a figure made in Blender through the reader, and by
the first site to follow the two entries below (the palace).

**In the shared libraries** (`wwwad-core` at the commit in
`package.json` here,
`e6f24ec11bf3a8a054a2569eb2e29256358ba954946c1e38013998b59bca5f7e`;
`wwwad-walk` is unchanged):

- **A movement begins at its first key.** Blender numbers its frames
  from one, so every key it writes is a frame late, and a walk
  played round and round stood still for that frame at every turn.
  The server's reader now slides each movement back to its first
  key. Only the server changes: figures it already holds are
  forgotten when it is restarted, as ever, and sent again.
- **A figure made in Blender has been through the reader**, exported
  as Blender comes, and was taken.
  `node_modules/wwwad-core/docs/AVATARS.md`, "A figure from Blender",
  says what someone making one is to do.
- **A site's own figure taller than two metres fits its frame.**
  When a visitor is shown their own figure, the frame took a site's
  figure to be no taller than a figure from a file may be. Someone
  under a parasol stood out of the top of it. The frame now takes in
  a site's figure up to where its name goes (`headHeight`). A site
  whose `headHeight` is two metres or less sees no change.

**In the template's own files:** nothing but the pin and these words.

**Corrected below:** step 5 of "figures of a visitor's own" now says
that the `drawVisitors` hook must add what your `dress` adds.

**What to do in a copy:** move the pin of `wwwad-core`, `npm ci`, and
run `npm test`.

```
npm install "git+https://github.com/gpjt/wwwad-core.git#e6f24ec11bf3a8a054a2569eb2e29256358ba954946c1e38013998b59bca5f7e"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

If your place's own figure is tall, look at
`shots/avatars_you_panel_phone.jpg` again with nobody wearing
anything: open the You panel yourself at a phone's width.

## 28 December 2026: seeing yourself, and an avatar from an address

Two additions to figures of a visitor's own (the entry below, which
comes first if your copy has not taken it). Neither changes the
server, the protocol or `place.json`.

**In the shared libraries** (`wwwad-core` at the commit in
`package.json` here,
`2c21414615eb4a225007e58208665e4e8cc8a44c76d2efecc822bfff52cfac7c`;
`wwwad-walk` is unchanged):

- **An avatar from an address.** The row in the You panel has "From
  an address": the visitor's own page reads the file from an `https`
  address and sends it as it would a file from the device. **A copy
  that takes avatars has this as soon as it moves its pin**, with
  nothing to build.
- **Seeing yourself.** A site that gives `wwwadVisitors` `self: true`
  is handed the visitor's own figure to draw, while the You panel is
  open, as one more in the list its `draw` already takes, marked
  `v.self`. **Off unless asked for.**
  `node_modules/wwwad-core/docs/AVATARS.md`, "Seeing yourself", is
  the guide.
- `test/tools/avatar.cjs` takes one more picture, at a phone's
  width, and says whether the page shows the visitor their own
  figure.

**In the template's own files:** `src/80-visitors.js` gives
`self: true`, and draws a visitor's own figure over everything, walls
included (`ownMaterial`, `overAll`, `ownPlain`). `AGENTS.md`,
"Figures of a visitor's own", has two new points.

**What to do in a copy:**

1. Move the pin of `wwwad-core` and run everything. The address box
   is now there.

   ```
   npm install "git+https://github.com/gpjt/wwwad-core.git#2c21414615eb4a225007e58208665e4e8cc8a44c76d2efecc822bfff52cfac7c"
   npm ci
   uv sync --project node_modules/wwwad-core/server --no-dev
   npm test
   ```

2. For seeing yourself, read the guide's section first. Then look at
   what your drawing does with each entry of the list, and at your
   `dress` if you have one (it is called for this entry too): a light
   for each visitor, a figure drawn several times, anything counted.
   Decide what each should do when `v.self` is true.
3. Add `self: true` where you call `wwwadVisitors`.
4. Decide about walls. The shared code stands the figure by the
   screen and does not know where your walls are, so a wall nearer
   than the figure hides it. Here it is drawn over everything: last,
   and with what the scene left of how near things are wiped first.
   That is three.js with ordinary materials; a site with shaders or
   passes of its own must find its own way, or leave it hidden by
   walls.
5. `npm run test:avatar`, and look at `shots/avatars_you_panel.jpg`
   and `shots/avatars_you_panel_phone.jpg`: the figure chosen stands
   in its frame, clear of the panel, at both sizes. Then look for
   yourself close to a wall, with an avatar on and with none.
6. Take the two points from `AGENTS.md` here into your own
   instructions.

**Not tried by anyone yet:** either of these by a person, on a real
device.

## 28 December 2026: figures of a visitor's own

Someone who has joined in can bring a figure of their own, in a file,
and be seen in it in every site that takes them. They choose the file
in the You panel; the site's server checks it; everyone else who has
joined in sees them in it. **Nothing changes in a copy until its
place file says so**, so there is no hurry, and moving the pins alone
changes nothing for your visitors.

**In the shared libraries** (`wwwad-core` at the commit in
`package.json` here,
`ddd4cc69b935719b7828cdd66e1f39f0a220a9b1aebcdc95da9cb3db71d901d8`;
`wwwad-walk` is unchanged):

- The whole of it: the server takes a file, checks it, keeps what it
  makes of it in memory and serves it; the protocol says who wears
  what; the visitors code fetches each figure, hands it to the site's
  `draw` as `v.avatar`, and makes the row in the You panel.
  `node_modules/wwwad-core/docs/AVATARS.md` is the guide.
- `draw` is handed a second thing, the seconds since the last frame.
- `test/tools/avatar.cjs` (your `npm run test:avatar`, once you have
  it) tests a site's drawing and that the site is joined up.

**In the template's own files:** `place.json` says `"avatars": true`.
`src/80-visitors.js` draws a visitor who has `v.avatar` as their own
figure, a mesh in flat colours, and everyone else as before.
`build.mjs` puts the shared `wwwad-avatar.js` in the page.
`src/90-walk.js` has two hooks for the test. `test/site.cjs` says
where the test's figures stand (`avatars`). `package.json` has `npm
run test:avatar`, which is part of `npm test`. `AGENTS.md` has a
section, "Figures of a visitor's own", and `docs/DEPLOY.md` and
`docs/PYTHONANYWHERE.md` each say what it asks of a machine.

**What to do in a copy.** First ask the owner whether they want it:
it lets the people on their list put shapes of their own choosing
into the place. If they do:

1. Move the pin of `wwwad-core`, and see that everything still
   passes. Nothing has changed for visitors yet.

   ```
   npm install "git+https://github.com/gpjt/wwwad-core.git#ddd4cc69b935719b7828cdd66e1f39f0a220a9b1aebcdc95da9cb3db71d901d8"
   npm ci
   uv sync --project node_modules/wwwad-core/server --no-dev
   npm test
   ```

2. Read `node_modules/wwwad-core/docs/AVATARS.md`, "How a site draws
   one", and `AGENTS.md` here, "Figures of a visitor's own". Take
   that section into your own instructions.
3. In `build.mjs`, add `wwwad-avatar.js` to the shared files that go
   into the page, beside `wwwad-icons.js`.
4. In your own drawing of visitors (`src/80-visitors.js` here), take
   the seconds since the last frame as `draw`'s second argument, and
   draw whoever has `v.avatar` from `v.avatar.step(v.speed, dt)`. The
   block under "figures of a visitor's own" here, and the branch for
   `v.avatar` in `drawVisitors`, are the worked example: a mesh for
   each wearer, thrown away when they go, and nobody worked out who
   is outside the camera's view. **Draw them in your place's own
   manner**: change the material, keep the figure's size and its
   colours. Someone's `v.avatar` is `null` when they arrive and
   appears a moment later, so do not decide once how a visitor is
   drawn.
5. Add the two test hooks to your `window.__dbg` (`drawVisitors` and
   `avatar`, in `src/90-walk.js` here), `avatars` to your
   `test/site.cjs` (a clear stretch of floor and a view of it), and
   `test:avatar` to `package.json`, in `test` as well. If your
   `dress` adds something to each visitor that your drawing reads (a
   coat, a lantern), the `drawVisitors` hook must add the same to
   the visitors the test makes up, which have none. If your tests do
   not build the page first, as this template's do, build before you
   run it.
6. `npm run test:avatar`. Its first part should pass: look at the
   five pictures it writes. Its second part fails at "the place
   takes avatars", which is the next step.
7. Add `"avatars": true` to your `place.json`. This is what turns it
   on, so do it last. Run `npm run test:avatar` again and look at
   `shots/avatars_joined_up.jpg` and `shots/avatars_you_panel.jpg`:
   the row in the You panel takes its looks from your page, and may
   want a rule or two of your own (`.wwwad-who-figure`).
8. Deploy by your ordinary update. With nginx set up as
   `docs/DEPLOY.md` here has it, nothing changes there; that guide
   and `docs/PYTHONANYWHERE.md` each have a short part on what this
   asks of a machine, to take into your own. Then try it as a
   person: joined in, press You, choose a file
   (`node_modules/wwwad-core/test/avatars/walker.glb` is one), press
   Change, and have a second person say what they see.

**Not tried by anyone yet:** a figure from a modelling program, any
of it behind nginx or on PythonAnywhere, and a person putting one on
from a real device. To turn it off again, take the line out of
`place.json` and update.

## 28 December 2026: a draft of drawing a visitor's own figure

(Overtaken the same day by the entry above, which has the steps.)

**A draft. Nothing for an earlier copy to take yet.** Visitors are
to be able to bring a figure of their own in a file and be seen in it
in every site. Nothing sends such a file yet, so no visitor wears
one, and the steps for an earlier copy will be written here when
that is built and decided. This entry says only what has appeared in
the template, so that nobody is surprised by it.

**In the template's own files:** `src/80-visitors.js` draws a visitor
who has `v.avatar` as their own figure, a mesh in flat colours, and
everyone else as before; `build.mjs` puts the shared
`wwwad-avatar.js` in the page; `src/90-walk.js` has two hooks for the
test; `test/site.cjs` says where the test's four figures stand
(`avatars`); `package.json` has `npm run test:avatar`, which is part
of `npm test`; `AGENTS.md` has a section, "Figures of a visitor's
own".

**In the shared code** (`wwwad-core` at the commit in `package.json`
here,
`36698c1e4c4650e25e2c4a88863a3b50a59429094c9231026f7c11bc783836ba`;
`wwwad-walk` is unchanged): the page's side of avatars and a test of a
site's drawing, both drafts (`node_modules/wwwad-core/docs/AVATARS.md`).
The visitors code now hands a site's `draw` a second thing, the
seconds since the last frame, and each visitor has `avatar`, which
is `null`. A site that uses neither is not changed by them.

## 26 December 2026, later: sliders for the owner to balance a place's sounds

**Advice only. Nothing in the code or the pins has changed.**

**In the template's own files:** words only. `AGENTS.md`, "Sound": a
new point. When a place has several sounds of its own, give the
owner a temporary slider for each, let them set the balance by ear
while they walk the place, write the numbers they report into the
code, and take the sliders away. Four sites made from this template
set their mix this way, and their owner found it very useful and
asked for it to be written down. The point says how to do it
without touching the shared sound menu, and what not to remember
between visits.

**What to do in a copy:** if your place has more than one sound of
its own, take that point into your own instructions, and suggest it
to the owner the next time the balance comes up.

## 26 December 2026: a site may say what a wall does to a voice

**New, and for a site that wants it. A site that does nothing sounds
exactly as it did.**

**In the shared libraries** (`wwwad-core` at the commit in
`package.json` here,
`a740d6930dbdbbee8608a98ab16f47b9f8a2045a358dfc06757cf2524938333e`;
`wwwad-walk` is unchanged):

- **A site may tell the voice code what lies between two people.**
  Until now a voice was the same through a wall as through an open
  door, and someone in a room was heard on its roof. A site may give
  `wwwadVoice` a function, `between`, which is asked about each
  voice being played and answers with up to six numbers that make
  that one voice quieter, duller, centred or dry: a wall, a floor, a
  shut door, a place with no air, a radio.
  `node_modules/wwwad-core/docs/VOICE.md`, "What lies between two
  people", is the guide.
- It is in the listening page alone. The server, what is sent and
  `place.json` have not changed. A voice a page silences is still
  sent to it, and **it keeps nothing private**: no site may say or
  suggest that it does.
- Under "Advanced" in the sound menu, the line about the nearest
  voice has changed its words a little, and tells the site's part
  from distance's where a site has one.
- `test/tools/voice.cjs` (your `npm run test:voice`) checks pairs of
  spots, for a site that lists them. With none listed it is as it
  was.
- The guide was corrected the same day from two sites' plans, and
  the pin here is the corrected one (the first was `ee5e0f0`: if you
  took that, move again).

**In the template's own files:** words only. `AGENTS.md`, "Voice": a
rule (a voice made quieter is not made private), and a point under
"What is yours to change" and a sentence under "Testing it" about
`between`. A comment in `src/85-sound.js` and one in `test/site.cjs`
say where each goes. The template's courtyard has no `between`.

**What to do in a copy:** move the pin of `wwwad-core`, `npm ci`,
and run `npm test`. There is no hurry, and nothing changes for your
visitors when you do.

```
npm install "git+https://github.com/gpjt/wwwad-core.git#a740d6930dbdbbee8608a98ab16f47b9f8a2045a358dfc06757cf2524938333e"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

If your place has rooms, floors above one another or doors, tell
the owner that this exists and ask whether they want it. If they do:

1. Read the guide's section, all of it.
2. Take the rule and the point from `AGENTS.md`, "Voice", here into
   your own instructions.
3. Give `wwwadVoice` a `between` in your `src/85-sound.js`. Which
   rooms there are, and whether a wall lies between two points, is
   your own code.
4. List pairs of spots as `between` under `voice` in your
   `test/site.cjs`, and run `npm run test:voice`.
5. The numbers are the owner's, by ear, with a second person. Under
   "Advanced" in the sound menu the line about the nearest voice
   says what your function is doing to it while they listen.

## 23 December 2026: a microphone turned off and on is heard again

**A fault in voice, in every site that has it. Worth taking at
once.**

**In the shared libraries** (`wwwad-core` at the commit in
`package.json` here,
`39b4d7e9669e85c3d8d94f079737148d033976f548bd8515b56804c390714323`;
`wwwad-walk` is unchanged):

- **Someone who turned their microphone off and on again was not
  heard again by anyone who had heard them before**, until some
  twenty-two minutes after they first turned it on. (Their page
  loaded again, or the listener's sound turned off and on, brought
  them back.) The count in each message of sound begins again when
  the microphone is opened again, and the listening page took that
  for a very long pause. One line in `client/wwwad-voice.js`; what
  is sent has not changed, and neither has the server.
- It was found by a new test in wwwad-core, of four people speaking
  at once, which a site does not run: your `npm run test:voice` is
  as it was, and still has one speaker and one listener.
- Nothing holds down how loud several voices are together: they are
  added. Nobody has yet heard whether that matters
  (`node_modules/wwwad-core/docs/VOICE.md`, "Not done").

**In the template's own files:** nothing but the pin.

**What to do in a copy:** move the pin of `wwwad-core`, `npm ci`,
and run `npm test`.

```
npm install "git+https://github.com/gpjt/wwwad-core.git#39b4d7e9669e85c3d8d94f079737148d033976f548bd8515b56804c390714323"
npm ci
uv sync --project node_modules/wwwad-core/server --no-dev
npm test
```

Then tell the owner that the site needs building again where it is
deployed, and why. Only the page has changed: the server need not be
started again, though it does no harm.

## 22 December 2026, last: the view no longer takes hold of the mouse

**In the shared libraries** (`wwwad-walk` at the commit in
`package.json` here; `wwwad-core` is unchanged, `97a417a`):

- **A plain click on the view no longer takes hold of the mouse**
  (the browser's pointer lock, which let the mouse look around with
  no button held until Escape was pressed). The project's owner had
  only ever set it off by accident. Looking around with a mouse is
  by dragging, as it always could be. The hint loses "(or click to
  hold the view)".
- wwwad-walk's `test/tools/prod.cjs` checks that a click does not
  take the mouse, where it checked that it did. The library and its
  tools come from one commit, so the two change together when the
  pin moves.

**In the template's own files:** `src/60-portal.js` and
`src/80-visitors.js` no longer let the mouse go on leaving through a
portal and on opening the chat box: nothing holds it.

**What to do in a copy:** move the pin of `wwwad-walk`, `npm ci`, and
run `npm test`. The two calls of `document.exitPointerLock()` in your
portal and chat options may come out; they do no harm if they stay.
If your site says anything of its own about clicking to hold the
view (a help panel, a README), change it. Tell the owner: a visitor
who used the click now drags.

## 22 December 2026, night: what to tell the owner at the listening trial

From a third site given voice by the entries below: a town with
music of its own, and the first whose coding agent was not the one
that wrote these steps.

**In the shared libraries** (`wwwad-walk` at the commit in
`package.json` here; `wwwad-core` is unchanged, `97a417a`):

- **The presence test gives a press on "Sign in with Google" two
  minutes**, where it gave thirty seconds, as the voice test has
  since it was written. With two browsers drawing a heavy scene in
  software on a slow machine, thirty were not always enough.
- wwwad-walk's `docs/TESTING.md`, "When two copies of the scene are
  too much for the machine": what a site can do about it, among them
  a test setting that makes the page draw less often.

**In the template's own files:** words only, in `AGENTS.md`, "Voice".
What someone who has not joined in is shown in a place with a sound
of its own (the loudspeaker, and a menu with one slider), which the
note gave only for a silent place. And what to say to the owner when
you ask them to try voice with a second person: how to set the sound
while they are at it, and how to send you the numbers.

**What to do in a copy:** move the pin of `wwwad-walk`, `npm ci`,
and run `npm test`. If you have already asked the owner for a trial
and said nothing of settings, tell them now ("Say, in the same
message, how their settings get back to you" in `AGENTS.md` has
words for it). Nothing else.

**Steps corrected in "22 December 2026" below:** step 9 says to tell
the owner, when you ask for the trial, how to send you their
settings, where only step 11, after deploying, mentioned them. Step
11 is reworded to match.

## 22 December 2026, evening: small things, and what was corrected below

From two sites that followed the entry below this one, one of which
had taken voice from the entry below that when it was new.

**In the shared libraries** (`wwwad-core` at the commit in
`package.json` here; `wwwad-walk` is unchanged, `d1e4746`):

- **A number in `tune` that does not fit its range is named in a
  console warning**, where it was dropped without a word. The page
  still runs, with the shared code's own number, and the voice test
  fails on the warning. It matters when you move a pin: settings
  copied under an older range may stop fitting.
- The voice test also prints the site's own sound's share of the
  owner's mix, beside the figure for voices.
- `"reduced": true` in a spec for `npm run shot` makes the browser a
  visitor whose device asks for less motion, so that what a page
  leaves out for them can be pictured and tested.
- wwwad-core's `docs/VOICE.md`: `background` may be called the first
  time with a `level` other than 1, and the sound is to be made at
  that level; and what "Reset the mix" and "Reset advanced" are each
  pressed for.

**In the template's own files:** words only. `AGENTS.md`, "Sound":
what a test that listens at set moments must do about its timers.
`AGENTS.md`, "Voice", and `src/85-sound.js`: the two resets.

**What to do in a copy:** move the pin of `wwwad-core`, `npm ci`,
`uv sync --project node_modules/wwwad-core/server --no-dev`, and run
`npm test`. If your place has a sound of its own, see that your
`background` function makes the sound at the `level` of its first
call. Nothing else.

**Steps corrected in the two entries below since they were first
published**, for a copy that followed them early. From now on a
correction to a published step is listed like this, in a newer
entry, and not only made in place.

- *If you added voice from the template before `7c02f45`*, also
  take: the rule that lifts `#hint` on a
  screen narrower than 700 px, clear of the chat's newest line
  (`src/page.html`); `ownSound` in `voice` in `test/site.cjs`, if
  your site has a sound of its own; the hooks `voice` and `sound`
  written as getters; and read steps 1, 4, 7, 8 and 9 of "22
  December 2026" again, which gained sentences.
- *If you added voice before `38cd362`*: steps 3, 4, 7, 8 and 10
  gained sentences and step 11 is new; the entry "later" is the rest
  of it.
- *In the entry "later"*, corrected with this one: step 1 moves both
  pins; step 3 says which loudness to undo and which may stay.

## 22 December 2026, later: the owner's mix

Found when a second site, a quiet one, was given voice by the steps
below and tried by two people: its owner turned voices down to 65% by
ear, and there was nowhere in a site to write that.

**In the shared libraries** (`wwwad-core` `2d7a06a`; `wwwad-walk`
is as it was for the entry below, `d1e4746`):

- **A site can say how loud voices are**, and its own sound, for a
  visitor who has touched nothing: `mix`, given to `wwwadSound`. It
  takes what "Copy settings as JSON" copies, whole, and so does the
  voice code's `tune`. wwwad-core's `docs/VOICE.md`, "How loud to
  make it: the mix".
- "Copy settings as JSON" now gives what is being heard, of full,
  where it gave the sliders' own figures. For a site with no mix
  they are the same.
- `volume` in `tune` is no longer silently replaced by the slider.
- The voice test takes a third picture, of the phone with its menu
  open, and checks that voices are played at the site's level. Its
  check of a site's own sound (`ownSound`) waits for a sound that
  fades in, and says what is likely wrong when the sound does not
  start.

**In the template's own files:**

- `src/85-sound.js`: `SOUND_SETTINGS`, one place for the owner's
  copied settings, given to both `wwwadVoice` and `wwwadSound`.
- `AGENTS.md`, "Voice": where the owner's numbers go, and how to
  colour the controls apart from the chat box.

**What to do in a copy that already has voice:**

1. Move both pins to the commits in `package.json` here (the
   walking library's may not have moved, and will have if you took
   voice from the entry below when it was new), then `npm ci` and
   `uv sync --project node_modules/wwwad-core/server --no-dev`. Run
   `npm test`: nothing should have changed.
2. If the owner has given you copied settings, put them in one
   constant, whole, and give it to both `tune` and `mix`, as
   `src/85-sound.js` does here. If they have not, or their two
   percentages were both 100, there is nothing to give: with no
   `mix` the place's sound and voices are at full, as they were. A
   `tune` you wrote out by hand can stay as it is, with or without
   a `mix` beside it.
3. If the owner's copied settings had a `voicesPercent` other than
   100 and you made your own sound louder or quieter to make up for
   it, undo that and use `mix`: a quiet place made louder to meet
   voices is louder for everyone, with or without anyone to talk
   to. A sound of your own that you turned down in your own code
   for the owner's `backgroundPercent` may stay there, with that
   figure left out of `mix` or at 100, or go into `mix` with your
   code put back: it sounds the same, and wwwad-core's
   `docs/VOICE.md` allows both. Not both at once, which would turn
   it down twice. Tell the owner what you did, and ask them to
   press "Reset the mix" in their own browser afterwards, as anyone
   else who moved those sliders should.
4. Look at the new picture, `shots/voice_phone_menu.jpg`.
5. Deploying it changes `package.json`, so it is the whole of
   "Updating" in `docs/DEPLOY.md`, not the short form.

## 22 December 2026

**In the shared libraries** (`wwwad-core` and `wwwad-walk` at the
commits in `package.json` here):

- **Voice chat.** People who have joined in can talk: each hears the
  others nearby, quieter with distance and from the side they are on.
  The server's side and the page's side are both in `wwwad-core`, and
  its `docs/VOICE.md` is the guide.
- **Pictures for the round buttons at the top** (`wwwad-icons.js`):
  the sound controls' own, and a pin and a full-screen picture for a
  site's Places and Full screen buttons.
- **A test of voice for any site** (`test/tools/voice.cjs`).
- **A test of a site's own sound** under the sound controls, as part
  of that tool, for a site that has one (`ownSound`).
- `wwwad-walk` refuses, in words, an entry of `alsoButtons` that is
  not in the page, where the page used to stop with an error that
  named nothing. Nothing else in it has changed.
- A place file's `"height_counts"` is now called
  `"max_speed_counts_height"`, and a server refuses to start with the
  old name, saying so. The template never had it; a site that added
  it must rename it.

**In this repository's own files:**

- `place.json`: `"voice": {"radius": 12}`.
- `src/85-sound.js`, new: the join to the shared voice code and sound
  controls. `src/90-walk.js` calls its `bindSound()`, gives the
  Places and Full screen buttons their pictures, and hands the tests
  `voice` and `sound`.
- `src/page.html`: `#sound` in the row of buttons, `#soundBox` under
  it, and one rule to hide the box when not walking.
- `build.mjs`: three more of wwwad-core's files in the list.
- `test/site.cjs`: `voice`. `package.json`: `test:voice`, and in
  `npm test`.
- `src/page.html`, apart from voice: on a screen narrower than 700 px
  the walking hint sits higher (`bottom: 126px`), clear of the chat's
  newest lines, which it used to lie across on a phone. An earlier
  copy with the template's rule for `#hint` can take the rule that
  now follows it.
- `AGENTS.md`: "Voice", and a first point under "Sound". `README.md`,
  `docs/DESIGN.md`, `docs/DEPLOY.md` ("Voice") and
  `docs/PYTHONANYWHERE.md` ("Not known") say what there is to say.

**What to do in an earlier copy.** Nothing has stopped working, and a
site that does not want voice need do nothing. To add it, in this
order, with this repository open beside yours to copy from. (The
steps were tried on two sites that were not made from the template,
by two coding agents, on 22 December 2026, and what each found is
worked in. Where your files have other names than the template's,
the steps say what a thing is for, so that you can find yours.)

1. Move the pins of `wwwad-core` and `wwwad-walk` to the commits in
   `package.json` here (`README.md`, "What is here", has the
   command, once for each), then
   `npm ci` and `uv sync --project node_modules/wwwad-core/server --no-dev`.
   Run `npm test` before changing anything else, so that what fails
   later is known to be yours.
2. `build.mjs`: add `wwwad-icons.js`, `wwwad-voice.js` and
   `wwwad-sound.js` to the list of wwwad-core's files, in that order.
3. `src/page.html`: add `<span id="sound"></span>` to the row of
   buttons and `<div id="soundBox" class="ui"></div>` after it, as
   here, with the rule for `#soundBox`. **The row is wider now**:
   five round buttons for someone who has joined in, about 235 px
   with their gaps, where two buttons of words were. Whatever shares
   the top of the page with it (the template's title, at the left)
   must get out of its way on a narrow screen: the template's rule
   moves the title down below 460 px. Look at the phone's picture
   from step 7 for this. The notice and the menu open just under the
   row, which is where a title that has moved down now is: see in
   step 7's picture of the phone's menu that it may cover the title,
   or move `#soundBox` down by the same rule.
4. Copy `src/85-sound.js`, and call `bindSound()` where your page
   binds its visitors code (`net.bind()`). The file may have any
   name that puts it after the file that makes `net` and before the
   one that calls `bindSound()`: if you have a file about sound
   already, leave that one as it is and add this beside it. The
   file declares `voice`, `sound`, `voiceRight` and `SOUND_SETTINGS`
   for the whole page: if your site already has one of those names,
   rename the file's, not yours. Check its three functions
   against your own page: `me` must give the same spot that
   `wwwadVisitors` is given, `where` the spot each visitor is drawn
   at, and `right` the right-hand side of your own camera.
5. `src/90-walk.js`: the line that calls `wwwadIcon` for the Places
   and Full screen buttons, before `wwwadWalk` is called. If your
   site lights the Full screen button while the page is full screen
   (`#fsBtn[aria-pressed="true"]` in the template's styles), keep
   that rule: the walking library's test looks for it.
6. `place.json`: `"voice": {"radius": 12}`, or the distance that
   suits your place.
7. The tests: `voice` and `sound` among the hooks in `installDebug`
   (`src/90-walk.js`), written as there, so that they are read when
   a test asks and not when the hooks are made; a `voice` entry in
   `test/site.cjs` with spots on your own open floor; and
   `test:voice` in `package.json`. `__dbg.sound` must be the shared
   controls, whatever your code calls them: if your tests already
   have a hook of that name for your own sound, that one moves. If
   `presence` in your `test/site.cjs` has a `cfg` to thin a heavy
   scene out, or a `phoneDensity`, give `voice` the same: it too
   runs two copies of the place at once. Run it, and look at the
   three pictures it takes: the phone's shows the row of buttons at
   its widest, and the phone's menu what the menu covers.
8. **If your site already makes a sound and has a button for it**,
   give the sound to the controls instead (`background` in
   `src/85-sound.js`; wwwad-core's `docs/VOICE.md`, "A site with a
   sound of its own", says when your function is called and with
   what, and how loud to make it beside voices). Then take the old
   button out: search your source for its id and remove every use.
   That is its markup, its style rule, its click handler, and its
   entry in `alsoButtons` if you gave it to `wwwadWalk`, which
   refuses to start with a button that is no longer in the page.
   Add `ownSound` to `voice` in `test/site.cjs` (the top of
   `node_modules/wwwad-core/test/tools/voice.cjs` says what it is),
   and `npm run test:voice` then checks your sound under the new
   controls as well. If your site makes no sound under test unless
   a test asks for it, ask for it in `cfg` under `voice` there. If
   the old button kept the visitor's choice in their browser
   (`localStorage`), remove that key as the page starts. Three
   things change for visitors, and the
   owner should be told each: someone who has never been to the
   site finds the sound off; what they chose under your old button
   is not carried over; and their choice is now remembered, so for
   someone who left the sound on it starts at their first press or
   key on a later visit.
9. Read "Voice" in `AGENTS.md` here and take it into your own notes
   for coding agents, whatever that file is called, with its rules
   about microphones. Then ask the owner to try it with a second
   person, as it says: no test can hear. Tell them in the same
   message how to set the sound while they are at it and send you
   their settings (the words are there): step 11 is what you do with
   what they send.
10. Deploying it is the whole of "Updating" in `docs/DEPLOY.md`
    (`npm ci`, `uv sync`, a restart), not the short form for a
    changed page: `package.json` and `place.json` have both changed,
    and the server is newer. `docs/DEPLOY.md`, "Voice", says what to
    look for afterwards. A site behind nginx set up as wwwad-core's
    needs nothing new. Nobody has tried voice on PythonAnywhere.
11. When the owner has tried it with a second person, put the
    settings they send you in `SOUND_SETTINGS`, whole (ask for them
    if they have not come: "Copy settings as JSON" in the sound menu,
    under "Advanced"). `AGENTS.md`, "Voice", says how, and what to
    ask of everyone who moved a slider once the site runs with them.

To have the pictures on the buttons and no voice: steps 1, 2 (the
first file only) and 5.

## 19 December 2026

**In this repository's own files:**

- **The portal leads to the Interstice**, where it led to Amagasa
  Street. The Interstice (`gpjt/interstice`, `interstice.gpjt.dev`)
  is a tower with a doorway to every site: a site with a portal to
  it, and a doorway in it, is two steps from all the others, and no
  other site's owner has to build anything. Changed with it: the
  picture in the doorway (`static/pictures/interstice.jpg`, in place
  of `amagasa-street.jpg`), the place by it ("Interstice door", in
  `src/90-walk.js`, `place.json` and `test/site.cjs`), and what
  `README.md` ("Portals") says about asking for a way back: an issue
  on `gpjt/interstice`, not on `gpjt/amagasa`.
- **`AGENTS.md`**: once the site is up, tell the owner how to ask for
  that doorway.

**What to do in an earlier copy.** Nothing has stopped working. If
your site still has the template's portal to Amagasa Street, it
works, but the street will not be given a gate back to each new site:
point the portal at `https://interstice.gpjt.dev/`, asking for
`concourse`, and ask for a doorway there as `README.md` here says.
If your portal already leads where you want, there is nothing to do.

## 18 December 2026

From what the second site made from the template found: a hub of
portals, built by a coding agent that was new to the project. Its
builder's notes covered the whole of one use, from the first commit to
a deployed site.

**By moving the pins** (to the commits `package.json` here names):

- **Pictures no longer catch a fade.** The picture tool runs every CSS
  transition to its end before it takes a picture. A start-up screen
  that fades away, or a view that fades in, used to be caught part-way
  and differently each time; one such picture reached a deployed
  portal.
- **`RECORD=new npm run test:walk`** records only the routes that have
  no expectation yet, and writes nothing if a route that has one
  fails. **`RECORD=1` is now refused**, with a line saying what to use.
  What it did, rewriting every expectation in the file, is
  `RECORD=all`. If your notes for agents give `RECORD=1`, change them.
- **`npm run test:page` checks every place's height against
  `place.json`.** Only the two slowest tests did. A floor built over a
  place moves the place up to it, and this is where that shows first.
- **A route's result has `y0`**, the height it set off from. Routes
  recorded before are checked as they were; a route recorded from now
  on fails plainly when a floor is built over its starting point.
- **The check of a deployed site's static files** no longer says
  `sent by:`. It gives the name the reply is signed with, which is the
  outermost web server's, and then whether part of the file can be
  asked for, which is what tells who read it.
- **`npm run serve`** says as it starts how to see where you are
  standing (`#position=on`).

**In this repository's own files:**

- **`AGENTS.md`**, new rules and notes. Worth copying whole:
  - keep `TEMPLATE-NOTES.md` as you go, and tell the owner about it
    once the site is up;
  - say so before starting if something the brief promised has not
    arrived;
  - ask which branch before the first commit;
  - always ask the owner who is to serve the static files, and explain
    the two ways if they do not know;
  - the site's real name and port are pushed before the first command
    on the machine;
  - `look` in a picture is the point looked at, not a direction;
  - a floor built over something changes every place, route and
    picture beneath it that gave no height;
  - a section on sound.
- **New: `TEMPLATE-NOTES.md`**, empty, for notes to the template's
  keeper.
- **New: `npm run leftovers`** (`leftovers.mjs`, and a line in
  `package.json`), which lists every line that still has the
  template's own names, and any file under `static/` that is named
  and is not there. `README.md`'s list of where the names are was
  short of what there is.
- **`steps` in place of `stepsNorth`** (`src/20-build.js`): a flight
  rising north, south, east or west. The courtyard's own is drawn and
  walked exactly as before. If you kept `stepsNorth`, nothing makes
  you change.
- **`docs/DEPLOY.md`:**
  - commands that show what a machine already has, and print no
    secret;
  - why `sudo` with a `*` finds nothing in a closed folder;
  - a second site on the same Google client copies the two lines from
    the first site's settings, unseen;
  - what step 1 prints;
  - a look at the nginx file's name before it is copied;
  - both ways of serving the files beside the page;
  - and, in both guides, that the second browser must join in too
    before you judge how you look from it.
- **`README.md`:** another port for one run
  (`npm run serve -- --port 8790`).
