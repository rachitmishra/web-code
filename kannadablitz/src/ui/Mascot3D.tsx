import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { MascotMood } from "../content/schema";
import { MascotAvatar } from "./Mascot";

export type MascotProp = "none" | "auto" | "courier";

function supportsWebGL(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Interactive 3D playable Mysuru elephant calf (Chinnu) built with Three.js.
 * - Drag to orbit 360° with smooth inertia
 * - Tap/click to jump, flap ears, and curl trunk
 * - Reacts to conversation mood, speaking state, and scenario props (auto cap / courier parcel)
 */
export function Mascot3D({
  mood = "happy",
  speaking = false,
  prop = "none",
  jumpSignal = 0,
  onPoke,
}: {
  mood?: MascotMood;
  speaking?: boolean;
  prop?: MascotProp;
  jumpSignal?: number;
  onPoke?: () => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [webglOk, setWebglOk] = useState<boolean>(() => supportsWebGL());
  const stateRef = useRef({
    mood,
    speaking,
    prop,
    rotY: 0.18,
    rotX: 0.08,
    velY: 0,
    jumpT: 0,
    dragging: false,
    moved: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    stateRef.current.mood = mood;
    stateRef.current.speaking = speaking;
    stateRef.current.prop = prop;
  }, [mood, speaking, prop]);

  useEffect(() => {
    if (jumpSignal > 0) stateRef.current.jumpT = 1.0;
  }, [jumpSignal]);

  useEffect(() => {
    if (!webglOk) return;
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebglOk(false);
      return;
    }

    const w = host.clientWidth || 320;
    const h = host.clientHeight || 260;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
    camera.position.set(0, 0.55, 5.2);
    camera.lookAt(0, 0.15, 0);

    // Warm studio lighting
    scene.add(new THREE.AmbientLight(0xfff7ee, 1.35));
    const key = new THREE.DirectionalLight(0xfff1dc, 1.4);
    key.position.set(3.2, 5.2, 4.2);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xd9ecfa, 0.65);
    fill.position.set(-4, 2, 2.5);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xf6cf76, 0.55);
    rim.position.set(0, 3, -4);
    scene.add(rim);

    // Soft clay-plush materials
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xf4ece4, roughness: 0.62, metalness: 0.04 });
    const innerEarMat = new THREE.MeshStandardMaterial({ color: 0xf2c6b4, roughness: 0.72 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf2b705, roughness: 0.35, metalness: 0.25 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xd9483b, roughness: 0.45 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x262124, roughness: 0.28 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
    const cheekMat = new THREE.MeshStandardMaterial({ color: 0xe88b7d, roughness: 0.8, transparent: true, opacity: 0.6 });
    const shawlMat = new THREE.MeshStandardMaterial({ color: 0xe07a5f, roughness: 0.65 });
    const capAutoMat = new THREE.MeshStandardMaterial({ color: 0xe8b44c, roughness: 0.55 });
    const capCourierMat = new THREE.MeshStandardMaterial({ color: 0x3b8698, roughness: 0.52 });
    const boxMat = new THREE.MeshStandardMaterial({ color: 0xd6a772, roughness: 0.75 });
    const tapeMat = new THREE.MeshStandardMaterial({ color: 0xf4e3c1, roughness: 0.5 });

    // Soft ground shadow disc
    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.18, 36),
      new THREE.MeshBasicMaterial({ color: 0xc2cfd9, transparent: true, opacity: 0.42 }),
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = -1.02;
    scene.add(shadowDisc);

    // Root character group
    const root = new THREE.Group();
    scene.add(root);

    // Plump clay body
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.76, 32, 24), skinMat);
    body.scale.set(1.02, 0.96, 0.94);
    body.position.set(0, -0.34, 0);
    root.add(body);

    // Cute Mysore shawl/scarf around neck
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.13, 14, 32), shawlMat);
    scarf.rotation.x = Math.PI / 2;
    scarf.position.set(0, 0.14, 0.04);
    root.add(scarf);

    // Chubby feet
    const footGeo = new THREE.SphereGeometry(0.24, 20, 16);
    const leftFoot = new THREE.Mesh(footGeo, skinMat);
    leftFoot.scale.set(1, 0.72, 1.25);
    leftFoot.position.set(-0.38, -0.9, 0.18);
    root.add(leftFoot);
    const rightFoot = leftFoot.clone();
    rightFoot.position.x = 0.38;
    root.add(rightFoot);

    // Chubby little arms
    const armGeo = new THREE.CapsuleGeometry(0.16, 0.28, 10, 16);
    const leftArm = new THREE.Mesh(armGeo, skinMat);
    leftArm.position.set(-0.74, -0.26, 0.15);
    leftArm.rotation.z = 0.55;
    root.add(leftArm);
    const rightArm = new THREE.Mesh(armGeo, skinMat);
    rightArm.position.set(0.74, -0.26, 0.15);
    rightArm.rotation.z = -0.55;
    root.add(rightArm);

    // Head group (for nodding / tilting)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.62, 0.05);
    root.add(headGroup);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.74, 32, 26), skinMat);
    head.scale.set(1.04, 0.98, 0.96);
    headGroup.add(head);

    // Royal Mysore gold headband & kumkuma tilak
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.055, 12, 32, Math.PI), goldMat);
    band.rotation.z = 0;
    band.position.set(0, 0.28, 0.25);
    headGroup.add(band);

    const tilak = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 12), redMat);
    tilak.scale.set(0.9, 1.25, 0.6);
    tilak.position.set(0, 0.34, 0.69);
    headGroup.add(tilak);

    // Big expressive elephant ears
    const makeEar = (side: -1 | 1) => {
      const g = new THREE.Group();
      g.position.set(side * 0.68, 0.02, -0.05);
      const outer = new THREE.Mesh(new THREE.SphereGeometry(0.48, 24, 18), skinMat);
      outer.scale.set(0.72, 1.05, 0.24);
      outer.position.set(side * 0.22, 0, 0);
      g.add(outer);
      const inner = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 14), innerEarMat);
      inner.scale.set(0.68, 0.98, 0.16);
      inner.position.set(side * 0.22, -0.02, 0.08);
      g.add(inner);
      return g;
    };
    const leftEar = makeEar(-1);
    const rightEar = makeEar(1);
    headGroup.add(leftEar, rightEar);

    // Round glasses + glossy eyes
    const eyeGroup = new THREE.Group();
    headGroup.add(eyeGroup);
    const glassGeo = new THREE.TorusGeometry(0.2, 0.028, 12, 28);
    const leftGlass = new THREE.Mesh(glassGeo, darkMat);
    leftGlass.position.set(-0.27, 0.06, 0.66);
    const rightGlass = new THREE.Mesh(glassGeo, darkMat);
    rightGlass.position.set(0.27, 0.06, 0.66);
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.032, 0.03), darkMat);
    bridge.position.set(0, 0.07, 0.66);
    eyeGroup.add(leftGlass, rightGlass, bridge);

    const eyeGeo = new THREE.SphereGeometry(0.095, 18, 14);
    const leftEye = new THREE.Mesh(eyeGeo, darkMat);
    leftEye.position.set(-0.27, 0.06, 0.65);
    const rightEye = new THREE.Mesh(eyeGeo, darkMat);
    rightEye.position.set(0.27, 0.06, 0.65);
    const glintGeo = new THREE.SphereGeometry(0.032, 10, 10);
    const leftGlint = new THREE.Mesh(glintGeo, whiteMat);
    leftGlint.position.set(-0.24, 0.09, 0.73);
    const rightGlint = new THREE.Mesh(glintGeo, whiteMat);
    rightGlint.position.set(0.3, 0.09, 0.73);
    eyeGroup.add(leftEye, rightEye, leftGlint, rightGlint);

    // Rosy cheeks
    const cheekGeo = new THREE.SphereGeometry(0.11, 14, 12);
    const leftCheek = new THREE.Mesh(cheekGeo, cheekMat);
    leftCheek.scale.set(1.2, 0.75, 0.4);
    leftCheek.position.set(-0.44, -0.14, 0.56);
    const rightCheek = leftCheek.clone();
    rightCheek.position.x = 0.44;
    headGroup.add(leftCheek, rightCheek);

    // Articulated cute trunk
    const trunkGroup = new THREE.Group();
    trunkGroup.position.set(0, -0.16, 0.66);
    headGroup.add(trunkGroup);
    const seg1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.22, 10, 16), skinMat);
    seg1.position.set(0, -0.1, 0.08);
    seg1.rotation.x = -0.35;
    trunkGroup.add(seg1);
    const seg2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.22, 10, 16), skinMat);
    seg2.position.set(0.04, -0.28, 0.2);
    seg2.rotation.x = 0.35;
    seg2.rotation.z = 0.3;
    trunkGroup.add(seg2);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.105, 14, 12), skinMat);
    tip.position.set(0.14, -0.32, 0.3);
    trunkGroup.add(tip);

    // Scenario Prop 1: Bengaluru Auto Driver Cap
    const autoProp = new THREE.Group();
    const autoDome = new THREE.Mesh(new THREE.SphereGeometry(0.46, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), capAutoMat);
    autoDome.position.set(0, 0.48, 0);
    const autoVisor = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.05, 24, 1, false, -0.9, 1.8), darkMat);
    autoVisor.position.set(0, 0.5, 0.22);
    autoVisor.rotation.x = 0.12;
    autoProp.add(autoDome, autoVisor);
    autoProp.visible = false;
    headGroup.add(autoProp);

    // Scenario Prop 2: Courier Delivery Cap + 3D Cardboard Parcel
    const courierCap = new THREE.Group();
    const cDome = new THREE.Mesh(new THREE.SphereGeometry(0.46, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), capCourierMat);
    cDome.position.set(0, 0.48, 0);
    const cVisor = autoVisor.clone();
    courierCap.add(cDome, cVisor);
    courierCap.visible = false;
    headGroup.add(courierCap);

    const parcelGroup = new THREE.Group();
    const parcelBox = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.52, 0.54), boxMat);
    const parcelTape = new THREE.Mesh(new THREE.BoxGeometry(0.63, 0.1, 0.14), tapeMat);
    parcelTape.position.y = 0.22;
    parcelGroup.add(parcelBox, parcelTape);
    parcelGroup.position.set(1.18, -0.72, 0.35);
    parcelGroup.rotation.y = -0.35;
    parcelGroup.visible = false;
    root.add(parcelGroup);

    // Resize observer
    const onResize = () => {
      const nw = host.clientWidth || 320;
      const nh = host.clientHeight || 260;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
    ro?.observe(host);

    // Animation loop
    let raf = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.elapsedTime;
      const st = stateRef.current;

      // Inertia spin when not dragging
      if (!st.dragging) {
        st.rotY += st.velY;
        st.velY *= 0.92;
        if (Math.abs(st.velY) < 0.0005) {
          // Gentle return toward front-facing angle
          st.rotY += (0.12 * Math.sin(t * 0.6) - st.rotY) * 0.015;
        }
      }

      // Jump arc
      let jumpY = 0;
      if (st.jumpT > 0) {
        st.jumpT = Math.max(0, st.jumpT - dt * 2.2);
        jumpY = Math.sin(st.jumpT * Math.PI) * 0.55;
      }

      const excited = st.mood === "excited" || st.mood === "proud";
      const thinking = st.mood === "thinking" || st.mood === "curious";

      // Breathing & jump
      const bob = Math.sin(t * (excited ? 4.5 : 2.3)) * (excited ? 0.06 : 0.035);
      root.position.y = bob + jumpY;
      root.rotation.y = st.rotY;
      root.rotation.x = st.rotX;

      // Shadow scales inversely with jump height
      const sScale = Math.max(0.65, 1 - jumpY * 0.45);
      shadowDisc.scale.set(sScale, sScale, 1);

      // Head nod & tilt
      headGroup.rotation.x = st.speaking
        ? Math.sin(t * 11) * 0.1
        : thinking
          ? -0.06
          : Math.sin(t * 1.8) * 0.03;
      headGroup.rotation.z = thinking ? 0.14 : Math.sin(t * 1.4) * 0.03;

      // Ear flap
      const earWave = (st.jumpT > 0 ? 0.42 : st.speaking ? 0.16 : 0.07) * Math.sin(t * (st.jumpT > 0 ? 18 : 3.2));
      leftEar.rotation.y = -0.18 - Math.abs(earWave);
      rightEar.rotation.y = 0.18 + Math.abs(earWave);

      // Trunk animation
      trunkGroup.rotation.x = excited || st.jumpT > 0
        ? -0.45 + Math.sin(t * 10) * 0.12
        : st.speaking
          ? -0.18 + Math.sin(t * 12) * 0.12
          : Math.sin(t * 2.2) * 0.06;

      // Arm bounce
      leftArm.rotation.z = 0.55 + (excited || st.jumpT > 0 ? 0.35 + Math.sin(t * 12) * 0.15 : Math.sin(t * 2.3) * 0.05);
      rightArm.rotation.z = -0.55 - (excited || st.jumpT > 0 ? 0.35 + Math.sin(t * 12) * 0.15 : Math.sin(t * 2.3) * 0.05);

      // Periodic blink
      const blinkPhase = t % 4.2;
      const eyeScaleY = blinkPhase > 4.05 ? 0.15 : 1;
      leftEye.scale.y = eyeScaleY;
      rightEye.scale.y = eyeScaleY;

      // Toggle scenario props
      autoProp.visible = st.prop === "auto";
      courierCap.visible = st.prop === "courier";
      parcelGroup.visible = st.prop === "courier";
      if (parcelGroup.visible) {
        parcelGroup.position.y = -0.72 + Math.sin(t * 2.4) * 0.03;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentElement === host) host.removeChild(renderer.domElement);
    };
  }, [webglOk]);

  if (!webglOk) {
    return (
      <div className="mascot-3d-fallback" onClick={onPoke}>
        <MascotAvatar mood={mood} size={120} />
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      className="mascot-3d-stage"
      role="img"
      aria-label="Interactive 3D Chinnu character — drag to spin or tap to play"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture?.(e.pointerId);
        stateRef.current.dragging = true;
        stateRef.current.moved = false;
        stateRef.current.lastX = e.clientX;
        stateRef.current.lastY = e.clientY;
        stateRef.current.velY = 0;
      }}
      onPointerMove={(e) => {
        if (!stateRef.current.dragging) return;
        const dx = e.clientX - stateRef.current.lastX;
        const dy = e.clientY - stateRef.current.lastY;
        if (Math.hypot(dx, dy) > 4) stateRef.current.moved = true;
        stateRef.current.rotY += dx * 0.012;
        stateRef.current.rotX = Math.max(-0.28, Math.min(0.32, stateRef.current.rotX + dy * 0.006));
        stateRef.current.velY = dx * 0.009;
        stateRef.current.lastX = e.clientX;
        stateRef.current.lastY = e.clientY;
      }}
      onPointerUp={() => {
        const wasTap = !stateRef.current.moved;
        stateRef.current.dragging = false;
        if (wasTap) {
          stateRef.current.jumpT = 1.0;
          navigator.vibrate?.(10);
          onPoke?.();
        }
      }}
      onPointerCancel={() => {
        stateRef.current.dragging = false;
      }}
    />
  );
}
