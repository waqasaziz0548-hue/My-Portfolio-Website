import * as THREE from 'three';
export function makePlanetTexture(c1, c2, seed = 1) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 256); grad.addColorStop(0, c1); grad.addColorStop(0.5, c2); grad.addColorStop(1, c1);
  g.fillStyle = grad; g.fillRect(0, 0, 512, 256);
  let s = seed * 9301 + 49297; const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 70; i++) { g.globalAlpha = 0.06 + rnd() * 0.12; g.fillStyle = rnd() > 0.5 ? '#ffffff' : '#000000'; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 256, 20 + rnd() * 90, 2 + rnd() * 14, 0, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
