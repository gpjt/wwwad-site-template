# Tests and pictures

This is one of the guides that `AGENTS.md` points to: read it before
working on what it covers. The rules in `AGENTS.md` hold here too.

`AGENTS.md`, "Commands", lists the tests. This is the rest: recording
a walking route, taking pictures, and drawing visitors with nobody
there.

## Recording a walking route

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

## Pictures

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
`"ui":0` leaves the buttons out. A shot may also name a stop of a tour,
give a time for the page's clock, or bring the view nearer: the top of
`src/70-tour.js` has those. The same tool runs expressions in the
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

