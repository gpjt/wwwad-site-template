# Figures of a visitor's own

This is one of the guides that `AGENTS.md` points to: read it before
working on what it covers. The rules in `AGENTS.md` hold here too.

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

