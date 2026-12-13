"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type OrbElement = "fire" | "water" | "earth" | "air";

const MODE: Record<OrbElement, number> = { fire: 0, water: 1, earth: 2, air: 3 };

const GLOW: Record<OrbElement, [number, number, number]> = {
  fire: [1.0, 0.38, 0.08],
  water: [0.25, 0.65, 1.0],
  earth: [0.35, 0.85, 0.45],
  air: [1.0, 0.92, 0.7],
};

/* Ashima 3D simplex noise + fbm (shared by vertex & fragment shaders) */
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float fbm(vec3 p){
  float v=0.0; float a=0.5;
  for(int i=0;i<5;i++){ v+=a*snoise(p); p*=2.02; a*=0.5; }
  return v;
}
`;

const VERT = /* glsl */ `
uniform float uTime;
uniform int uMode;
uniform float uHover;
varying vec3 vNormal;
varying vec3 vPos;
varying vec3 vViewDir;
${NOISE}
void main(){
  vec3 p = position;
  float amp = 0.0;
  float n = 0.0;
  if(uMode==0){ n = fbm(p*1.8 + vec3(0.0,-uTime*0.9,0.0)); amp = 0.09 + 0.05*uHover; }
  else if(uMode==1){ n = snoise(p*1.4 + vec3(uTime*0.35)); amp = 0.045 + 0.03*uHover; }
  else if(uMode==2){ n = fbm(p*2.2); amp = 0.05; }
  else { n = snoise(p*1.2 + vec3(uTime*0.25,uTime*0.15,0.0)); amp = 0.035 + 0.02*uHover; }
  p += normal * n * amp;
  vec4 world = modelMatrix * vec4(p,1.0);
  vPos = position;
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(cameraPosition - world.xyz);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const FRAG = /* glsl */ `
precision highp float;
uniform float uTime;
uniform int uMode;
uniform float uHover;
varying vec3 vNormal;
varying vec3 vPos;
varying vec3 vViewDir;
${NOISE}
void main(){
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vViewDir);
  float fres = pow(1.0 - max(dot(N,V),0.0), 2.5);
  vec3 L = normalize(vec3(-0.5,0.7,0.8));
  float diff = max(dot(N,L),0.0);
  vec3 H = normalize(L+V);
  float spec = pow(max(dot(N,H),0.0), 60.0);
  vec3 col;
  float alpha = 1.0;

  if(uMode==0){
    // FIRE — turbulent plasma rising upward
    vec3 q = vPos*2.2 + vec3(0.0,-uTime*1.4,0.0);
    float n = fbm(q + fbm(q*0.8 + uTime*0.3));
    float t = clamp(n*0.9+0.55, 0.0, 1.0);
    vec3 c0 = vec3(0.18,0.0,0.0);
    vec3 c1 = vec3(0.85,0.12,0.02);
    vec3 c2 = vec3(1.0,0.48,0.05);
    vec3 c3 = vec3(1.0,0.86,0.45);
    col = mix(c0,c1,smoothstep(0.0,0.35,t));
    col = mix(col,c2,smoothstep(0.35,0.65,t));
    col = mix(col,c3,smoothstep(0.65,0.95,t));
    col += vec3(1.0,0.45,0.1)*fres*1.4;
    col *= 1.1 + 0.25*uHover;
  } else if(uMode==1){
    // WATER — deep ocean with flowing caustics
    vec3 q = vPos*3.0;
    float w = fbm(q + vec3(uTime*0.25, uTime*0.18, 0.0));
    float c = abs(sin((w + snoise(q*1.7 - uTime*0.3)*0.5)*6.0));
    float caustic = pow(1.0 - c, 6.0);
    vec3 deep = vec3(0.01,0.06,0.2);
    vec3 mid = vec3(0.03,0.32,0.62);
    col = mix(deep, mid, 0.5 + 0.5*w);
    col *= 0.45 + 0.75*diff;
    col += vec3(0.55,0.9,1.0)*caustic*0.55;
    col += vec3(1.0)*spec*1.2;
    col += vec3(0.35,0.8,1.0)*fres*1.1;
    col *= 1.0 + 0.2*uHover;
  } else if(uMode==2){
    // EARTH — moss, soil, stone and veins of gold
    vec3 q = vPos*2.6;
    float h = fbm(q);
    float detail = fbm(q*4.0)*0.5;
    vec3 soil = vec3(0.28,0.17,0.08);
    vec3 moss = vec3(0.13,0.38,0.12);
    vec3 leaf = vec3(0.32,0.6,0.22);
    vec3 stone = vec3(0.42,0.38,0.32);
    col = mix(soil, moss, smoothstep(-0.1,0.15,h+detail*0.3));
    col = mix(col, leaf, smoothstep(0.25,0.5,h));
    col = mix(col, stone, 1.0 - smoothstep(-0.5,-0.35,h));
    float vein = 1.0 - smoothstep(0.0,0.035,abs(snoise(vPos*3.5 + 7.0)));
    float pulse = 0.6 + 0.4*sin(uTime*1.5);
    col = mix(col, vec3(1.0,0.78,0.3)*1.4, vein*0.7*pulse);
    col *= 0.35 + 0.85*diff;
    col += vec3(0.4,0.85,0.45)*fres*0.6;
    col *= 1.0 + 0.2*uHover;
  } else {
    // AIR — swirling clouds, luminous and translucent
    vec3 q = vPos*2.0;
    vec3 warp = vec3(fbm(q + uTime*0.15), fbm(q + 3.1 - uTime*0.12), fbm(q + 7.3));
    float n = fbm(q + warp*1.6 + vec3(uTime*0.2,0.0,0.0));
    float t = clamp(n*0.8+0.5,0.0,1.0);
    vec3 sky = vec3(0.55,0.68,0.88);
    vec3 cloud = vec3(0.98,0.97,0.94);
    vec3 gold = vec3(1.0,0.84,0.55);
    col = mix(sky, cloud, smoothstep(0.35,0.8,t));
    col = mix(col, gold, smoothstep(0.75,1.0,t)*0.6);
    col *= 0.7 + 0.45*diff;
    col += vec3(1.0,0.97,0.9)*fres*1.3;
    alpha = 0.82 + 0.18*fres;
    col *= 1.0 + 0.2*uHover;
  }
  gl_FragColor = vec4(col, alpha);
}
`;

const HALO_VERT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vViewDir;
void main(){
  vec4 world = modelMatrix * vec4(position,1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(cameraPosition - world.xyz);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;
const HALO_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uIntensity;
varying vec3 vNormal;
varying vec3 vViewDir;
void main(){
  float d = dot(normalize(vNormal), normalize(vViewDir));
  float g = pow(clamp(1.0 + d, 0.0, 1.0), 3.0);
  gl_FragColor = vec4(uColor * g * uIntensity, g * uIntensity);
}
`;

const PARTICLE_VERT = /* glsl */ `
uniform float uTime;
uniform int uMode;
uniform float uPixelRatio;
attribute float aSeed;
varying float vAlpha;
void main(){
  vec3 p = position;
  float t = uTime*0.4 + aSeed*10.0;
  if(uMode==0){
    // embers rise and fade
    float life = fract(t*0.35 + aSeed);
    p.y += life*1.6 - 0.4;
    p.x += sin(t*2.0+aSeed*6.0)*0.08;
    vAlpha = (1.0-life)*smoothstep(0.0,0.1,life);
  } else if(uMode==1){
    // droplets orbit slowly
    float a = t*0.5;
    p = vec3(p.x*cos(a)-p.z*sin(a), p.y + sin(t+aSeed*6.0)*0.05, p.x*sin(a)+p.z*cos(a));
    vAlpha = 0.7;
  } else if(uMode==2){
    // dust drifts gently, falls
    float life = fract(t*0.15 + aSeed);
    p.y -= life*0.6;
    vAlpha = 0.6*(1.0-life);
  } else {
    // wisps swirl fast around
    float a = t*1.2;
    p = vec3(p.x*cos(a)-p.z*sin(a), p.y + sin(a*0.7)*0.1, p.x*sin(a)+p.z*cos(a));
    vAlpha = 0.55;
  }
  vec4 mv = modelViewMatrix * vec4(p,1.0);
  gl_PointSize = (uMode==0 ? 7.0 : 5.0) * uPixelRatio * (4.4/-mv.z);
  gl_Position = projectionMatrix * mv;
}
`;
const PARTICLE_FRAG = /* glsl */ `
uniform vec3 uColor;
varying float vAlpha;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) * vAlpha;
  gl_FragColor = vec4(uColor, a);
}
`;

interface ElementOrbProps {
  element: OrbElement;
  hovered?: boolean;
  className?: string;
}

/**
 * A living, 3D elemental sphere rendered with WebGL (three.js).
 * Drag to spin it; hover to make it flare.
 */
export function ElementOrb({ element, hovered = false, className }: ElementOrbProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(hovered);
  hoverRef.current = hovered;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      mount.classList.add("orb-fallback");
      return;
    }
    const pixelRatio = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 4.4);

    const group = new THREE.Group();
    group.rotation.z = 0.25;
    scene.add(group);

    const mode = MODE[element];
    const glow = new THREE.Color(...GLOW[element]);

    const uniforms = {
      uTime: { value: 0 },
      uMode: { value: mode },
      uHover: { value: 0 },
    };
    const orbMat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      transparent: element === "air",
    });
    const orbGeo = new THREE.IcosahedronGeometry(1, 64);
    const orb = new THREE.Mesh(orbGeo, orbMat);
    group.add(orb);

    const haloUniforms = { uColor: { value: glow }, uIntensity: { value: 0.9 } };
    const haloMat = new THREE.ShaderMaterial({
      vertexShader: HALO_VERT,
      fragmentShader: HALO_FRAG,
      uniforms: haloUniforms,
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Mesh(new THREE.SphereGeometry(1.32, 48, 48), haloMat);
    scene.add(halo);

    // Elemental particles
    const COUNT = element === "fire" ? 90 : 70;
    const positions = new Float32Array(COUNT * 3);
    const seeds = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const r = 1.1 + Math.random() * 0.45;
      const y = (Math.random() - 0.5) * (element === "fire" ? 1.2 : 1.8);
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * r;
      seeds[i] = Math.random();
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    const pMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      uniforms: {
        uTime: uniforms.uTime,
        uMode: { value: mode },
        uPixelRatio: { value: pixelRatio },
        uColor: { value: glow.clone().multiplyScalar(element === "air" ? 1 : 1.3) },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    scene.add(new THREE.Points(pGeo, pMat));

    // Resize
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // Drag to spin (a drag is not treated as a click)
    let dragging = false;
    let moved = 0;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let velY = 0;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      moved = 0;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      moved += Math.abs(dx) + Math.abs(dy);
      velY = dx * 0.01;
      velX = dy * 0.01;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };
    const onClickCapture = (e: MouseEvent) => {
      if (moved > 6) {
        e.stopPropagation();
        e.preventDefault();
      }
    };
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("click", onClickCapture, true);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    // Only animate while visible
    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(mount);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    let raf = 0;
    let hoverEase = 0;
    let scale = 1;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const speed = reduceMotion ? 0.15 : 1;
      uniforms.uTime.value += dt * speed;

      hoverEase += ((hoverRef.current ? 1 : 0) - hoverEase) * 0.08;
      uniforms.uHover.value = hoverEase;
      haloUniforms.uIntensity.value = 0.85 + hoverEase * 0.6;
      const targetScale = 1 + hoverEase * 0.08;
      scale += (targetScale - scale) * 0.1;
      group.scale.setScalar(scale);
      halo.scale.setScalar(scale);

      const baseSpin = element === "air" ? 0.35 : element === "earth" ? 0.12 : 0.2;
      group.rotation.y += (baseSpin * (1 + hoverEase * 1.5)) * dt * speed + velY;
      group.rotation.x += velX;
      velX *= 0.92;
      velY *= 0.92;

      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      orbGeo.dispose();
      orbMat.dispose();
      halo.geometry.dispose();
      haloMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, [element]);

  return <div ref={mountRef} className={className} style={{ touchAction: "pan-y" }} />;
}
