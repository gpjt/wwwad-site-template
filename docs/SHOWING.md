# Showing the owner

This is one of the guides that `AGENTS.md` points to: read it before
working on what it covers. The rules in `AGENTS.md` hold here too.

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
   "commit it" (`AGENTS.md`, "Rules").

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

In the order you will come to them:

- **On the first day, settle how the owner will look at work in
  progress.** Ask which device they will mostly look on, and whether
  it can reach this machine. `README.md`, "Looking at work as it is
  made", has how the working copy is served to a phone. Which network
  the machine is opened to is the owner's decision, **and the address
  is theirs: do not write it in the repository**, nor the machine's
  name. Before you send a first link, check that the server answers
  at it, with the page you have just built. If their device cannot
  reach this machine at all, send pictures (`npm run shot`) and say
  that a link would be better.
- **One question at a time, and the smallest thing that settles it.**
  One tree stood in an empty glasshouse settles how big the trees
  are, and the garden is then designed round a tree that is known to
  be right. A whole garden built first is expensive to think again
  about. Small is not rough: the one tree must be finished enough to
  judge what standing under it is like.
- **Decide where the owner will stand as you decide what to build.**
  Ask yourself from where the thing will be judged, and what must be
  in view together for that. It often changes what you build.
  Something that passes, and a thing that records its passing, want
  one view with both in it and one close on the record, both at the
  same moment. Sometimes what is to be judged is going from one spot
  to another (through a doorway, round a corner, past something that
  hides something else), and no view from one spot shows it: start
  the owner where the movement starts, and say what to do.
- **Choose the views that help them judge it.** A tour is a list in
  `src/70-tour.js` and a view is a row of it, a stop; the top of
  that file says all that a stop can hold. `?tour=courtyard.portal`
  after the page's address opens the page there, alone, with arrows
  to the tour's other stops. Every stop is there because it helps
  the owner judge something. Sometimes that is one stop; a walk
  through a new part of the place may be twelve. Do not make a tour
  because this guide says to: a lamp moved a little is one link to a
  stop that is there already, and a sentence. For a thing nobody can
  walk close to, a stop can bring the view nearer (`zoom`). For
  something that moves, give the stop a time (`t`) a second or two
  before the moment worth seeing: the owner sees it at once, and
  again by pressing the stop's name. That works because every moving
  thing here goes by the page's one clock, which a stop can set. If
  you make something go by the time of day, so that all visitors see
  it together, give it a clock that a tour can set as well, and see
  that all that depends on the moment agrees when it is played again:
  the train, the pen that records it, and what is already drawn on
  the paper. Sound too: whatever plays by that clock has to be told
  that the clock jumped, or it plays the end of the thing on being
  put back and then nothing. **A stop with no time puts the view
  back and nothing else**: whatever moves or sounds there carries
  on from where it was. Give every such stop a time, 0 if no moment
  is better than another, and try each stop as the owner will:
  wait a few seconds, with the sound on, and press its name. A shot
  that gives a time of its own will not show you that the stop has
  none.
- **Let the owner try a choice with their own hands.** Where the
  question is which of two looks better, or how much of something is
  right (a colour, a size, a speed), a switch or a slider on the
  page, for a while, answers it faster than rounds of pictures:
  `docs/SOUND.md` does this for how loud each sound is. Show the
  number it is at, so that they can send it back to you. A setting
  in the address (`?tour=courtyard.portal&paint=off`) is kept from
  stop to stop, so two links can show the two ways. When the choice
  is made, write the number into the code and take the control out.
- **Look at every stop yourself before you send it**, as the owner
  will see it: with the bar, and at a phone's shape as well as a
  desktop's.

  ```
  npm run shot -- '{"w":390,"h":780,"touch":true,"mobile":true,"address":"?tour=courtyard","shots":[{"out":"shots/try.jpg","tour":"courtyard.portal"}]}'
  ```

  See that the thing is in the view at all, and not under the bar: a
  good view of the yard is the wrong link if a wall stands between
  it and what you changed. Run the tests that bear on the change too
  (`npm run test:walk` after a change to what is solid). The owner
  should not be the first to find that a trial is broken.
- **Send the links, and say what you make of it.** The owner has a
  collaborator who has looked, and not only a builder. Say what
  changed and what did not, give each link whole with what to look
  for, and say what you think. If a choice is left, or you are
  unsure of something, say what. Like this (the address is made up):

  > The portal's glow now takes eight seconds to go from pink to blue
  > and back, where it took five. Nothing else has changed.
  >
  > http://192.0.2.10:8780/?tour=courtyard.portal
  > The glow, close, from all pink. Press the name to see it again.
  >
  > http://192.0.2.10:8780/?tour=courtyard.across
  > The same from across the yard, which is about how far off most
  > visitors will first see it.
  >
  > Close to, I think eight is calm without being dead. From across
  > the yard I am less sure: it reads almost as paint. Does it still
  > look like a way out to you from there?

  Do not find a doubt to fill the space. Sometimes the whole message
  is one link and "I think we have it." For a long tour, send the
  link to its start and perhaps two stops worth going straight to.
- **When the owner says something is wrong, keep everything that was
  right**: what they had agreed to, and the stop and the moment they
  looked from, so that they compare like with like. If they tell you
  where they stood when they saw a fault (`#position=on` after the
  address shows it), make that the first stop of what you send back.
- **Afterwards**, keep the tours that show something the owner
  agreed to, and say in `docs/DESIGN.md`, with the thing itself,
  which link shows it (`?tour=courtyard.portal`). Take out those of
  trials that were dropped. A tour on the published site can be
  opened by anyone who has its address.

