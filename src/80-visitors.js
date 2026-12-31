// ===========================================================================
// Other visitors. wwwad-core's shared code (wwwad-visitors.js) keeps the list
// of who is here, puts their names over their heads and runs the chat box.
// This file draws them, and tells the shared code about this place. With no
// server answering, none of this shows and the place is walked alone.
//
// How people look is each site's own choice. Here a visitor is a plain
// figure in their own colour: a body, a head, and a dark visor to show which
// way they face. The head and visor tip at the neck as far as the visitor
// looks up or down, so that the others can see where they are looking: keep
// that, however you draw your people. All the figures are drawn as three
// instanced meshes, so thirty people cost no more draw calls than one.
// Visitors are not colliders: people walk through each other.
//
// A visitor may wear a figure of their own, from a file (wwwad-core's
// docs/AVATARS.md). The shared code works out where its points are; this file
// puts them in a mesh, in this place's manner: flat colours under the same two
// lights as everything else. See "figures of a visitor's own" below.
// ===========================================================================

const VISITOR_MAX = 32;                                    // how many visitors are drawn at once
const EYES = 1.63;                                         // where this site's own figure sees from, in metres above its feet at its middle size: its visor, below. The view is put there (90-walk.js, and `worn` below)
const NECK = 1.45, NECK_MOST = 0.6;                        // how high the neck is, where the head tips; and the most it tips, in radians (34 degrees). A visitor may look nearly straight up or down; past this the head stays where it is
let drawVisitors = () => 0;                                // set by buildVisitors; draws the visitors in the list and says how many

function buildVisitors() {
  // A figure stands on y = 0 and faces +Z. A visitor's heading is the way their camera looks, which is -Z: hence the half turn below.
  const bodies = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.2, 0.3, 1.4, 16).translate(0, 0.7, 0), new THREE.MeshLambertMaterial(), VISITOR_MAX);
  const heads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.17, 16, 12).translate(0, 1.6, 0), new THREE.MeshLambertMaterial({ color: 0xf0e6d8 }), VISITOR_MAX);
  const visors = new THREE.InstancedMesh(new THREE.BoxGeometry(0.24, 0.07, 0.1).translate(0, 1.63, 0.13), new THREE.MeshLambertMaterial({ color: 0x1c2530 }), VISITOR_MAX);
  const meshes = [bodies, heads, visors];
  bodies.name = 'visitor bodies'; heads.name = 'visitor heads';       // for test/gaze.cjs to find
  const M4 = new THREE.Matrix4(), turn = new THREE.Quaternion(), size = new THREE.Vector3(), at = new THREE.Vector3(), colour = new THREE.Color(), UP = new THREE.Vector3(0, 1, 0);
  // Where a head and its visor go: the figure's own place, tipped about the neck as far as its visitor looks up or down
  // (v.pitch, in radians up from level) and no further than a neck goes. The figure faces +Z, so looking up is a turn the
  // other way about X. The turn is about the neck and not about the feet: the neck stays where it is.
  const TIP = new THREE.Matrix4(), HEAD = new THREE.Matrix4();
  const headAt = (body, pitch) => {
    const tip = -Math.max(-NECK_MOST, Math.min(NECK_MOST, pitch || 0));
    TIP.makeRotationX(tip).setPosition(0, NECK * (1 - Math.cos(tip)), -NECK * Math.sin(tip));
    return HEAD.multiplyMatrices(body, TIP);
  };
  bodies.setColorAt(0, colour.set(0xffffff));              // so that the mesh has a colour for each figure from the start
  for (const mesh of meshes) { mesh.count = 0; mesh.frustumCulled = false; scene.add(mesh); }

  // --- figures of a visitor's own -------------------------------------------------
  // Someone wearing one has v.avatar, from the shared code: v.avatar.figure is what does not change (its triangles, and a
  // colour for each part), and v.avatar.step(speed, dt) gives where every point is now, with its movements played to suit
  // how fast they are going. Each wearer gets a mesh of their own, made when they are first drawn and thrown away when
  // they go or take the figure off. Change the material to draw them in your place's manner; the figure's colours are its
  // owner's choice and are best kept.
  const worn = new Map();                                  // a visitor's id -> the mesh they are drawn with
  const wornMaterial = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });       // flat, so no normals are needed: the points move every frame
  // The visitor's own figure, which they are shown while the You panel is open (v.self: `self: true`, below). The shared code
  // stands it in front of them and knows nothing of walls, so it is drawn last of all and over everything: marked as
  // see-through, which it is not, so that three.js leaves it until the rest is drawn, with what the rest left of how near
  // things are wiped first, so that it still hides its own far side.
  const ownMaterial = wornMaterial.clone(); ownMaterial.transparent = true;
  const overAll = (mesh, order) => { mesh.renderOrder = 1e6 + order; if (!order) mesh.onBeforeRender = (renderer) => renderer.clearDepth(); mesh.matrixAutoUpdate = false; mesh.frustumCulled = false; return mesh; };
  // And the courtyard's own figure, for a visitor who wears none: the same three shapes as everyone's, as meshes of their own,
  // so that they too can be drawn over everything.
  const ownPlain = meshes.map((mesh, i) => { const part = overAll(new THREE.Mesh(mesh.geometry, mesh.material.clone()), i); part.material.transparent = true; part.visible = false; scene.add(part); return part; });
  // Behind it, the scene inside the frame is washed out, so that the figure reads as a picture of the visitor and not as
  // someone standing in the place: a pale sheet across the frame's square (v.square, its four corners in the place, from the
  // shared code), drawn after everything but the figure itself and over whatever is there. Change its colour to suit your place.
  const wash = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0xf4f4f4, transparent: true, opacity: 0.5, depthTest: false, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide }));
  wash.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3)); wash.geometry.setIndex([0, 1, 2, 0, 2, 3]);
  wash.renderOrder = 1e6 - 1; wash.frustumCulled = false; wash.matrixAutoUpdate = false; wash.visible = false; scene.add(wash);
  const inView = new THREE.Frustum(), viewMatrix = new THREE.Matrix4(), round = new THREE.Sphere();
  function wear(v) {
    const figure = v.avatar.figure, corners = wwwadAvatarCorners(figure), geometry = new THREE.BufferGeometry();
    const places = new THREE.BufferAttribute(new Float32Array(corners.count * 3), 3), colours = new Float32Array(corners.count * 3);
    places.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < corners.count; i++) { colour.setRGB(corners.colours[i * 3], corners.colours[i * 3 + 1], corners.colours[i * 3 + 2], THREE.SRGBColorSpace); colour.toArray(colours, i * 3); }      // the file's colours are as a screen shows them
    geometry.setAttribute('position', places); geometry.setAttribute('color', new THREE.BufferAttribute(colours, 3));
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 1.6);       // a figure is at most 1 m wide, 2 m tall and 2 m long, about where it stands: this holds all of that
    const mesh = new THREE.Mesh(geometry, v.self ? ownMaterial : wornMaterial);
    if (v.self) overAll(mesh, 0);
    mesh.matrixAutoUpdate = false; scene.add(mesh);
    return { mesh, corners, places, avatar: v.avatar };
  }
  function takeOff(id) { const w = worn.get(id); w.mesh.geometry.dispose(); scene.remove(w.mesh); worn.delete(id); }

  drawVisitors = (list, dt = 0) => {
    const n = Math.min(list.length, VISITOR_MAX), kept = new Set();
    let plain = 0, ownIsPlain = false;                     // how many are drawn as this place's own figure, and whether the visitor's own is
    let framed = null;                                     // the square round the visitor's own figure, while they are shown it
    camera.updateMatrixWorld(); inView.setFromProjectionMatrix(viewMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    for (let i = 0; i < n; i++) {
      const v = list[i];                                   // v.colour has been through wwwadCleanColour: it is a plain #rrggbb and nothing else
      if (v.self) framed = v.square || null;
      if (v.avatar) {
        // Nobody out of view is worked out: that is most of what a crowd costs. Their movement waits where it was.
        if (!inView.intersectsSphere(round.set(at.set(v.x, v.y + 1, v.z), 1.6))) { const w = worn.get(v.id); if (w) { w.mesh.visible = false; kept.add(v.id); } continue; }
        const points = v.avatar.step(v.speed, dt);         // null if the figure cannot be worked out: then they are drawn as anyone is
        if (points) {
          let w = worn.get(v.id);
          if (w && w.avatar !== v.avatar) { takeOff(v.id); w = null; }       // they have changed into another figure
          if (!w) worn.set(v.id, w = wear(v));
          w.corners.lay(points, w.places.array); w.places.needsUpdate = true;
          w.mesh.matrix.compose(at.set(v.x, v.y, v.z), turn.setFromAxisAngle(UP, v.yaw + PI), size.set(1, 1, 1));       // not scaled by s and tall: it is already the size it is allowed
          w.mesh.matrixWorldNeedsUpdate = true; w.mesh.visible = true; kept.add(v.id);
          continue;
        }
      }
      M4.compose(at.set(v.x, v.y + v.bob, v.z), turn.setFromAxisAngle(UP, v.yaw + PI), size.set(v.s, v.s * v.tall, v.s));
      if (v.self) { ownPlain.forEach((part, k) => { part.matrix.copy(k ? headAt(M4, v.pitch) : M4); part.matrixWorldNeedsUpdate = true; }); ownPlain[0].material.color.set(v.colour); ownIsPlain = true; continue; }
      bodies.setMatrixAt(plain, M4);
      headAt(M4, v.pitch); heads.setMatrixAt(plain, HEAD); visors.setMatrixAt(plain, HEAD);       // the head and its visor, tipped with their view
      bodies.setColorAt(plain, colour.set(v.colour));
      plain++;
    }
    for (const id of [...worn.keys()]) if (!kept.has(id)) takeOff(id);       // gone, or no longer wearing it
    for (const mesh of meshes) { mesh.count = plain; mesh.instanceMatrix.needsUpdate = true; }
    for (const part of ownPlain) part.visible = ownIsPlain;
    wash.visible = !!framed;
    if (framed) { const corners = wash.geometry.attributes.position; framed.forEach((c, i) => corners.setXYZ(i, c[0], c[1], c[2])); corners.needsUpdate = true; }
    if (plain) bodies.instanceColor.needsUpdate = true;
    return n;
  };
}

// The address of this site's privacy page, if it has one: a "Privacy" link to it then ends the row of buttons at the foot of
// the page, where a visitor sees it before anything about them reaches the server, and after. '' for none, and then no link.
// wwwad-core's docs/PRIVACY.md lists what a site keeps, logs and sends, for the page to be written from.
const PRIVACY = '';

// Who is here, their names and what they say, the panel that asks for a name, and the chat: the shared code.
const net = wwwadVisitors({
  url: tour ? null : TEST && TEST.server !== undefined ? TEST.server || null : wwwadServerUrl(),       // a tour is walked alone (70-tour.js); a test can name a server, or say there is none
  camera, view: canvas, headHeight: 1.9,                   // names go this far above a figure's feet
  me: () => [P.x, P.gy, P.z, P.yaw, P.pitch],              // where this visitor is: their feet, and the way they face
  draw: (list, dt) => drawVisitors(list, dt),
  self: true,                                              // while the You panel is open, the list has the visitor's own figure in it too, marked v.self, for them to see
  // The view is from the eyes of whatever the others see this visitor as. In a figure of their own (a cat, say) it is from
  // that figure's eyes, and the body is as long as the figure is. In this site's figure it is from that figure's eyes as it
  // is drawn for them: each visitor's is a little larger or smaller than the next one's (v.s and v.tall), and `drawn` is theirs.
  worn: (figure, drawn) => walker.setBody(figure ? { eye: figure.eyes, fore: figure.fore, aft: figure.aft } : { eye: EYES * drawn.s * drawn.tall }),
  labels: $('labels'), who: $('who'), nameBox: $('name'), swatchRow: $('swatches'), chat: $('chat'),       // the page's elements
  privacy: PRIVACY,
  chatOptions: { buttonClass: 'chip',
    onOpen() { keys.clear(); closePlaces(); },      // stop walking while typing
    onClose(byUser) { if (byUser) canvas.focus({ preventScroll: true }); } },                                      // and hand the keys back to walking afterwards
  onJoin() { standAside(); },
  onStatus() { walker.refreshHint(); },                    // while there is a server, the hint says how to chat
});

// Do not put an arrival on top of someone: if anyone is within a metre, step up to a metre aside, onto floor that can be stood on.
function standAside() {
  if (!net.joined || (net.state !== 'open' && !net.present)) return;       // a watcher has no body to be in anyone's way
  if (![...net.visitors.values()].some((v) => Math.hypot(v.person.p[0] - P.x, v.person.p[2] - P.z) < 1 && Math.abs(v.person.p[1] - P.gy) < 2)) return;
  for (let tries = 0; tries < 10; tries++) {
    const a = Math.random() * TAU, r = 0.4 + Math.random() * 0.6, [x, z] = resolve(P.x + Math.cos(a) * r, P.z + Math.sin(a) * r, P.gy), g = groundAt(x, z, P.gy);
    if (Math.abs(g - P.gy) < 0.3 && Math.hypot(x - P.x, z - P.z) < 1.2) { P.x = x; P.z = z; P.gy = P.y = g; return; }
  }
}
