# What has changed in the template

A site made from this template is a copy: it does not follow the
template afterwards. This file says what changed and when, newest
first, so that the builder of an earlier copy can see what they are
missing and whether it matters to them. Your own copy has this file as
it stood when you made it, so its top entry says how new your copy
is; the template's current one is at
https://github.com/gpjt/wwwad-site-template/blob/main/CHANGES.md.
A copy with no `CHANGES.md` was made before 18 December 2026.

Most of what changes reaches a site through the two shared libraries,
by moving its pins (`README.md`, "What is here", has the command) and
running `npm test`. The rest is this repository's own files, and for
those you read the entry and take what you want by hand: `src/`,
`place.json`, `static/` and the tests of your place are yours, and
nothing here replaces them.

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
