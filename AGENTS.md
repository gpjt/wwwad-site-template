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
here.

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
  writes it to its file without showing it.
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
  as files beside the page, which is how they come in afterwards: see
  "Pictures, models and sounds" below.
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
- **Every command the owner must run goes in a command block**, in
  notes and in messages, not only in a sentence.
- Say what a claim rests on: read in the code, shown by a test, seen in
  a picture, or only likely.
- Commit or push only when the owner asks. Before the first commit,
  ask which branch it should go to. For a site that one person is
  building that is usually the main one; a habit of your own, such as
  a new branch for each piece of work, is not the owner's wish until
  they say so.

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
npm run test:tour        # the tour's bar and its stops, at a desktop's shape and a phone's ("Showing the owner")
npm run test:avatar      # figures of a visitor's own: drawn here, and sent, fetched and put on against the real server. Pictures to look at, and checks
```

Run browser tests one at a time. Several at once, drawing without a
graphics card, make each other time out.

A new walking route goes into `test/walk.json` as a line with no
expectation: a string holding the expression, like the `js` of the
routes already there. Say where it should end, then record it and
compare:

```
RECORD=new npm run test:walk
```

That writes down where each new route ended, checks every route that
already had an expectation, and writes nothing if one of those fails.
`RECORD=all` is another thing altogether: it rewrites every
expectation in the file, a route that has quietly broken along with
the rest. Keep it for a change that was meant to move many routes, and
look at each one it changes (`git diff test/walk.json`). (`RECORD=1`,
which older notes give, was the same thing and is now refused.)

Every one of these builds the page first, and so does `npm run shot`:
what is tested or pictured is what is in `src/` now. `npm run serve`
builds once, as it starts. After an edit, `npm run build` and a reload
in the browser show the change; the server need not be restarted.

Pictures, written to `shots/` (which is not committed):

```
npm run shot -- '{"w":1000,"h":640,"shots":[{"out":"shots/a.jpg","place":0},{"out":"shots/b.jpg","walk":[5,0],"yaw":270},{"out":"shots/above.jpg","ui":0,"pos":[0,26,16],"look":[0,0,0]}]}'
```

`place` is an index into `PLACES`; `walk` puts the visitor at `[x, z]`
facing `yaw` degrees (0 north, 90 west, 180 south, 270 east). `pos` and
`look` put a free camera anywhere: `pos` is where the camera is, and
`look` is the point it looks at. `look` is a spot in the place, not a
direction: `[0,0,0]` above is the middle of the yard's floor, and
`[0,0,-1]` would be a spot a metre north of that, not "northward".
`"ui":0` leaves the buttons out. The same tool runs expressions in the
page: see the top of `node_modules/wwwad-core/test/tools/shot.cjs`.

Look at every picture at its full size before it is used for anything,
its corners too. A picture that will be seen by visitors (one made
here for another site's portal, say) is worth a second look by the
owner.

Each picture's line of output ends with what that frame cost to draw:
`"calls"` is draw calls and `"tris"` triangles. Note them for one fixed
view before and after adding something heavy. They say how much is
drawn, which is the nearest thing to a measure of speed to be had
here: the tests' browser draws in software, and its phone is a
phone-sized window, which shows whether the page fits and works by
touch and nothing about how fast a real phone is.
"ready" in the output is when the page's script had finished, which is
before the first frame is drawn.

To see how visitors are drawn, without a server or anyone signed in,
draw some yourself. The `"cfg"` here tells the page it has no server.
Leave it out and the page keeps trying to connect, every second or
few, and each time it fails the figures are cleared away: in a scene
that takes a while to draw, they are gone by the second picture.

```
npm run shot -- '{"cfg":{"manual":true,"server":null},"eval":["__dbg.drawVisitors([{x:-1,y:0,z:2,yaw:0.4,s:1,tall:1,bob:0,colour:\"#ff2e88\"},{x:1,y:0,z:1.5,yaw:2.6,s:1.03,tall:0.98,bob:0,colour:\"#2ee6ff\"}])"],"shots":[{"out":"shots/visitors.jpg","pos":[0,1.7,6],"look":[0,1,0],"ui":0}]}'
```

An entry is what `src/80-visitors.js` draws from: where the figure
stands, the way it faces in radians, its size, and its colour. Add
`pitch` to one (radians up from level: `pitch:0.4`) to see a head
tipped.

To find the numbers for a spot, walk there in `npm run serve` with
`#position=on` after the address (`http://localhost:8780/#position=on`).
A line at the top gives `x, y, z yaw degrees`.

## Showing the owner

The owner cannot review a place by reading what you say you built,
any more than you can by reading code. The way of working that has
served best, in the sites made from this template:

1. The owner says what they would like, or you suggest something.
2. You say briefly what you would do, and they say to try it. If
   the idea was theirs and they have said to build it, that was the
   go-ahead: do not ask again.
3. **You build the least that shows it, look at it yourself, and send
   links** that open the page at views of it, with what you think of
   it.
4. They look, usually on a phone, and say what they think. You change
   it and they load the same links again. This goes round as often as
   it needs to.
5. When they say it is right, it is finished properly (tests, notes)
   and it stays. Until then it is a trial. "That is right" is not
   "commit it": a commit is still theirs to ask for ("Rules"), so
   ask.

This is for whatever one visitor can see or hear in the place. Two
things it does not reach:

- Sign-in, putting the site on the web, a fix to a test: there is
  nothing to look at, and a test's result or a plain account is the
  answer.
- What visitors see and hear of each other (whether two figures' eyes
  meet, how a voice carries): a tour is walked alone. Give the owner
  a short script for two devices instead: what to do on each, in
  order, and what should then be seen or heard.

How to do it well:

- **On the first day, settle how the owner will look at work in
  progress.** Ask which device they will mostly look on, and whether
  it can reach this machine. `npm run serve` serves the working copy
  at `http://localhost:8780/`, to this machine alone. For a phone,
  give it an address of this machine's that the phone can reach:
  `npm run serve -- --host` and that address. Where the machine has
  an address on a private network the owner trusts, use that one;
  `--host 0.0.0.0` listens on every network the machine is on, which
  is more than is needed. Which to use is the owner's decision. **The
  address is theirs too: do not write it in the repository**, nor the
  machine's name. Leave the server running. The page is read afresh
  each time it is asked for, so after a change you run `npm run
  build` and they load the page again: nothing is restarted. Before
  you send a first link, check that the server answers at it, and
  with the page you have just built. If their device cannot reach
  this machine at all, send pictures (`npm run shot`) and say that a
  link would be better.
- **Decide where the owner will stand as you decide what to build.**
  Before building, ask yourself from where the thing will be judged,
  and what must be in view together for that. It often changes what
  you build. Something that passes, and a thing that records its
  passing, want one view with both in it and one close on the record,
  both at the same moment.
- **A tour is a list in `src/70-tour.js`, and a stop is a row**: a
  name, a few words for the bar, where to stand and which way to
  look. Its top says the rest. The page opens at it by its address,
  `?tour=courtyard`, or `?tour=courtyard.portal` for one stop, with
  two arrows to step through the others, the stop's name between
  them (pressing it comes back to the view, from its start) and a
  cross to leave. The visitor can still walk and look about. **A tour
  is walked alone**: the page makes no connection for presence, chat
  or voice, so nobody is met and nobody need sign in. It is not a
  place: it is not in the Places menu or in `place.json`.
- **Every stop is there because it helps the owner judge something.**
  Often that is the thing as a visitor comes upon it, then from where
  they would naturally stand, then whatever is worth a close look.
  Sometimes it is one stop. A walk through a new part of the place
  may be twelve. Do not make a tour because this file says to: a lamp
  moved a little is one link to a stop that is there already, and a
  sentence. Two ways of doing something are two tours, or two stops
  side by side.
- **For a thing nobody can walk close to**, a stop can bring the
  view nearer (`zoom`), and differently on an upright screen.
- **For something that moves**, give the stop a time (`t`) a second
  or two before the moment worth seeing: the owner sees it at once,
  and again by pressing the stop's name. This works because every
  moving thing here is given the page's one clock, which a stop can
  set. If you make something go by the time of day, so that every
  visitor sees it at the same moment, give it a clock a tour can set
  as well, and see that everything that depends on that moment
  agrees when it is played again: the train, the pen that records
  it, and what is already drawn on the paper.
- **Look at every stop yourself before you send it**, as the owner
  will see it: with the bar, at a phone's shape as well as a
  desktop's. The bar may sit over the very thing the stop is for;
  give the stop a second framing (`tall`) if the point of it is lost
  on an upright screen. A shot can name a stop, so the picture you
  look at is the view they will be shown:

  ```
  npm run shot -- '{"cfg":{"manual":true,"tour":"courtyard"},"shots":[{"out":"shots/try.jpg","tour":"courtyard.portal"}]}'
  npm run shot -- '{"w":390,"h":780,"cfg":{"manual":true,"tour":"courtyard"},"shots":[{"out":"shots/try_phone.jpg","tour":"courtyard.portal"}]}'
  ```

  (`cfg` opens the tour, as the address would, so that the bar is in
  the picture.) A shot of anything that moves may give a time,
  `"t": 3.6`, whether it names a stop, a place or a spot to stand;
  and a shot of a stop that has a time may be `"after": 1.2` seconds
  later than it, so that the start, the middle and the end of
  something are three shots of one stop. Run the tests that bear on
  the change before you send anything, too (`npm run test:walk`
  after a change to what is solid): the owner should not be the
  first to find that a trial is broken.
- **Say what you think.** The owner has a collaborator who has
  looked, and not only a builder. A message that carries the links
  says what changed and what did not, gives each link whole with what
  to look for, says what you make of it, and asks the question that
  is left. Like this (the address is made up):

  > The portal's glow now takes eight seconds to go from pink to blue
  > and back, where it took five. Nothing else has changed.
  >
  > http://192.0.2.10:8780/?tour=courtyard.portal
  > The glow, close, from all pink. Press the name to see it again.
  >
  > http://192.0.2.10:8780/?tour=courtyard.arrival
  > The same from where a visitor arrives, which is where most will
  > first see it.
  >
  > Close to, I think eight is calm without being dead. From the far
  > end of the yard I am less sure: it reads almost as paint. Does it
  > still look like a way out to you from there?

  For a long tour, send the link to its start and perhaps two stops
  worth going straight to. Nobody wants thirteen links.
- **When the owner says something is wrong, keep everything that was
  right**: what they had agreed to, and the stop and the moment they
  looked from, so that they compare like with like. If they tell you
  where they were standing when they saw a fault (`#position=on`
  after the address shows it), make that the first stop of what you
  send back.
- **Let the owner try a choice with their own hands.** Where the
  question is which of two looks better, or how much of something is
  right (a colour, a size, a speed, how bright), a switch or a slider
  on the page, for a while, answers it faster than rounds of
  pictures: "Sound", below, does this for how loud each sound is.
  Show the number it is at, so that they can send it back to you. A
  setting in the address (`?tour=courtyard.portal&paint=off`) is
  kept as the stops change, so two links can show the two ways. When
  the choice is made, write the number into the code and take the
  control out.
- **One question at a time, and the smallest thing that settles it.**
  One tree stood in an empty glasshouse settles how big the trees
  are, and the garden is then designed round a tree that is known to
  be right. A whole garden built first is expensive to think again
  about. Small is not rough: the one tree must be finished enough to
  judge what standing under it is like.
- **Afterwards.** Keep the tours that show something the owner agreed
  to, and take out those of trials that were dropped. Write in
  `docs/DESIGN.md`, with the thing itself, which link shows it
  (`?tour=courtyard.portal`: the part after the address, which is
  the same wherever the site is served), so that whoever changes it
  later can look at the same view. That belongs there and not in
  this file, which is for how to work here. A tour on the published
  site can be opened by anyone who has its address: put nothing in
  one that is not for visitors to see.
- `npm run test:tour` checks the bar and the three stops of the
  template's own tour, at a desktop's shape and a phone's, and leaves
  pictures in `shots/`. When you change the tours, change
  `test/tour.json` and `test/tour-phone.json` to match, or let them
  go with the template's tour if you take it out.

## Figures of a visitor's own

Someone who has joined in may bring a figure of their own, in a file,
and be seen in it here and in every site that takes them.
`node_modules/wwwad-core/docs/AVATARS.md` has the whole of it: what a
file must be, the limits, and what is known against it. This site
takes them: `place.json` says `"avatars": true`. **To turn them off,
take that line out** and update the site: the row in the You panel
goes, and everyone is drawn as the courtyard draws anyone.

- **What a visitor does.** In the You panel there is a row: what
  they are wearing and how heavy it is ("Your avatar: walker.glb, 702
  triangles", or "Your avatar: site default"), "Choose a file", "From
  an address" and "Take it off". A file chosen goes to this site's
  server at once, which checks it, and the row says how heavy it is
  or why it was not taken. They are seen in it when they press
  Change, as with a new name or colour, and Cancel forgets it. Their
  browser keeps the file, for this site, and sends it again by
  itself when the server has forgotten it. What a visitor reads
  calls it an avatar; these notes say "figure" for the thing you
  draw. **The box for joining in is the same panel**, with the same
  row: someone who has signed in chooses a figure there, sees it,
  and is in it from the moment they press "Join in".
- **A figure from an address.** "From an address" shows a box and a
  "Fetch" button: the visitor's own page reads the file from where
  they keep it, and then it is as a file from their device is. Only
  `https`, and only from a host that lets other sites' pages read
  from it. Your server is never told the address and asks nothing of
  anywhere. Nothing of this is yours to build.
- **Seeing themselves.** While the You panel is open, or the box
  for joining in, the list your drawing is handed has one more in
  it (so your drawing must not wait for the visitor to have joined
  in): the visitor's own figure,
  marked `v.self`, as the panel has it at that moment (the colour
  picked and the avatar chosen, before Change), turning, and
  standing, walking and running by turns. The shared code stands it
  in the part of the view the panel leaves free and draws a frame
  round it. This site asks for it with `self: true` where it calls
  `wwwadVisitors`. It takes your own figure to be as tall as
  `headHeight`, where its name goes: if you change the figure, keep
  that true, or it will stand out of its frame. **The frame is yours
  to dress**, in `src/page.html`'s styles: it is an element with the
  class `wwwad-self`, a plain pale line as it comes, and a border of
  your own on it, as wide as you like, makes it a picture frame or
  carved stone or whatever suits your place (wwwad-core's
  `docs/AVATARS.md`, "Seeing yourself"). Give it no background: the
  figure is drawn underneath and would be covered. **The scene
  inside the frame is washed out** by a pale sheet behind the
  figure (`wash` in `src/80-visitors.js`, laid across `v.square`,
  which the shared code gives): change its colour to suit, and keep
  it drawn just before the figure. **It is drawn over
  everything here**, walls included, since the shared code does not
  know where a wall is:
  see `ownMaterial`, `overAll` and `ownPlain` in
  `src/80-visitors.js`. If your drawing does something to everyone
  in the list (a light each, a count), decide what it does with
  `v.self`. It is not in `net.visitors`, and nobody else is told of
  it. To turn it off, take `self: true` out.
- **Seeing from its eyes.** Someone drawn as a cat who still sees
  from a person's height looks down on everyone, and everyone else
  sees a cat staring at their knees. So the view is from the eyes of
  whatever the visitor is seen as. The shared code tells this site
  what that is (`worn`, where `src/80-visitors.js` calls
  `wwwadVisitors`), and one line hands it to the walking library:
  `walker.setBody({ eye: figure.eyes, fore: figure.fore, aft:
  figure.aft })` for a figure of their own, and for yours the next
  entry. The
  walking library does the rest: the view moves to the eyes over a
  moment and is never lower than 0.35 m; a figure longer than it is
  wide is kept out of walls from nose to tail; and near a wall the
  view is from further back, so that it is never from inside one.
  A file says where its eyes are with a node called `eyes`
  (wwwad-core's `docs/AVATARS.md`); one that does not is taken to see
  from nine tenths of its height. **The body's width, step and drop
  do not change**: a cat goes where a person does, and no further.
  **Look at it** if your place has low things a person's view never
  met: the underside of a table, a gap under a counter, a step drawn
  higher than it is walked. **Keep the camera's near limit at 0.1 m
  or less** (`src/00-setup.js`, the third number where the camera is
  made): the view comes within a body's radius of a wall, and nearer
  still to whatever stands out from a wall and stops nobody. At 0.25
  m one site's cat saw into the base of a pilaster.
- **Your own figure's eyes, and every visitor's own height.** This
  matters whether or not the site takes avatars: people see at once
  when a gaze misses them. Two things have to be true. `EYES` in
  `src/80-visitors.js` is where your figure's eyes are, in metres
  above its feet at its middle size (the visor, here): **change it
  when you change the figure**, and `src/90-walk.js` begins the view
  there. And no two visitors are drawn the same height: the shared
  code makes each one's figure a little larger or smaller (`v.s` and
  `v.tall`, from 9 per cent shorter to 8 per cent taller together),
  and `worn` is handed how yours is drawn for this visitor, as
  everyone else's page draws it: `drawn`, which is `{ s, tall,
  colour }`. The line here puts the view at `EYES * drawn.s *
  drawn.tall`. It is called each time they come in, and a change of
  name or colour is a coming in.
- **Show where each visitor is looking, up and down as well as
  round.** People read each other's gaze, and a figure that stares
  level while its visitor looks up at a tower, or down at someone
  smaller, tells the others something false. The page sends how far
  up or down its visitor looks (the fifth number of `me` in
  `src/80-visitors.js`), and each entry has it as `v.pitch`, in
  radians up from level, already eased from one message to the next.
  Here the head and its visor tip about the neck by that much
  (`headAt`), up to `NECK_MOST`, 34 degrees: a visitor may look
  nearly straight up or down, and a neck does not go that far.
  **Keep it when you draw your own people.** Three things make it
  show: something on the front of the head that moves when it tips
  (a visor, glasses, a hat's brim, a face); a turn about the neck,
  not about the feet or the middle of the head; and a look at it
  from the side as well as from in front. A figure with no head,
  such as a fish, turns its whole body. `npm run test:gaze` checks
  that the other page is told and that this site's figure tips as
  far, and leaves pictures in `shots/`; its top says what to change
  when the figure is yours. What it does not do: the view still
  comes from `EYES` whichever way the head tips. A figure of a
  visitor's own is tipped by the shared code, if its file hangs its
  `eyes` from a head bone: the points `step` gives you are already
  tipped, and there is nothing for you to do.
- **If your figures differ in another way**, say so there. A site
  that draws a tall build for one colour and a short one for another
  (and whose `dress` sets `v.s` and `v.tall` itself) works the
  height of the eyes out from `drawn.colour` in that line, in the
  same way its drawing picks the build. Two visitors in such a site,
  with every view at one height, could not meet each other's eyes
  (29 December 2026). `drawn.s` and `drawn.tall` are as your `dress`
  left them: it is called for the visitor's own figure too, with
  `v.self` true and no `v.el` or `v.person`.
- **What the server does.** It checks each file, keeps the figures it
  has taken in memory (at most a hundred, and none on disk), and
  serves each to the pages that are to draw it. A restart forgets
  them all, and the pages send them again. Only people who have
  joined in, and bots the owner has let in, can send one: five
  straight away, then one every thirty seconds.
- **What the shared code does in the page.** It learns from the
  server who wears what, fetches each figure, checks it again, picks
  its movement from how fast its wearer is going (standing, walking,
  running), plays it so that the feet keep step with the ground, and
  works out where every point of the figure is, each frame. It puts
  the wearer's name over the figure's own top. It makes the row in
  the You panel.
- **What this site does**, in `src/80-visitors.js`: someone wearing
  one has `v.avatar`. The site asks it for the points
  (`v.avatar.step(v.speed, dt)`), puts them in a mesh of that
  wearer's own, and stands the mesh where they are, turned the way
  they face. Everyone else is drawn as before. If the points come
  back `null` the figure could not be worked out, and that person is
  drawn as anyone is. `v.avatar` is `null` for the first moments
  after someone arrives, while their figure is fetched: they are
  drawn as anyone is until it comes, and then change.
- **What is yours to change:** the material. Here it is flat colours
  under the place's two lights. A place drawn in ink, or in fog, or
  lit from below, should draw these figures in its own manner too:
  that is the point of handing a site the numbers and not a finished
  picture. Keep the figure's colours unless your manner has none: they
  are its owner's choice. The row in the You panel takes its buttons'
  looks from the class the chat's buttons have here (`chip`).
- **What is not yours to change:** the figure's size and shape. It
  arrives at the size it is allowed (at most a metre wide, two tall
  and two long). Do not scale it, and not by `v.s` and `v.tall`
  either, which are for your own figures.
- **Do not work out figures nobody can see.** The points of someone
  outside the camera's view are not asked for here, and that is most
  of what a crowd costs. Keep that if you rewrite the drawing. Nothing
  limits how many are drawn.
- **A figure is a stranger's choice of shape and colours, and nothing
  else.** It carries no text and no pictures, and the numbers have
  been checked twice, by the site's server and in the page. A
  wearer's name is still untrusted text, as ever, and so is the name
  of a file and anything the server says of one: the shared code
  shows those as text.
- **A figure is not private.** Who wears which is told only to people
  who have joined in. But the server gives a figure to anyone who
  asks for it by its address, signed in or not, and the address is
  made from the file. Do not tell a visitor otherwise.

To see them: `npm run test:avatar`. Its first part stands four
made-up visitors in the courtyard, wearing the shared code's four
test figures, and writes `shots/avatars_standing.jpg`,
`avatars_walking.jpg`, `avatars_running.jpg`,
`avatars_walking_from_the_side.jpg` and `avatars_two_without.jpg`.
Its second part runs the real server: someone comes in wearing a
figure (`shots/avatars_joined_up.jpg`), and a visitor puts one on
through the You panel (`shots/avatars_you_panel.jpg` and
`avatars_you_panel_phone.jpg`, in each of which the figure they have
chosen should stand in its frame, clear of the panel). Last, wearing
the cat, the visitor's view should have dropped to her eyes: the
test checks that it has, and writes `shots/avatars_from_its_eyes.jpg`,
the other visitor seen from a third of a metre above the ground.
**Look at
them** after any change to how figures are drawn, or to the panel:
the checks count triangles and cannot tell a figure from a heap of
them. `test/site.cjs` says where the four stand and where they are
seen from (`avatars`): move those if your place has no clear floor
there.

## Pictures, models and sounds

The page is one file, and what would make it heavy is kept out of it:
a picture, a model or a sound is an ordinary file beside the page,
which the page asks for once it has started. The template has one, as
the example to copy: the picture of the Interstice in the portal's
doorway. The whole account is
`node_modules/wwwad-core/docs/STATIC.md`. In short:

- **Where the files go.** `static/pictures/`, which `place.json` lists
  under `"static"` with the name `pictures` and the address
  `/static/pictures/`. For another kind of file, add a folder and an
  entry of its own (`static/models`, say, named `models`, at
  `/static/models/`). They are committed with the rest.
- **How the code asks for one.** For a picture to put on a surface,
  `picture('name.jpg')` in `src/00-setup.js` gives a promise of a
  texture. For anything else, `wwwadStatic('models', 'hall.glb')` gives
  the file's address, for whatever loads it. Never write the address
  out by hand: the build puts the addresses from `place.json` into the
  page, and they are relative to the page on purpose.
- **A file arrives after the page, or never.** Draw what uses it
  without it first, and leave it all right like that: the doorway is a
  sheet of light until its picture comes. Whatever loads a file must
  add a promise to `arriving` (as `picture` does) that settles when the
  file has come or been given up, and must not let a failure go
  uncaught.
- **Opened straight from disk, the page gets none of them.**
  `dist/index.html` opened as a file, with no web server, starts and
  can be walked, and the doorway stays a sheet of light: a browser will
  not let a page opened from disk read other files into its scene
  (seen in Chromium). To see a file in its place, serve the site:
  `npm run serve`.
- **The tests.** A file that the page asks for and does not get fails
  `npm test`, so a name typed wrongly is found there. The tests also
  hold every file back, and the place must still start
  (`npm run test:page`). `test/door.json` and `test/door-without.json`
  are the two specs to copy for something new: each asserts what the
  page reports and takes pictures, the second with `"noStatic": true`.
- **Look at it both ways**: with the file, and with `"noStatic":true`
  in the spec, which is what a visitor sees until it arrives.

  ```
  npm run shot -- '{"shots":[{"out":"shots/door.jpg","walk":[4.5,0],"yaw":270}]}'
  npm run shot -- '{"noStatic":true,"shots":[{"out":"shots/door_without.jpg","walk":[4.5,0],"yaw":270}]}'
  ```
- **Size.** A file is downloaded by every visitor, often on a phone.
  The site's own server also sends each file whole and gives it ten
  seconds to go, which suits pictures and small models and not big
  files (`STATIC.md`, "What the server is not good at"). Say so to the
  owner before adding anything of more than a megabyte or two.
- **What is already there.** `static/pictures/interstice.jpg` was
  made in the Interstice's own repository; `docs/DESIGN.md` says how.
  A picture of someone else's place is theirs: ask before using one.

## Sound

The template makes no sound of its own. (It has voice chat, which is
people's own voices: "Voice", below.) If the place is to have some,
played from files in `static/` or made in the page:

- **Give it to the sound controls; do not add a button for it.** The
  loudspeaker at the top right is the one switch for everything a
  visitor hears, and its menu gains a slider for the place's sound
  beside the one for voices. `src/85-sound.js` has the two lines to
  fill in (`background`, `backgroundLabel`), and
  `node_modules/wwwad-core/docs/VOICE.md`, "A site with a sound of its
  own", says exactly when your function is called and with what, and
  how loud to make it beside people's voices. Then add `ownSound` to
  `voice` in `test/site.cjs`, and `npm run test:voice` checks that
  the loudspeaker and the slider work your sound.
- **You cannot hear it, and must say so.** The owner's ears are the
  only test of whether a sound is any good, or can be heard at all.
- **Ask the owner to listen three ways before calling a sound done:**
  on a phone's own speaker, on a desktop, and through headphones. A
  small speaker gives almost nothing low and is loud in the middle;
  headphones show low tones that no speaker did. Ask what they hear
  of each sound by name, the ones they cannot hear included: two
  sounds playing together are easily taken for one.
- **To balance several sounds against each other, give the owner a
  slider for each, for a while.** When the place has more than one
  sound of its own (wind, gulls and a band; footsteps, a choir and a
  building that creaks), do not guess how loud each should be, and
  do not go round after round of "a little quieter". Add a temporary
  panel with one slider for each sound, each multiplying how loud
  that one sound is, and each starting where your code now has it.
  The owner walks the place with it and sets them by ear, on the
  three kinds of device above, then tells you the numbers. You write
  those into the code as the levels, and take the panel out or hide
  it. **Suggest this yourself:** the owner may not think to ask.
  Four sites made from this template set their mix this way in
  December 2026, and their owner asked for it to be written here.
  - Each slider works one part inside your sound. The whole still
    goes through `background` and the `level` it is given, so the
    loudspeaker and the menu's slider for the place's sound work as
    they did. Do not put your sliders into the shared menu, and do
    not change it.
  - Show its number beside each slider, and give one button that
    copies them all, so that none is misread on the way to you.
  - Show the panel only when it is asked for (by something in the
    address, say), so that the owner can use it on the deployed site
    and on a phone, and no visitor meets it. Under test it is not
    shown and changes nothing.
  - Do not keep what the sliders were set to between visits. The
    numbers belong in the code. A slider remembered in the owner's
    browser would be applied on top of them afterwards, and the
    owner would hear a mix that nobody else does.
  - This is the balance among your own sounds. How loud they are
    together beside people's voices comes after, and is the shared
    menu's own two sliders and "Copy settings as JSON": "Voice",
    below.
- **Change the sound itself one sound at a time** (its pitch, its
  rhythm, what it is made of), and give the owner each change as
  before and after. Sliders settle how loud; they do not say whether
  a sound is any good.
- **A browser plays nothing before the visitor's first key, click or
  touch.** Start sound then. Under test, make none unless the test
  asks for it.
- **Some of it can be measured between listenings.** The tests'
  browser does run sound: an expression in a spec for `npm run shot`
  can put an `AnalyserNode` on any part of it and read how loud that
  part is and which pitch is strongest. That compares one sound with
  another and shows that a sound is there, and says nothing about
  whether it is good. A spec runs with the page's own frame loop
  stopped, so one that measures sound over time has to drive the
  page's frame itself.
- **A test that listens at set moments must not set its timers in
  the turn that makes the sound.** Making many sounds can take the
  tests' browser most of a second, and moments reckoned in that same
  turn, from the sound's clock, come out late by as long as the turn
  took: one site's test heard the second note of a phrase for its
  first, about one run in three. What cured it there: make
  everything first; start the sound a second or two ahead, in a turn
  of its own; arrange the listening in the turn after; have each
  listener wait by the sound's clock (`currentTime`), looking again
  when its timer fires, and not trust one `setTimeout`; and count a
  reading that still came late as late, not as a wrong note.

(That the tests' browser runs sound and an analyser reads it was seen
with this template in December 2026. The rest is what one site made
from it learned by doing, over about ten rounds with its owner. Why
the timers came late was not proved: what fits what was measured is
that the sound's clock, as a page reads it, does not move during one
turn of script.)

## Voice

People who have joined in can talk: each hears the others nearby,
quieter with distance and from the side they are on. It is
`wwwad-core`'s shared code, and
`node_modules/wwwad-core/docs/VOICE.md` is its guide: read "The page's
side" before changing anything here. What this site holds of it:

- `place.json`: `"voice": {"radius": 12}` turns it on, and says how
  many metres a voice carries. Take the entry out and there is no
  voice: the loudspeaker and the microphone are then not shown (unless
  the place has a sound of its own, when the loudspeaker stays for
  that). The guide lists the other settings and what voice costs the
  server in traffic.
- `src/85-sound.js`: tells the shared code about this place. Where
  the visitor is, where the others are, which way is the visitor's
  right, and, when you have them, the numbers for how the place sounds
  and the place's own sound.
- `src/page.html`: two empty elements, `#sound` in the row of buttons
  and `#soundBox` under it, which the shared code fills.
- `build.mjs`: lists `wwwad-icons.js`, `wwwad-voice.js` and
  `wwwad-sound.js`, in that order.
- `test/site.cjs`: `voice`, where the test's two visitors stand.

**Rules for voice.** These are about people's microphones, so they are
not the owner's to waive lightly: raise it with them if a change would
touch one.

- **Only the visitor turns their microphone on, by pressing its
  button, in this visit.** Never from a setting remembered from last
  time, never from anything in a link, never from your own code. The
  shared code keeps to this; do not write anything that presses the
  button for them or calls `sound.microphone(true)` or
  `voice.speak(true)` unasked.
- **Nothing a microphone picks up is kept, logged or sent anywhere
  but to the people nearby.** Do not add code that records, measures
  or forwards it.
- **A voice you make quieter or silent is not made private.** If
  you tell the shared code about your walls ("What is yours to
  change", below), the voice is still sent to every page within the
  radius, and a page that is not ours could play it. Never say or
  suggest to a visitor, in the page or in the place's own story,
  that a wall, a door or a room keeps what they say from anyone.
- **Do not change how the buttons and the menu behave**, and do not
  patch the shared files. If something about them seems wrong, tell
  the owner, and note it in `TEMPLATE-NOTES.md`.

**What is yours to change:**

- The radius, in `place.json`. A visitor hears a voice at full within
  a metre and a half, fading evenly to nothing at the radius. The
  distance is a straight line and knows nothing of walls or floors:
  someone in a room is heard by someone on its roof, or outside its
  wall, if they are that near. Tell the owner so when they choose a
  radius for a place with rooms above or beside one another, and
  that the next point is what can be done about it.
  `fullWithin` in `src/85-sound.js` changes the first number, for a
  place whose visitors are usually further apart.
- What a wall, a floor or a door does to a voice. The template has
  none of this, and a place of open ground needs none. A place with
  rooms may give `wwwadVoice`, in `src/85-sound.js`, a function
  called `between`. It is asked about each voice being played, with
  where the listener and the speaker are, and answers with up to six
  numbers that make that one voice quieter, duller, centred or dry:
  a wall, a floor, a shut door, a place with no air, a radio.
  `node_modules/wwwad-core/docs/VOICE.md`, "What lies between two
  people", is the guide, with an example, what each number does,
  and how soon a change is heard. Read all of it first: it is short.
  The geometry is yours: which rooms there are, and whether a line
  from one person to another crosses a wall, the shared code cannot
  know. Raise it with the owner before you build it, since it
  changes who hears whom, and **the numbers are the owner's, by
  ear**, as the reverb's are: start from the guide's and say that
  you cannot hear them. Do not make it the only sign of a wall.
- How the place sounds, and how loud people's voices are in it:
  `SOUND_SETTINGS` at the top of `src/85-sound.js`. **You cannot hear
  it, so these numbers are the owner's.** They move the sliders in
  the sound menu while someone talks to them (the two at the top for
  how loud voices and the place's own sound are, the ones under
  "Advanced" for the reverb), press "Copy settings as JSON", and give
  you what it copied. You put it into `SOUND_SETTINGS` whole, as it
  came: every number in it has a use, and the file gives it to both
  pieces of shared code. Then ask the owner to press "Reset the mix"
  in their own browser, or they hear the mix twice over (and so does
  anyone else who moved those two sliders while it was tuned); and
  "Reset advanced", so that their browser follows the site from now
  on. Do not choose these numbers yourself and call
  them good, and do not make a quiet place louder to meet voices:
  `voicesPercent` is what brings voices down to it.
- Where the notice and the menu sit, and the colours: rules for
  `#soundBox` in `src/page.html`, and the `--wwwad-...` colours there,
  which the chat box shares. To colour the sound controls and not the
  chat box, set those variables on `#sound` and `#soundBox`, not on
  `body`. On a narrow screen the menu opens just under the row of
  buttons, over the title where it has moved down: that is as the
  template has it. If your title is more than bare words (a plaque, a
  picture), move `#soundBox` down below it on a narrow screen.
- Whether the site has voice at all (above).

**The buttons at the top are pictures.** The sound controls draw
theirs. Places and Full screen are this page's own buttons, written
in `src/page.html` as buttons of words, and `src/90-walk.js` gives
each its picture with `wwwadIcon` (from `wwwad-core`'s
`wwwad-icons.js`; its top lists the pictures there are). The words
become the button's name for a screen reader. A button of your own in
that row wants a picture too, or it will look odd beside the rest: if
none of the pictures fits, tell the owner, and keep words for now.
Code that changes what such a button says must set its `aria-label`,
not its text, or the picture is wiped. For someone who has joined in
the row is five buttons, about 235 px wide: on a narrow phone the
title at the top left moves down out of its way (the rule for `#mark`
in `src/page.html`). A longer title needs that rule to start at a
wider screen: `shots/voice_phone.jpg` shows the row at its widest.

**Testing it, and what the test cannot tell you.** `npm run
test:voice` starts the real server and two browsers, one with a sound
file for a microphone. It shows that a voice gets from one page to the
other, is played, and comes from the correct side, and it takes three
pictures of the controls (`shots/voice_desktop_menu.jpg`,
`shots/voice_phone.jpg`, `shots/voice_phone_menu.jpg`): look at them. When the place changes, the
spots in `voice` in `test/site.cjs` must still be on open floor,
within the radius of each other, with nothing said there about which
way is right that is no longer true. If "which side" fails after you
changed the camera, `right` in `src/85-sound.js` is the place to
look. If you have given the shared code a `between`, list pairs of
spots as `between` under `voice` there, with what should be heard at
each (the same distance through a wall and through its door, say),
and the same test checks them: the guide, "Testing it in your site".

**It cannot tell you how anything sounds, or that a real microphone
works.** Say so to the owner, and ask them to try it:

- on a server with sign-in set up, since only someone who has joined
  in can speak or hear. On `npm run serve` with no sign-in settings
  everyone is a watcher. In a place with no sound of its own, a
  watcher is shown no loudspeaker and no microphone. In a place with
  a sound of its own, a watcher has the loudspeaker, for that sound,
  and its menu holds the one slider for it: no "Voices", no
  "Advanced" and no microphone. Neither is a fault, and neither is a
  trial of voice: tell the owner which they will see, or the menu
  looks as if half of it is missing.
- at an `https` address (or `localhost`). A browser gives a microphone
  to no other kind of page.
- with a second person, or a second device in another room. Two
  devices in one room hear each other through the air as well, which
  muddles what is being judged.
- on a phone as well as a desktop.

Ask what they heard by name: the other voice at all; quieter as they
walked away, and gone by the radius; from the left when the other
person was on their left.

**Say, in the same message, how their settings get back to you.** The
trial is when the owner can set how the place sounds ("What is yours
to change", above), and they will not know that the menu can hand
you its numbers unless you say so. Something like this, with the
part in brackets for a place with a sound of its own:

> Both of you sign in and join in, at the site's `https` address (or
> `localhost`). Turn the sound on, and open the menu with the arrow
> beside the loudspeaker. While the other person talks, set how loud
> voices are with the "Voices" slider [and how loud the place's own
> sound is with the slider above it], and open "Advanced" to set the
> reverb. When it sounds right, press "Copy settings as JSON" at the
> bottom of "Advanced", and send me all of what it copies. Someone
> who has not joined in sees no "Voices" and no "Advanced".

What they send goes into `SOUND_SETTINGS`, whole. Once the site is
running with it, ask everyone who moved a slider during the trial to
load the page again and press "Reset the mix" (it reads "Reset the
volume" in a place with no sound of its own) and "Reset advanced".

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
- `src/40-scene.js` **the place itself. Start here.**
- `src/60-portal.js` the portal: where it leads and when a visitor is
  in it.
- `src/70-tour.js` tours: views for the owner to look at, opened by
  the page's address ("Showing the owner", above).
- `src/80-visitors.js` how other people are drawn, both as this
  place's own figure and in a figure of their own ("Figures of a
  visitor's own", above), and the join to the shared visitors code.
- `src/85-sound.js` the join to the shared voice chat and sound
  controls ("Voice", above).
- `src/90-walk.js` the places, the join to the walking library, the
  pictures on the Places and Full screen buttons, the frame loop, and
  the hooks the tests use.
- `static/` files served beside the page, each folder listed in
  `place.json`. They are not built into `dist/index.html`.
- `leftovers.mjs` lists what is left of the template's own names
  (`npm run leftovers`): for after the site has been named.
- `TEMPLATE-NOTES.md` notes for the template's keeper (see the top of
  this file).

The tests need the page to keep certain elements and hooks
(`node_modules/wwwad-core/docs/TESTING.md` and
`node_modules/wwwad-walk/docs/TESTING.md` list them). If a shared test
fails after you renamed something in the page, look there first.

## Helping the owner put the site on the web

There are two guides: `docs/PYTHONANYWHERE.md` (an account on
PythonAnywhere; suggest this first) and `docs/DEPLOY.md` (a machine of
their own). Read the whole of the one they choose before starting.

- **You will usually not be on the machine.** The commands run in the
  owner's PythonAnywhere console or on their server, typed by them.
  Give one step at a time, each command in a command block, say what
  it should print, and wait for them to tell you what happened.
- **Follow the guide; do not improvise a different way.** The steps
  were tried in that order. If one fails, ask for the exact output and
  work from that and from the logs the guide names.
- **Push first, with the site's real name and port in it.** The guide
  clones the owner's repository, so what is not pushed is not
  deployed, and it copies `deploy/nginx.conf` and the service file
  straight out of the clone: the address, the port and the site's
  name in `deploy/` and in the guide must be the real ones, committed
  and pushed, before the first command is run on the machine.
  `npm run leftovers` lists any of the template's that remain.
- **Never ask to see a secret**, the API token included, and never ask
  for a command's output when that output would show one. The guides'
  commands write secrets to files without showing them; keep it so.
- **A command that waits for something to be typed gets a command
  block to itself**, as the guides' prompts for the Google keys have.
  Pasted together with the lines after it, such a prompt can take the
  next line as its answer.
- **Ask whether the machine already runs a World-wide WAD site, or
  anything else behind nginx,** before starting `docs/DEPLOY.md`. Its
  first section is for a new machine and replaces nginx's
  configuration. A site added to a machine that is already set up
  starts at "Installing", with a port of its own. Ask too what
  provides `https` there: where a web server in front of nginx does,
  step 5 ends after the site's file. The guide has commands that show
  what such a machine has, and print no secret: start with those.
- **Ask who is to serve the static files, every time, before the
  settings are written.** On a machine of the owner's there are two
  ways (`docs/DEPLOY.md`, "The picture, and other files beside the
  page"), and the choice is theirs, not yours. If they do not know
  what is being asked, explain it and say what each costs:
  - *The site's own server.* Nothing to set up, and nothing that can
    be set up wrongly. It sends each file whole and gives it ten
    seconds to go: fine for pictures and small models, not for big
    files.
  - *nginx, in the server's place.* What a web server is for: it
    sends big files well, and part of one when asked. It costs a line
    in the settings file and a block in the site's nginx file, and the
    user nginx runs as must be able to read the folder.

  Say which the machine's other sites use, if it has any (the guide's
  commands for looking at the machine show it), and which you would
  choose. On PythonAnywhere there is nothing to ask: that guide has
  the site's own server send them.
- **When something does not answer, find which part.** "Checking it"
  in `docs/DEPLOY.md` asks the site's server, then nginx, then the
  public address, and its check of sign-in prints the address Google
  will send people back to and nothing else. Ask for that, not for the
  whole address the server sends people to.
- **Where a guide says something is untried or not known, say so** to
  the owner before they rely on it, and if a step turns out wrong,
  correct the guide in the same piece of work.
- **Have the owner check the static files for real, once the site is
  up.** The tests here serve them from this machine and prove nothing
  about the deployed site. Each guide has the check: a command that
  asks the site for a file from each folder and compares it with the
  one in the repository, and then a look at the place in a browser, on
  a phone too. The portal's doorway shows a tower drawn in ink when its
  picture has come, and a plain sheet of moving colour when it has not.
- **When the owner opens the site to everyone, tell them about a
  privacy page.** A site for a few friends needs none, and you are
  not to press one on its owner. A site that strangers can sign in
  to holds their email addresses in its log, and its owner should be
  able to say so. So, at the step that opens the site (each guide has
  it), tell the owner three things and leave the choice to them:
  - that the site can show a "Privacy" link in the row of buttons at
    the foot of its page, for a watcher and for someone who has
    joined in alike, if they give you the address of a page: it goes
    in `PRIVACY` in `src/80-visitors.js`, and with none there is no
    link;
  - that wwwad-core's `docs/PRIVACY.md` lists what the shared code
    keeps, logs, stores in a browser and sends to anyone, and what is
    theirs to find out (the web server's log, how long logs are
    kept, backups, what the page fetches from elsewhere, any bot);
  - that https://wwwad.gpjt.dev/privacy.html is such a page, written
    from that list for seven sites.

  Offer to draft the page from that list and from this site's own
  code. Say plainly what you could not check: you cannot see the
  machine. The page is the owner's, in their name, and where it is
  kept is up to them. **Do not write that anything is private that
  is not**: a voice behind a wall is still sent, a figure of a
  visitor's own is served to anyone who asks, and chat goes to the
  whole place.
- **When the site is up and checked, tell the owner about
  `TEMPLATE-NOTES.md`**: that it is there, what you have written in
  it, and that the template's keeper would be glad of it (the file's
  top says where to send it). Go through it with them first for
  anything of theirs that should not leave. You ask; the owner
  decides, and the owner sends it.
- **When the site is up and checked, tell the owner how it gets
  joined to the others.** The portal leads to the Interstice, which
  has a doorway to every site; a doorway there to this site is asked
  for with an issue on `gpjt/interstice` (`README.md`, "Portals", has
  what to put in it). Offer to take the picture it asks for and to
  write the issue's text. The owner opens it: it is their address
  and their name. When the answer comes, put the place it names in
  `arrive` (`src/60-portal.js`) and in `asks` (`test/site.cjs`).

## Things that are easy to get wrong

- Drawing a thing does not make it solid, and does not make it a floor.
  `block` adds a collider unless told `{ solid: false }`; only
  `standOn` and `steps` add floors.
- A visitor cannot go where there is no floor under them. Leaving the
  floor out is how the template keeps people from under the steps.
- Where one floor is above another (a bridge over a path, an upstairs
  room), putting a visitor at a spot puts them on the highest floor
  there. To mean a lower one, give its height: a sixth value in a
  place in `PLACES`, `"under"` in a picture
  (`{"walk":[4,-3],"under":0}`), the fourth argument of `__dbg.walk`
  in a route (`__dbg.walk([4,-3],[4,2],undefined,0)`). Give routes
  both over and under.
- Building a floor over something changes the meaning of what is under
  it. Every place, route and picture at that spot that gave no height
  now means the new floor: a place moves up a storey, and a route sets
  off from the wrong level and ends somewhere odd though nothing on
  its way has changed. When you add a floor above anything, give the
  height to each place, route and picture beneath it in the same piece
  of work. Two things are there to catch it: a route's result has
  `y0`, the height it set off from, and `npm run test:page` checks
  each place's height against `place.json`.
- A collider stops anyone whose body is level with it, whichever floor
  they are on: it is passed over or under only if its top is no more
  than 0.3 m above their feet, or its bottom more than 1.75 m above
  them. So a rail on a bridge must not reach down to the path beneath,
  and the path's own floor must still be there under the bridge.
- A doorway is narrower to walk through than it looks. A visitor is a
  circle 0.38 m in radius, so an opening 1.6 m wide leaves their
  middle 0.84 m of room. Give a route that comes at it from an angle
  and one that hits the jamb, not only one down the middle.
- A portal's test for "walked in" must end on the far side of the
  doorway as well as the near (`src/60-portal.js`). In the courtyard
  nothing is behind the wall. Once something is, a test with no far
  side takes whoever walks past behind it.
- A watcher (someone who has not signed in) is not shown people as
  they are. The server gives each person a number for a name and a
  colour picked at random, and picks again whenever that person joins
  in afresh, which changing their name or colour does. So check how
  visitors look to each other from two browsers that have both joined
  in. From a signed-out window the colours look wrong, and are meant
  to.
- A visitor's `id` is theirs for one stay: it is new when they come
  back, and when they change their name or colour. So is the number
  handed to `dress`, which is made from it (`dress` is where a site
  gives each new visitor what its figures need: see the top of
  `node_modules/wwwad-core/client/wwwad-visitors.js`). If a figure has
  something that should belong to the person, such as which of several
  characters they are, take it from their colour or name, and by the
  same rule wherever else it shows.
- Two boxes of different colours that meet edge to edge can show a
  hairline of sky between them. Let one lap a little into the other.
- A static file's name must be right to the letter, capitals included.
  `Sign.PNG` is not `sign.png` on the machines sites are served from,
  whatever the machine it was made on says. A file or folder whose
  name starts with a dot is never served.
- A picture's colours come out wrong unless the texture is marked as
  holding screen colours (`texture.colorSpace = THREE.SRGBColorSpace`,
  which `picture()` does). A picture that is not lit, like the one in
  the doorway, goes on a `MeshBasicMaterial`.
- three.js is loaded from a CDN at the version in `src/page.html`'s
  import map. Keep it the same as `three` in `package.json`: the tests
  serve it from `node_modules`.
- A heading of 0 looks north, along -Z, and positive turns left (west).
  The page's own angles are radians; `PLACES`, `place.json` and the
  protocol use degrees.
- The server does not know where the walls are. Only this page keeps
  people out of them.
