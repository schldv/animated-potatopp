/**
 * 3D-Stiftzylinder für „Fünf Stifte trennen Sie von Ihrer Wohnung.“
 *
 * Vorbild ist ein echter Übungszylinder, wie Schlosser ihn zum Vorführen
 * nutzen: Gehäuse aus klarem Acryl (Euro-Profil), darin Kernstifte aus
 * Messing, Gehäusestifte aus Stahl und Federn. Messing und Stahl sind
 * physikalisch basiert (metalness 1) und spiegeln eine Studio-Umgebung.
 *
 * Mechanik (Einheiten: Szene, y nach oben, Schlüssel fährt entlang +x):
 *  - Kernstifte liegen auf der Oberkante des Barts auf; ihre Höhe folgt
 *    exakt dem Schlüsselprofil (Einschnitte, angeschrägte Spitze).
 *  - Die Kernstiftlängen passen zu den Einschnitten: Nur bei ganz
 *    eingeschobenem Schlüssel liegen alle Trennfugen auf der Scherlinie.
 *  - Dann dreht sich der Kern samt Schlüssel und Kernstiften um 90°; die
 *    Gehäusestifte bleiben oben. Beim Herausziehen dreht er erst zurück.
 */
import {
  ACESFilmicToneMapping,
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  DoubleSide,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  RepeatWrapping,
  Scene,
  ShadowMaterial,
  Shape,
  SRGBColorSpace,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface KeyFilmApi {
  /** Einschubtiefe 0 … 1. */
  setTarget(t: number, immediate?: boolean): void;
  onState(cb: (open: boolean, t: number) => void): void;
  dispose(): void;
}

// ---- Maße -------------------------------------------------------------
const L = 5.4;                        // Länge des Zylinders
const PLUG_R = 0.72;                  // Kernradius = Scherlinie oben
const SHEAR = PLUG_R;
const BLADE_TOP = 0.3;
const BLADE_BOTTOM = -0.42;
const REST = -0.1;                    // Kernstift-Unterkante ohne Schlüssel
const CHAMBER_TOP = 2.32;
const DRIVER = 0.62;
const PIN_R = 0.13;
const PINS = [1.0, 1.85, 2.7, 3.55, 4.4];
const CUTS = [0.18, 0.06, 0.27, 0.11, 0.21];
const TIP_IN = 5.0;
const TIP_OUT = -0.4;
const SHOULDER = -5.15;               // Schulter relativ zur Spitze
const KEY_PINS = CUTS.map(d => SHEAR - (BLADE_TOP - d));
const centers = PINS.map(p => p - TIP_IN);

function profileTop(u: number) {
  let depth = 0;
  centers.forEach((c, i) => {
    depth = Math.max(depth, CUTS[i] - Math.max(0, Math.abs(u - c) - 0.07));
  });
  if (u > -0.36) depth = Math.max(depth, (u + 0.36) * 0.95);
  return BLADE_TOP - Math.min(depth, 0.55);
}

// ---- Materialien ------------------------------------------------------
/**
 * Schliffbild als erzeugte Textur: feine, unregelmäßige Rillen in einer
 * Richtung. Dient als Rauheits- und Reliefkarte — Metall sieht dadurch
 * bearbeitet aus statt plastikglatt.
 */
function brushedTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const x = c.getContext('2d')!;
  x.fillStyle = '#808080';
  x.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 2600; i++) {
    const y = Math.random() * c.height;
    const v = 100 + Math.random() * 60;
    x.strokeStyle = `rgba(${v},${v},${v},${0.25 + Math.random() * 0.35})`;
    x.lineWidth = Math.random() < 0.9 ? 0.6 : 1.4;
    const x0 = Math.random() * c.width;
    x.beginPath();
    x.moveTo(x0, y);
    x.lineTo(x0 + 40 + Math.random() * 260, y + (Math.random() - 0.5) * 0.6);
    x.stroke();
  }
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  return t;
}

/** Eingeprägter Schriftzug für den Schlüsselkopf. */
function engravingTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 160;
  const x = c.getContext('2d')!;
  x.clearRect(0, 0, c.width, c.height);
  x.font = '800 104px "Sofia Sans", Arial, sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillStyle = '#fff';
  x.fillText('SCHMIDT', c.width / 2, c.height / 2 + 4);
  return new CanvasTexture(c);
}

function materials() {
  const turned = brushedTexture();      // Drehteile: Rillen rundum
  turned.repeat.set(1, 6);
  const lengthwise = brushedTexture();  // Schlüssel: Rillen in Längsrichtung
  lengthwise.repeat.set(0.35, 1.4);
  const metal = (color: number, roughness: number, map = turned) =>
    new MeshPhysicalMaterial({
      color,
      metalness: 1,
      roughness,
      roughnessMap: map,
      bumpMap: map,
      bumpScale: 0.6,
      clearcoat: 0.15,
      clearcoatRoughness: 0.3,
    });
  return {
    acrylic: new MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0,
      roughness: 0.06,
      transmission: 1,
      thickness: 1.1,
      ior: 1.49,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      attenuationColor: new Color(0xe9f1fb),
      attenuationDistance: 5,
      specularIntensity: 1,
    }),
    acrylicInner: new MeshPhysicalMaterial({
      color: 0xf4f8fb,
      metalness: 0,
      roughness: 0.04,
      transparent: true,
      opacity: 0.16,
      clearcoat: 1,
      side: DoubleSide,
      depthWrite: false,
    }),
    bore: new MeshPhysicalMaterial({
      color: 0xe8eef3,
      metalness: 0,
      roughness: 0.25,
      transparent: true,
      opacity: 0.22,
      side: DoubleSide,
      depthWrite: false,
    }),
    brass: metal(0xd9ad52, 0.34),
    brassFace: metal(0xc99b40, 0.46),
    steel: metal(0xe4e7ea, 0.22),
    nickel: metal(0xcfd3d7, 0.3, lengthwise),
    spring: new MeshStandardMaterial({ color: 0xc4c9ce, metalness: 1, roughness: 0.3 }),
    engraving: new MeshStandardMaterial({
      color: 0x7d848b,
      metalness: 1,
      roughness: 0.55,
      transparent: true,
      alphaMap: engravingTexture(),
      depthWrite: false,
    }),
  };
}

// ---- Geometrien -------------------------------------------------------
/** Euro-Profil (Kreis + Steg nach oben), entlang +x extrudiert. */
function housingGeometry() {
  const s = new Shape();
  const hw = 0.56, r = 1.02, top = 2.5, rr = 0.18;
  const yJoin = Math.sqrt(r * r - hw * hw);
  s.moveTo(hw, yJoin);
  s.lineTo(hw, top - rr);
  s.quadraticCurveTo(hw, top, hw - rr, top);
  s.lineTo(-hw + rr, top);
  s.quadraticCurveTo(-hw, top, -hw, top - rr);
  s.lineTo(-hw, yJoin);
  const a1 = Math.atan2(yJoin, -hw);
  const a2 = Math.atan2(yJoin, hw) + Math.PI * 2;
  s.absarc(0, 0, r, a1, a2, false);
  const g = new ExtrudeGeometry(s, { depth: L, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 48 });
  g.rotateY(Math.PI / 2); // Extrusion zeigt jetzt entlang +x
  return g;
}

/** Stirnfläche des Kerns aus Messing mit Schlüsselkanal (Profil). */
function plugFaceGeometry() {
  const s = new Shape();
  s.absarc(0, 0, PLUG_R, 0, Math.PI * 2, false);
  const hole = new Shape();
  // Schlüsselkanal, leicht profiliert
  hole.moveTo(-0.05, BLADE_TOP + 0.04);
  hole.lineTo(0.05, BLADE_TOP + 0.04);
  hole.lineTo(0.05, 0.05);
  hole.lineTo(0.09, -0.02);
  hole.lineTo(0.05, -0.09);
  hole.lineTo(0.05, BLADE_BOTTOM - 0.04);
  hole.lineTo(-0.05, BLADE_BOTTOM - 0.04);
  hole.lineTo(-0.05, -0.18);
  hole.lineTo(-0.09, -0.25);
  hole.lineTo(-0.05, -0.32);
  hole.lineTo(-0.05, BLADE_TOP + 0.04);
  s.holes.push(hole);
  const g = new ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 64 });
  g.rotateY(Math.PI / 2);
  g.translate(-0.17, 0, 0);
  return g;
}

/** Schlüssel: Bart mit Schließung, Hals, runde Reide mit Loch. */
function keyGeometry() {
  const s = new Shape();
  s.moveTo(SHOULDER, BLADE_BOTTOM);
  s.lineTo(-0.12, BLADE_BOTTOM);
  s.quadraticCurveTo(0, BLADE_BOTTOM, 0, BLADE_BOTTOM + 0.12);
  for (let u = 0; u >= SHOULDER; u -= 0.02) s.lineTo(u, profileTop(u));
  // Schulter und Hals
  s.lineTo(SHOULDER, BLADE_TOP + 0.08);
  s.lineTo(SHOULDER - 0.32, BLADE_TOP + 0.08);
  // Reide (Griff)
  const bowC = new Vector2(SHOULDER - 1.15, -0.06);
  const bowR = 0.92;
  const aTop = Math.asin((BLADE_TOP + 0.08 - bowC.y) / bowR);
  const aBottom = Math.asin((BLADE_BOTTOM - 0.04 - bowC.y) / bowR);
  s.absarc(bowC.x, bowC.y, bowR, aTop, Math.PI * 2 + aBottom, false);
  s.lineTo(SHOULDER - 0.32, BLADE_BOTTOM - 0.04);
  s.lineTo(SHOULDER, BLADE_BOTTOM - 0.04);
  s.lineTo(SHOULDER, BLADE_BOTTOM);
  const hole = new Shape();
  hole.absarc(bowC.x - 0.48, bowC.y, 0.17, 0, Math.PI * 2, true);
  s.holes.push(hole);
  const g = new ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.018, bevelSegments: 3, curveSegments: 64 });
  g.translate(0, 0, -0.06);
  return g;
}

function keyPinGeometry(h: number) {
  const p = [
    new Vector2(0, 0),
    new Vector2(0.03, 0),
    new Vector2(PIN_R * 0.95, 0.1),
    new Vector2(PIN_R, 0.12),
    new Vector2(PIN_R, h - 0.02),
    new Vector2(PIN_R - 0.02, h),
    new Vector2(0, h),
  ];
  return new LatheGeometry(p, 40);
}

function driverGeometry() {
  const p = [
    new Vector2(0, 0),
    new Vector2(PIN_R - 0.02, 0),
    new Vector2(PIN_R, 0.025),
    new Vector2(PIN_R, DRIVER - 0.025),
    new Vector2(PIN_R - 0.02, DRIVER),
    new Vector2(0, DRIVER),
  ];
  return new LatheGeometry(p, 40);
}

/** Feder der Höhe 1 (wird über scale.y gestaucht). */
function springGeometry() {
  const turns = 11, r = 0.105, pts: Vector3[] = [];
  for (let i = 0; i <= turns * 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    pts.push(new Vector3(Math.cos(a) * r, i / (turns * 24), Math.sin(a) * r));
  }
  return new TubeGeometry(new CatmullRomCurve3(pts), turns * 24, 0.016, 8, false);
}

function studioBackdrop() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 512;
  const x = c.getContext('2d')!;
  const g = x.createRadialGradient(560, 230, 40, 512, 256, 640);
  g.addColorStop(0, '#2a6ad0');
  g.addColorStop(0.45, '#13509f');
  g.addColorStop(1, '#0a3277');
  x.fillStyle = g;
  x.fillRect(0, 0, c.width, c.height);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

// ---- Szene ------------------------------------------------------------
export function createKeyFilm(canvas: HTMLCanvasElement, reduceMotion: boolean): KeyFilmApi | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  // Hintergrund in Türblau mit weichem Lichtkegel in der Mitte (wie ein
  // Studio-Hintergrund). Das Acryl bricht ihn sichtbar.
  scene.background = studioBackdrop();
  const pmrem = new PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new PerspectiveCamera(26, 2, 0.1, 100);

  const key = new DirectionalLight(0xffffff, 2.2);
  key.position.set(3, 8, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 6;
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 6, bottom: -6, near: 1, far: 30 });
  scene.add(key);
  scene.add(new AmbientLight(0xffffff, 0.2));
  // Gegenlicht von hinten links: zeichnet die Kanten der Metallteile nach.
  const rim = new DirectionalLight(0xfff4e0, 1.4);
  rim.position.set(-6, 4, -7);
  scene.add(rim);
  scene.environmentIntensity = 1.15;

  const M = materials();

  // Kontaktschatten auf unsichtbarem Boden
  const floor = new Mesh(new PlaneGeometry(40, 20), new ShadowMaterial({ opacity: 0.32, color: 0x041a3f }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.25;
  floor.receiveShadow = true;
  scene.add(floor);

  const rig = new Group(); // ganzes Objekt, leicht gedreht zur Kamera
  scene.add(rig);

  M.acrylic.depthWrite = false; // innere Teile bleiben hinter dem Acryl sichtbar
  const housing = new Mesh(housingGeometry(), M.acrylic);
  housing.castShadow = false;
  housing.renderOrder = 2;
  rig.add(housing);

  // Bohrungen für die Stiftpaare (oben im Gehäuse)
  PINS.forEach(x => {
    const h = CHAMBER_TOP - SHEAR + 0.08;
    const bore = new Mesh(new CylinderGeometry(PIN_R + 0.025, PIN_R + 0.025, h, 32, 1, true), M.bore);
    bore.position.set(x, SHEAR + h / 2, 0);
    bore.renderOrder = 1;
    rig.add(bore);
  });

  // Kern (dreht sich beim Öffnen): Stirnfläche, Schlüssel, Kernstifte
  const plug = new Group();
  rig.add(plug);
  const face = new Mesh(plugFaceGeometry(), M.brassFace);
  face.castShadow = true;
  plug.add(face);
  // Rückseitiger Mitnehmer aus Messing
  const cam = new Mesh(new CylinderGeometry(PLUG_R * 0.98, PLUG_R * 0.98, 0.22, 64), M.brass);
  cam.rotation.z = Math.PI / 2;
  cam.position.x = L + 0.12;
  cam.castShadow = true;
  plug.add(cam);

  // Kern aus Acryl (dreht sich mit)
  const plugBody = new Mesh(new CylinderGeometry(PLUG_R - 0.01, PLUG_R - 0.01, L, 64, 1, true), M.acrylicInner);
  plugBody.rotation.z = Math.PI / 2;
  plugBody.position.x = L / 2;
  plugBody.renderOrder = 1;
  plug.add(plugBody);

  const keyMesh = new Mesh(keyGeometry(), M.nickel);
  keyMesh.castShadow = true;
  plug.add(keyMesh);
  // Längsfräsungen im Bart (Profilschlüssel), leicht vertieft und dunkler
  const groove = new MeshStandardMaterial({ color: 0x8e959c, metalness: 1, roughness: 0.45 });
  [-0.1, -0.27].forEach(y => {
    const g = new Mesh(new BoxGeometry(-SHOULDER - 0.55, 0.045, 0.01), groove);
    g.position.set(SHOULDER / 2 - 0.2, y, 0.073);
    keyMesh.add(g);
  });
  // Prägung auf beiden Seiten des Schlüsselkopfs
  const engrave = new Mesh(new PlaneGeometry(0.95, 0.3), M.engraving);
  engrave.position.set(SHOULDER - 0.9, -0.06, 0.081);
  keyMesh.add(engrave);

  const keyPins = KEY_PINS.map((h, i) => {
    const m = new Mesh(keyPinGeometry(h), M.brass);
    m.position.x = PINS[i];
    m.castShadow = true;
    plug.add(m);
    return m;
  });

  const driverGeo = driverGeometry();
  const springGeo = springGeometry();
  const drivers = PINS.map(x => {
    const m = new Mesh(driverGeo, M.steel);
    m.position.x = x;
    m.castShadow = true;
    rig.add(m);
    return m;
  });
  const springs = PINS.map(x => {
    const m = new Mesh(springGeo, M.spring);
    m.position.x = x;
    rig.add(m);
    return m;
  });

  // ---- Zustand ----
  let target = 0, current = 0, rot = 0, raf = 0, visible = true;
  let open = false;
  let listener: ((open: boolean, t: number) => void) | null = null;

  function layout() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Schmale Bildschirme: weiter weg, damit Schlüssel und Zylinder passen.
    const dist = camera.aspect < 1.2 ? 21 : camera.aspect < 1.7 ? 16 : 13.5;
    camera.position.set(1.2, 2.2, dist);
    camera.lookAt(1.3, 0.55, 0);
    camera.updateProjectionMatrix();
  }

  function apply() {
    // Solange der Kern gedreht ist, bleibt der Schlüssel am Anschlag.
    const t = rot > 0.001 ? 1 : current;
    const tipX = TIP_OUT + t * (TIP_IN - TIP_OUT);
    keyMesh.position.x = tipX;

    let aligned = true;
    PINS.forEach((x, i) => {
      const u = x - tipX;
      const under = u >= SHOULDER && u <= 0;
      // Der Bart drückt den Kernstift nach oben, nie unter die Ruhelage.
      const kb = under ? Math.max(REST, profileTop(u)) : REST;
      const top = kb + KEY_PINS[i];
      if (Math.abs(top - SHEAR) > 0.01) aligned = false;
      keyPins[i].position.y = kb;
      // Gehäusestift folgt, solange der Kern nicht gedreht ist.
      const driverBottom = rot > 0.001 ? SHEAR : top;
      drivers[i].position.y = driverBottom;
      const springBottom = driverBottom + DRIVER;
      springs[i].position.y = springBottom;
      springs[i].scale.y = Math.max(0.05, CHAMBER_TOP - springBottom);
    });

    plug.rotation.x = -rot * Math.PI / 2;
    // Leichte Kamerafahrt: Objekt dreht sich beim Einschieben etwas zur Seite.
    rig.rotation.y = -0.38 + t * 0.22;
    rig.rotation.x = 0.1;

    open = aligned && t >= 1 && rot > 0.98;
    listener?.(open, t);
    return aligned && t >= 1;
  }

  let last = 0;
  function frame(now: number) {
    raf = 0;
    // Zeitbasiert glätten: gleiche Dauer bei 30 und bei 120 Bildern/s.
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
    last = now;
    const k = reduceMotion ? 1 : 1 - Math.exp(-dt * 9);
    const kRot = reduceMotion ? 1 : 1 - Math.exp(-dt * 6.5);
    // Erst zurückdrehen, dann herausziehen.
    const wantRot = target >= 1 ? 1 : 0;
    const canMove = rot < 0.001 || target >= 1;
    if (canMove) {
      current += (target - current) * k;
      // Am Anschlag einrasten, statt endlos nachzukriechen.
      if (Math.abs(target - current) < 0.0008 || (target === 1 && current > 0.985)) current = target;
    }
    const aligned = apply();
    const rotGoal = aligned && wantRot === 1 ? 1 : 0;
    rot += (rotGoal - rot) * kRot;
    if (Math.abs(rotGoal - rot) < 0.001) rot = rotGoal;
    apply();
    renderer.render(scene, camera);
    const busy = current !== target || rot !== rotGoal;
    if (busy && visible) raf = requestAnimationFrame(frame);
    else last = 0;
  }

  function kick() {
    if (!raf && visible) raf = requestAnimationFrame(frame);
  }

  const ro = new ResizeObserver(() => { layout(); kick(); });
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); });
  io.observe(canvas);
  layout();
  kick();

  return {
    setTarget(t, immediate = false) {
      target = Math.max(0, Math.min(1, t > 0.985 ? 1 : t));
      if (immediate) current = target;
      kick();
    },
    onState(cb) { listener = cb; },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      scene.traverse(o => {
        const m = o as Mesh;
        m.geometry?.dispose();
      });
      Object.values(M).forEach(m => {
        m.roughnessMap?.dispose();
        m.alphaMap?.dispose();
        m.dispose();
      });
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
