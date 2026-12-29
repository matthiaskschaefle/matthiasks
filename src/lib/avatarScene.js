import {
  AnimationMixer,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  TextureLoader,
  WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createNicolas } from "@/lib/nicolasWalk";

/*
 * The clay figure of the home hero and his dog Nicolas, in real time. This
 * module (and three.js) is only downloaded by HeroAvatar.jsx, after the page
 * is up.
 *
 * - The clip runs at 12 poses a second for the figure, like stop motion, and
 *   smoothly for the dog.
 * - The figure and the table hold one view. The scroll moves the dog, who
 *   walks around the table to its front (nicolasWalk.js).
 * - The start of the scroll is gentle: the walk eases in, and with a mouse the
 *   scene leaves the screen a little slower than the page, to be seen longer.
 * - Nothing is drawn while the hero is off screen or the tab is hidden.
 * - The model keeps its textures in separate files: embedded ones would need
 *   blob: URLs, which the Content Security Policy does not allow.
 */

const MODEL = "/media/avatar/matthias.gltf";
const SHADOW = "/media/avatar/shadow.webp";

/** Opening view, the same three-quarter view as the poster. */
export const START_ANGLE = -0.66;
/** The walk is over when this share of the way off the screen is scrolled. */
const WALK_SHARE = 0.85;
/** With a mouse, the scene falls behind the page by at most this many pixels. */
const MAX_LAG = 110;
const LAG_RATE = 0.42;
/** The canvas goes this far below its box (share of the height): the walk needs floor. */
const FLOOR_ROOM = 0.14;

// Model units: 1 unit is 10 units of the Blender file.
const PIVOT_Z = 0.05;
const FLOOR_Y = -0.056;
const LOOK_Y = 0.138;

/** Clear acetate: real transmission would cost a second pass of the whole scene. */
function styleGlasses(model) {
  model.traverse((node) => {
    if (node.material?.name !== "Acetato translucido") return;
    node.material.color.set("#d8ccb2");
    node.material.opacity = 0.62;
    node.material.roughness = 0.2;
    node.material.envMapIntensity = 0.7;
    node.material.depthWrite = true;
  });
}

export async function mountAvatar(canvas, { still = false } = {}) {
  // On software rendering this returns null and the poster stays.
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    failIfMajorPerformanceCaveat: true,
  });
  if (!context) return null;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 0.94;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.42;
  room.dispose();
  pmrem.dispose();

  // Same studio as the film: warm key from the upper left, cool fill, rim.
  const key = new DirectionalLight(0xfff1e0, 2.5);
  key.position.set(-0.75, 1.15, 0.95);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 6;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.002;
  Object.assign(key.shadow.camera, {
    left: -0.42,
    right: 0.42,
    top: 0.42,
    bottom: -0.42,
    near: 0.5,
    far: 3,
  });
  key.target.position.set(0, 0.12, 0);
  const fill = new DirectionalLight(0xe8f1ff, 0.5);
  fill.position.set(1.2, 0.4, 0.9);
  const rim = new DirectionalLight(0xfff4e6, 1.3);
  rim.position.set(0.8, 0.9, -1.1);
  scene.add(key, key.target, fill, rim, new HemisphereLight(0xffffff, 0xe9dcc6, 0.5));

  const camera = new PerspectiveCamera(17, 1, 0.1, 10);
  const elevation = 0.27;
  const distance = 1.9;
  camera.position.set(0, LOOK_Y + Math.sin(elevation) * distance, Math.cos(elevation) * distance);
  camera.lookAt(0, LOOK_Y, 0);

  const [gltf, shadowMap] = await Promise.all([
    new GLTFLoader().loadAsync(MODEL),
    new TextureLoader().loadAsync(SHADOW),
  ]);

  const turntable = new Group();
  const model = gltf.scene;
  model.position.z = -PIVOT_Z;
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  model.traverse((node) => {
    if (!node.isMesh) return;
    const { material } = node;
    node.frustumCulled = false; // skinned and morphed: the rest box is not the pose
    node.castShadow = !material.transparent;
    node.receiveShadow = !material.transparent;
    // Without the film's subsurface light the full relief reads as rough skin.
    material.normalScale?.setScalar(0.7);
    for (const map of [material.map, material.normalMap]) if (map) map.anisotropy = anisotropy;
  });
  turntable.add(model);
  styleGlasses(model);

  // Contact shadow of the table and the figure, baked in Blender.
  shadowMap.colorSpace = SRGBColorSpace;
  const shadow = new Mesh(
    new PlaneGeometry(0.84, 0.84),
    new MeshBasicMaterial({
      map: shadowMap,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = FLOOR_Y;
  shadow.renderOrder = -1;
  turntable.add(shadow);
  turntable.rotation.y = START_ANGLE;
  scene.add(turntable);

  const mixer = new AnimationMixer(model);
  if (gltf.animations[0]) mixer.clipAction(gltf.animations[0]).play();
  const nicolas = createNicolas(model);

  let raf = 0;
  let last = 0;
  let inView = true;
  let home = 0; // scroll position at which the walk starts
  let leave = 1; // pixels from there until the hero has left the screen
  const lags = !still && window.matchMedia("(pointer: fine)").matches;

  const walkTarget = () => {
    const t = Math.min(1, Math.max(0, (window.scrollY - home) / (leave * WALK_SHARE)));
    return t * t * (3 - 2 * t);
  };

  const follow = () => {
    if (!lags) return;
    const past = Math.max(0, window.scrollY - home);
    const lag = MAX_LAG * (1 - Math.exp((-past * LAG_RATE) / MAX_LAG));
    canvas.style.transform = `translate3d(0, ${lag.toFixed(2)}px, 0)`;
  };

  const draw = () => renderer.render(scene, camera);

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    // Where most of the figure is visible at the top of the page, that is the
    // opening view. On phones the text comes first, so the opening view is when
    // the figure reaches the middle of the screen.
    const top = canvas.parentElement.getBoundingClientRect().top + window.scrollY;
    const box = still ? height : height / (1 + FLOOR_ROOM);
    const visibleAtTop = top + box * 0.7 <= window.innerHeight;
    home = visibleAtTop ? 0 : top + box / 2 - window.innerHeight / 2;
    leave = Math.max(1, top + box - home);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / box;
    camera.setViewOffset(width, box, 0, 0, width, height);
    draw();
  };

  const frame = (now) => {
    raf = 0;
    if (!inView || document.hidden) return;
    const delta = Math.min((now - last) / 1000, 0.1);
    last = now;
    mixer.update(delta);
    nicolas.update(walkTarget(), delta);
    follow();
    draw();
    raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (raf || still || !inView || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const viewObserver = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    start();
  });
  viewObserver.observe(canvas);
  document.addEventListener("visibilitychange", start);

  mixer.update(0);
  await renderer.compileAsync(scene, camera);
  resize();
  start();

  return {
    /** One fixed view, used to photograph the poster (scripts/avatar-poster.mjs). */
    pose(view, seconds, walk) {
      turntable.rotation.y = view;
      if (walk) nicolas.set(walk);
      mixer.setTime(seconds);
      draw();
    },
    dispose() {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener("visibilitychange", start);
      mixer.stopAllAction();
      scene.traverse((node) => {
        if (!node.isMesh) return;
        node.geometry.dispose();
        for (const value of Object.values(node.material)) if (value?.isTexture) value.dispose();
        node.material.dispose();
      });
      environment.dispose();
      renderer.dispose();
    },
  };
}
