# Working on this site

This is a World-wide WAD site: one web page that draws a small 3D place
people can walk round, see each other in, and chat. Portals to other
sites are plain links. It began as a copy of `gpjt/wwwad-site-template`.

Read `README.md` first for what is here and how to run it, and
`docs/DESIGN.md` for what the place is. The project this belongs to is
described in `gpjt/world-wide-wad` (`DESIGN.md` there); you do not need
it to work here.

This file is for any coding agent. If the owner gives you a rule for
this project, or you learn something the next agent will need, add it
here, **briefly**: see "Keep this file short", below.

`TEMPLATE-NOTES.md` is a different thing: notes for whoever keeps the
template this site began as, about what the template got wrong. Its
top says what goes in it, and "Rules" below says when.

`CHANGES.md` is the template's own history, as it stood when this copy
was made. It is not this site's: do not add to it. To see what the
template has gained since, read its current one (the address is at the
top of the file).

## What you may change freely, and what you may not

- **Yours to change:** everything in `src/`, `static/`, `place.json`,
  `test/`, `deploy/`, `docs/` and the files at the top.
- **Not yours to change:** anything under `node_modules/`. The page
  code for presence and chat (`wwwad-core`) and for walking
  (`wwwad-walk`) are shared with other sites. They are pinned to a
  commit in `package.json`. If one of them seems wrong, tell the owner;
  do not patch a copy. Their documentation is the comment at the top of
  each file, and `node_modules/wwwad-core/docs/` and
  `node_modules/wwwad-walk/docs/`.

## Rules

- **Look at what you build.** A 3D scene cannot be reviewed by reading
  code. After any change to how the place looks, render pictures and
  look at them (`npm run shot`, below). Say what you saw, and say so if
  you could not look.
- **Make it easy for the owner to look too.** When they say to try
  something that can be seen, what comes back from you is links that
  open the page at views of it, and not a description of it. It is
  built in for good when they have looked and said it is right.
  "Showing the owner", below, has how.
- **After any change to what is solid or what can be stood on, run the
  walking routes** (`npm run test:walk`), and add a route for anything
  new that people can walk on or bump into.
- **Never re-record a route's expected result just to make a failure go
  away.** A route that now ends somewhere else is telling you something.
  Record a new expectation only when you have checked that the new
  behaviour is what is wanted.
- **The page should work alone** (a recommendation; the owner may
  decide otherwise). With no server answering, it still loads and can
  be walked, just without other people. `npm run test:page` checks
  this, so if the owner drops it, change that test with them.
- **Do not tell the owner that people can sign in until you have
  checked the server they are looking at.** The tests cannot tell you:
  `npm run test:presence` starts a server of its own, with a stand-in
  for Google, and passes whether or not theirs has sign-in. A server
  with no sign-in settings says so as it starts ("no sign-in is set
  up"), every visitor to it is a watcher, and its page shows no
  sign-in button and nothing to say why. To ask a running server
  (with its own address in place of this one):

  ```
  node -e "const ws = new WebSocket('ws://127.0.0.1:8780/ws'); ws.onmessage = (e) => { console.log('sign-in is set up:', JSON.parse(e.data).sign_in); ws.close(); }; ws.onerror = () => console.log('no server answered there');"
  ```

  Setting it up for development is in `README.md`, "Starting". The
  settings must be on the machine the server runs on, which may not be
  the machine the owner's browser is on.
- **Names and chat are untrusted text.** They come from strangers, and
  perhaps from a hostile server. Never put them into `innerHTML`, a
  shader, a URL or a style without cleaning. Use `wwwadCleanName`,
  `wwwadCleanText` and `wwwadCleanColour` from wwwad-core, and
  `textContent` to show them.
- **Keys never go in the repository, in the page, or in a conversation
  with an agent**: Google's client secret, the session secret, bot
  keys. Nor does the list of people allowed to join in, or of those
  kept out. They live in
  files on the machine, outside the repository (`docs/DEPLOY.md`,
  `docs/PYTHONANYWHERE.md`). The same goes for a PythonAnywhere API
  token. Do
  not ask the owner to paste one to you; give them a command that
  writes it to its file without showing it. Never ask to see one,
  nor for a command's output when that output would show one.
- **If the places change, change them in three files together:**
  `PLACES` in `src/90-walk.js`, the `arrivals` in `place.json`, and
  `test/site.cjs`. The server lets a visitor jump only to the spots in
  `place.json`, so a place missing from it does not work for anyone but
  the visitor themselves. Other sites' portals ask for places here by
  name: renaming one breaks their links.
- **Keep `run` in `src/90-walk.js` no faster than `max_speed` in
  `place.json`**, and the whole place inside its `bounds`. The server
  refuses moves that break either.
- **Treat phones as mattering as much as desktops** (a recommendation;
  the owner may decide otherwise). Many visitors will come on one. The
  tests run both sizes.
- **Think about how long the place takes to arrive.** Whatever the
  page needs before a visitor sees anything has to be downloaded
  first, often by a phone on a slow connection. If you add something
  heavy (pictures, models, a large library), consider what it does to
  that wait, and do not leave visitors looking at nothing for long:
  show the place early and bring the heavy things in afterwards, or
  show that something is coming. Pictures, models and sounds are kept
  as files beside the page, which is how they come in afterwards:
  `docs/FILES.md`.
- **Everything in a folder that `place.json` lists under `static` is
  public**, sent to anyone who asks, signed in or not. Put nothing
  there that is not meant to be published, and never list the site's
  own folder (the server refuses to start if you do).
- **Do not add a bot's code here, or anything that knows one
  particular bot.** A bot is a separate program with a repository of
  its own, perhaps somebody else's; the site's part is one line in a
  file on the machine (`docs/DEPLOY.md`, "Bots"). Two things are easy
  to run together:
  - *Bots as a kind are the place's to handle, and it is welcome to.*
    `dress` and `draw` are told which visitors are bots (`bot: true`,
    described at the top of
    `node_modules/wwwad-core/client/wwwad-visitors.js`). Giving every
    bot a figure of its own, or treating bots differently in some
    other way, is a fine thing to build. The BOT mark is there
    whatever the place does.
  - *One particular bot is not.* The place must not name a bot, give
    one a spot, or recognise one by its name, colour or position: a
    new bot must never need a change here. If the owner asks for one
    character with a look of its own (a landlord behind the bar),
    offer what works for every bot or for any visitor: a look for all
    bots, or a character that a visitor's colour picks, which the bot
    can pick too. The bot is told where the bar is, not the bar about
    the bot.
- **If the owner's brief promises something that has not arrived**
  (pictures to work from, a list of places, a file), say so before you
  start, and say what you will assume meanwhile. Do not build a whole
  first version on a guess and mention it at the end.
- **When the template lets you down, write it in `TEMPLATE-NOTES.md`
  at the time**: an instruction here, a step in a guide, a test, a
  tool or a piece of the code that was wrong, misleading or missing.
  That file goes back to the template's keeper, if the owner chooses,
  so that the next site starts from something better. Notes written
  afterwards from memory are thinner and less sure. Keep out of it
  every key, and whatever is true only of the owner's own machines,
  addresses and people.
- **Only the visitor turns their microphone on, by pressing its
  button, in this visit.** Never from a setting remembered from last
  time, never from anything in a link, never from your own code.
  **Nothing a microphone picks up is kept, logged or sent anywhere
  but to the people nearby.** These are about people's microphones,
  so they are not the owner's to waive lightly: raise it with them
  if a change would touch one (`docs/SOUND.md`, "Rules for voice").
- **Tell no visitor that something is private when it is not**, in
  the page or in the place's own story. A voice made quieter or
  silent by a wall is still sent to every page within earshot. A
  figure of a visitor's own is given to anyone who asks for it by
  its address. Chat goes to the whole place.
- **You cannot hear, and must say so.** How loud a sound is, how a
  place echoes, what a wall does to a voice: those numbers are the
  owner's, by ear, and `docs/SOUND.md` says how they get them to
  you. Do not choose them yourself and call them good.
- **Every command the owner must run goes in a command block**, in
  notes and in messages, not only in a sentence.
- **Give the commands to deploy, and what to try after them, only
  once what they deploy is pushed.** Ask whether to commit and push
  in a message with no deploy command in it. A command that stands
  above a closing question is easily run before the question is
  read.
- Say what a claim rests on: read in the code, shown by a test, seen in
  a picture, or only likely.
- Commit or push only when the owner asks. Before the first commit,
  ask which branch it should go to. For a site that one person is
  building that is usually the main one; a habit of your own, such as
  a new branch for each piece of work, is not the owner's wish until
  they say so.
- **Keep this file short.** Some coding agents load only the first
  32,768 bytes of it, and say so once in a warning that is easy to
  miss: whatever comes after is then simply not known to them.
  `npm run check` fails past that size. A rule goes here, in a few
  lines. How to work on one part of the site goes in a guide under
  `docs/`, with a line for it in the list below.

## Read the guide before you work on these

Each is short, and each has things in it that cannot be guessed. Read
the one that covers what you are about to do, every time you come to
it fresh.

- **Anything the owner is to look at or listen to**: "Showing the
  owner", below, and `docs/SHOWING.md`, which has each point in full
  and an example of a message.
- **Anything solid, a floor, a floor over another, a doorway, a
  portal, how visitors look to a watcher**: `docs/BUILDING.md`, the
  things that are easy to get wrong.
- **Taking pictures, recording a walking route, drawing visitors with
  nobody there**: `docs/TESTS.md`.
- **How visitors are drawn**: your own figure, where its eyes are,
  its head tipping with its visitor's look, and figures that visitors
  bring in files: `docs/FIGURES.md`.
- **A picture, a model or a sound file**: `docs/FILES.md`.
- **A sound of the place's own, and voice chat**: `docs/SOUND.md`.
- **Putting the site on the web, opening it to everyone, joining it
  to the other sites**: `docs/PUBLISHING.md`, and then the whole of
  `docs/PYTHONANYWHERE.md` or `docs/DEPLOY.md`, whichever the owner
  chooses.
- **What the shared code does and needs**: the comment at the top of
  each of its files, and `node_modules/wwwad-core/docs/` and
  `node_modules/wwwad-walk/docs/`.

## Commands

```
npm install
npx playwright install chromium     # once, for the tests' browser
npm run serve                       # the site at http://localhost:8780/ (needs `uv`)
npm test                            # everything; several minutes
```

One part at a time:

```
npm run check            # build, and check the script parses
npm run test:page        # the page as published, by keyboard, mouse and touch, alone
npm run test:walk        # the walking routes in test/walk.json
npm run test:pictures    # the picture in the doorway: there when its file comes, and the place all right when it does not
npm run test:presence    # two browsers and the real server: seeing each other, chat
npm run test:portal      # this site's side of its portals
npm run test:voice       # two browsers and the real server: one speaks, the other hears, from the correct side
npm run test:gaze        # two browsers and the real server: one looks up and down, and the other sees the head tip as far
npm run test:tour        # the tour's bar and its stops, at a desktop's shape and a phone's; change its two specs in test/ when the tours change
npm run test:avatar      # figures of a visitor's own: drawn here, and sent, fetched and put on against the real server. Pictures to look at, and checks
```

Run browser tests one at a time. Several at once, drawing without a
graphics card, make each other time out. Another site's tests on the
same machine count too, and you may not know of them: the tools wait
for each other by themselves, and whoever has waited longest goes
next. A test that finds another running prints whose it is waiting
for and how many are ahead of it. **That is not a hang: do not stop
it.** With several sites tested at once a suite can take many times
as long as it does alone, and one short test can wait minutes, so
give a command's time limit that much room.

A new walking route goes into `test/walk.json` with no expectation
and is recorded with `RECORD=new npm run test:walk`. `RECORD=all`
rewrites every expectation in the file, a route that has quietly
broken along with the rest: read `docs/TESTS.md` before using it.

Every one of these builds the page first, and so does `npm run shot`:
what is tested or pictured is what is in `src/` now. `npm run serve`
builds once, as it starts. After an edit, `npm run build` and a reload
in the browser show the change; the server need not be restarted.

A picture, written to `shots/` (which is not committed):

```
npm run shot -- '{"w":1000,"h":640,"shots":[{"out":"shots/a.jpg","place":0},{"out":"shots/b.jpg","walk":[5,0],"yaw":270}]}'
```

`place` is an index into `PLACES`; `walk` puts the visitor at `[x, z]`
facing `yaw` degrees (0 north, 90 west, 180 south, 270 east). Look at
every picture at its full size, its corners too. `docs/TESTS.md` has
the rest: a free camera, a stop of a tour, what a frame cost to draw,
and how to draw visitors with no server. To find the numbers for a
spot, walk there in `npm run serve` with `#position=on` after the
address: a line at the top gives `x, y, z yaw degrees`.

## Showing the owner

The owner cannot review a place by reading what you say you built,
any more than you can by reading code. The way of working that has
served best, in the sites made from this template:

1. The owner says what they would like, or you suggest something and
   say briefly what you would do. Once they have said to try it, or
   to build what was their own idea, that is the go-ahead: do not ask
   twice.
2. **You build the least that shows it, look at it yourself, and send
   links** that open the page at views of it, with what you make of
   it.
3. They look, usually on a phone, and say what they think. You change
   it and they load the same links again, as often as it takes.
4. When they say it is right, it is finished properly (tests, notes)
   and it stays. Until then it is a trial. "That is right" is not
   "commit it" ("Rules").

The links are there to get the two of you standing in the same spot.
What is said there can go anywhere. An owner who starts on another
idea while looking at this one is doing what the views are for: go
with them, and do not hold them to the question you asked.

This is for whatever one visitor can see or hear. For sign-in,
putting the site on the web or a fix to a test, a test's result or a
plain account is the answer. For what visitors see and hear of each
other (whether two figures' eyes meet, how a voice carries), give the
owner a short script for two devices: what to do on each, in order,
and what should then be seen or heard.

In the order you will come to them. `docs/SHOWING.md` has each in
full, with an example of a message to the owner: read it before the
first time you show them something.

- **On the first day, settle how the owner will look at work in
  progress**: which device, and whether it can reach this machine
  (`README.md`, "Looking at work as it is made"). The address is
  theirs: do not write it in the repository, nor the machine's name.
- **One question at a time, and the smallest thing that settles it.**
  Small is not rough: it must be finished enough to judge.
- **Decide where the owner will stand as you decide what to build.**
  It often changes what you build.
- **Choose the views that help them judge it.** A view is a stop of
  a tour, a row in `src/70-tour.js`, and `?tour=courtyard.portal`
  after the page's address opens the page there, alone. Often one
  stop is enough: do not make a tour because this file says to. A
  stop where something moves or sounds has a time (`t`), so that
  pressing its name plays it again from the start.
- **Let the owner try a choice with their own hands**: for which of
  two, or how much, a switch or a slider on the page for a while,
  showing its number.
- **Look at every stop yourself before you send it**, as the owner
  will see it: with the bar, and at a phone's shape as well as a
  desktop's.

  ```
  npm run shot -- '{"w":390,"h":780,"touch":true,"mobile":true,"address":"?tour=courtyard","shots":[{"out":"shots/try.jpg","tour":"courtyard.portal"}]}'
  ```

  The owner should not be the first to find that a trial is broken.
- **Send the links, and say what you make of it**: what changed and
  what did not, each link whole with what to look for, and what you
  think. Do not find a doubt to fill the space.
- **When the owner says something is wrong, keep everything that was
  right**, and the stop and the moment they looked from.
- **Afterwards**, keep the tours that show something the owner
  agreed to, say in `docs/DESIGN.md` which link shows it, and take
  out those of trials that were dropped.

## How the code is laid out

`build.mjs` joins the shared code and `src/*.js`, in name order, into
`src/page.html`, and writes `dist/index.html`: the whole site in one
file. There is no bundler. The files share one scope, so a later file
uses what an earlier one defines.

- `src/page.html` the page: its elements, its styles, the log shown on
  a black screen while the place is made.
- `src/00-setup.js` the renderer, the camera, the lights, and
  `picture()`, which fetches a picture from `static/pictures/`.
- `src/20-build.js` the shapes: `block`, `post`, `steps` (a flight
  rising north, south, east or west), `standOn`. Read its top: it says
  what makes a thing solid and what makes it a floor.
- `src/40-scene.js` **the place itself. Start here**, with
  `docs/BUILDING.md` beside it.
- `src/60-portal.js` the portal: where it leads and when a visitor is
  in it.
- `src/70-tour.js` tours: views for the owner to look at, opened by
  the page's address ("Showing the owner", above).
- `src/80-visitors.js` how other people are drawn, both as this
  place's own figure and in a figure of their own ("Figures of a
  visitor's own", `docs/FIGURES.md`), and the join to the shared
  visitors code.
- `src/85-sound.js` the join to the shared voice chat and sound
  controls (`docs/SOUND.md`).
- `src/90-walk.js` the places, the join to the walking library, the
  pictures on the Places and Full screen buttons, the frame loop, and
  the hooks the tests use.
- `static/` files served beside the page, each folder listed in
  `place.json`. They are not built into `dist/index.html`.
- `leftovers.mjs` lists what is left of the template's own names
  (`npm run leftovers`): for after the site has been named.
- `agents-size.mjs` fails `npm run check` when this file has grown
  past what every agent loads ("Rules", "Keep this file short").
- `TEMPLATE-NOTES.md` notes for the template's keeper (see the top of
  this file).

The tests need the page to keep certain elements and hooks
(`node_modules/wwwad-core/docs/TESTING.md` and
`node_modules/wwwad-walk/docs/TESTING.md` list them). If a shared test
fails after you renamed something in the page, look there first.
