# Sound and voice

This is one of the guides that `AGENTS.md` points to: read it before
working on what it covers. The rules in `AGENTS.md` hold here too.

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
  it, so these numbers are the owner's.** They open the site with
  `?sound=tune` after its address, which adds a section called
  "Tuning" to the sound menu: a visitor at the plain address is
  not shown it. (It works beside anything else your site reads
  from its address: `?sound=tune&tour=1`, and a `#...` after it.)
  They move the sliders while someone talks to them
  (the two at the top for how loud voices and the place's own
  sound are, the ones under "Tuning" for the reverb), press "Copy
  settings as JSON", and give you what it copied. You put it into
  `SOUND_SETTINGS` whole, as it came: every number in it has a
  use, and the file gives it to both pieces of shared code. Then
  ask the owner to press "Reset the mix" in their own browser, or
  they hear the mix twice over (and so does anyone else who moved
  those two sliders while it was tuned). The numbers under
  "Tuning" need no such step: no browser remembers them, and they
  are gone when the page is loaded again, so **copy before
  leaving**. Nothing is built or deployed to show "Tuning", and
  nothing to hide it again. Do not choose these numbers yourself
  and call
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
  "Tuning" and no microphone. Neither is a fault, and neither is a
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
> `localhost`). Then you, the one setting it up, open the site again
> with `?sound=tune` on the end of its address (signing in drops
> that, which is why it comes after). Turn the sound on, and open
> the menu with the arrow beside the loudspeaker. While the other
> person talks, set how loud voices are with the "Voices" slider
> [and how loud the place's own sound is with the slider above it],
> and set the reverb under "Tuning". When it sounds right, press
> "Copy settings as JSON" at the bottom of "Tuning", and send me all
> of what it copies, before you close or reload the page: the
> numbers under "Tuning" are not remembered. Someone who has not
> joined in sees no "Voices" and no "Tuning".

Give them the address whole, as a link, with the site's own address
in it. What they send goes into `SOUND_SETTINGS`, whole. Once the
site is running with it, ask everyone who moved one of the two
sliders at the top during the trial to load the page again and
press "Reset the mix" (it reads "Reset the volume" in a place with
no sound of its own).

