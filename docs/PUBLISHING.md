# Helping the owner put the site on the web

This is one of the guides that `AGENTS.md` points to: read it before
working on what it covers. The rules in `AGENTS.md` hold here too.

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

