import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import tela1 from './tex/tela1.webp';
import tela2 from './tex/tela2.webp';
import tela3 from './tex/tela3.webp';
import logoSrc from './tex/logo.webp';
import QR from './qr.json';
import SOLAR from './solar.json';

const AMARELO = '#FFCC00', PRETO = '#111111';
const $ = (s) => document.querySelector(s);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (t) => t * t * (3 - 2 * t);
const faixa = (v, a, b) => clamp((v - a) / (b - a));
const parado = matchMedia('(prefers-reduced-motion: reduce)');

const hero = $('.hero'), passos = [...document.querySelectorAll('.passo')];
const secPassos = $('.passos'), prova = $('.prova'), final = $('.final');
const topo = $('.topo'), amareloEl = $('.fundo-amarelo'), quadroB = $('.cena-b-quadro');

/* ---------- DOM que acompanha o scroll ---------- */
let ultimoY = scrollY;
function atualizarDom() {
  const vh = innerHeight;
  const rp = secPassos.getBoundingClientRect(), rv = prova.getBoundingClientRect();
  const y = rv.top <= 0 ? vh * 2 : Math.max(0, rp.top);
  amareloEl.style.transform = `translateY(${y}px)`;
  topo.classList.toggle('escuro', rp.top < 36 && rv.bottom > 36);
  const s = scrollY, rf = final.getBoundingClientRect();
  if (Math.abs(s - ultimoY) > 4) {
    topo.classList.toggle('some', s > ultimoY && s > vh * 0.5 && rf.top > 0);
    ultimoY = s;
  }
  // o texto some ao sair, para nao passar por cima do celular
  [hero, ...passos].forEach((e) => {
    const b = e.getBoundingClientRect().bottom;
    if (b < -50 || b > vh * 2) return;
    e.querySelector('.hero-texto,.passo-texto').style.opacity = document.documentElement.classList.contains('sem-3d') ? 1 : 1 - faixa(b, vh * 0.94, vh * 0.72);
  });
  const rb = quadroB.getBoundingClientRect();
  if (!parado.matches) quadroB.style.setProperty('--p', suave(faixa(rb.top, vh * 0.85, vh * 0.12)).toFixed(4));
}

/* ---------- Linha do tempo ----------
   0 hero parado, 1 a 4 = passo no centro, i+.5 = acao do passo concluida,
   5 a 6 = remontagem no CTA */
function tempo() {
  const s = scrollY, vh = innerHeight, top = (e) => e.getBoundingClientRect().top + s;
  if (prova.getBoundingClientRect().bottom < vh) {
    const a = top(final) - vh * 0.6, b = top(final) + final.offsetHeight - vh;
    return 5 + faixa(s, a, a + (b - a) * 0.85);
  }
  const pts = [[0, 0]];
  passos.forEach((p, i) => {
    const t = top(p);
    pts.push([t, i + 1], [t + p.offsetHeight - vh, i + 1.5]);
  });
  for (let i = 1; i < pts.length; i++)
    if (s <= pts[i][0]) return pts[i - 1][1] + faixa(s, pts[i - 1][0], pts[i][0]) * (pts[i][1] - pts[i - 1][1]);
  return 4.5;
}

const imagem = (src) => new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = erro; i.src = src; });

async function iniciar() {
  const canvas = $('#cena');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  const [t1, t2, t3, logo] = await Promise.all([tela1, tela2, tela3, logoSrc].map(imagem));
  await Promise.allSettled([document.fonts.load('60px "Archivo Black"'), document.fonts.load('800 60px Inter')]);

  const movel = matchMedia('(max-width: 860px)');
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const cena = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);

  /* Ambiente: estudio escuro com paineis de luz branca e amarela */
  {
    const s = new THREE.Scene();
    s.background = new THREE.Color(0x0b0b0b);
    const painel = (cor, f, w, h, x, y, z) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(f), side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
    };
    painel('#ffffff', 5, 5, 2.5, 0, 7, 2);
    painel('#ffffff', 3, 1.4, 6, -7, 1, 3);
    painel('#ffffff', 1.5, 7, 5, 1, 2, 7);
    painel('#ffc400', 9, 1.2, 7, 7, 1, -2);
    painel('#ffc400', 5, 1, 6, -6, 1, -5);
    const pm = new THREE.PMREMGenerator(renderer);
    cena.environment = pm.fromScene(s, 0.03).texture;
    pm.dispose();
  }
  const sol = new THREE.DirectionalLight(0xffffff, 1.9);
  sol.position.set(-2.5, 6, 5);
  sol.castShadow = true;
  sol.shadow.mapSize.setScalar(movel.matches ? 1024 : 2048);
  sol.shadow.radius = 7;
  sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.02;
  Object.assign(sol.shadow.camera, { left: -5, right: 5, top: 5, bottom: -4, near: 1, far: 18 });
  cena.add(sol);
  const contra = new THREE.DirectionalLight(0xffc400, 3.2);
  contra.position.set(4, 2.5, -5);
  cena.add(contra);

  const CHAO = -1.75;
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.3 }));
  chao.rotation.x = -Math.PI / 2; chao.position.y = CHAO; chao.receiveShadow = true;
  cena.add(chao);

  /* Contraluz: halo e aro amarelos atras do conjunto */
  const halo = new THREE.Group();
  {
    const c = document.createElement('canvas'); c.width = c.height = 512;
    const x = c.getContext('2d'), g = x.createRadialGradient(256, 256, 0, 256, 256, 256);
    g.addColorStop(0, 'rgba(255,196,0,.42)'); g.addColorStop(0.45, 'rgba(255,190,0,.16)'); g.addColorStop(1, 'rgba(255,190,0,0)');
    x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    const luz = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false }));
    const aro = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.014, 10, 160), new THREE.MeshBasicMaterial({ color: AMARELO, transparent: true, toneMapped: false }));
    aro.position.z = 0.02; halo.add(luz, aro); halo.position.set(0.35, 0.1, -2.6);
    cena.add(halo);
  }

  const retangulo = (w, h, r) => {
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
    s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
    s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
    s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
    return s;
  };
  const plano = (w, h, r) => {
    const g = new THREE.ShapeGeometry(retangulo(w, h, r), 24), p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
    return g;
  };
  const bloco = (w, h, d, r, b) => {
    const g = new THREE.ExtrudeGeometry(retangulo(w - 2 * b, h - 2 * b, r - b), { depth: d - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 5, curveSegments: 20 });
    g.translate(0, 0, -(d - 2 * b) / 2);
    return g;
  };
  const textura = (c) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso;
    return t;
  };
  const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const malha = (g, m, pai, sombra = true) => { const o = new THREE.Mesh(g, m); o.castShadow = sombra; pai.add(o); return o; };

  /* ---------- Celular ---------- */
  const celular = new THREE.Group();
  const LT = 1.34, AT = LT * 2532 / 1170;
  const fosco = new THREE.MeshStandardMaterial({ color: 0x242424, roughness: 0.46, metalness: 0.5 });
  const vidro = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.25, metalness: 0.2 });
  malha(bloco(LT + 0.13, AT + 0.13, 0.17, 0.235, 0.035), fosco, celular);
  malha(plano(LT + 0.075, AT + 0.075, 0.205), vidro, celular, false).position.z = 0.0855;
  const cTela = tela(780, 1688), xTela = cTela.getContext('2d'), texTela = textura(cTela);
  const mTela = new THREE.MeshBasicMaterial({ map: texTela, toneMapped: false });
  malha(plano(LT, AT, 0.17), mTela, celular, false).position.z = 0.088;
  [[-1, 0.62, 0.16], [-1, 0.3, 0.28], [-1, -0.06, 0.28], [1, 0.25, 0.42]].forEach(([l, y, h]) => {
    malha(new RoundedBoxGeometry(0.03, h, 0.06, 3, 0.012), fosco, celular, false).position.set(l * (LT / 2 + 0.068), y, 0);
  });
  {
    const m = malha(bloco(0.6, 0.6, 0.05, 0.16, 0.015), fosco, celular); m.position.set(0.36, AT / 2 - 0.36, -0.1);
    const aro = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.25, metalness: 0.9 });
    [[0.22, 0.14], [0.22, -0.14], [-0.02, 0]].forEach(([x, y]) => {
      const a = malha(new THREE.CylinderGeometry(0.115, 0.115, 0.05, 36), aro, celular, false);
      a.rotation.x = Math.PI / 2; a.position.set(0.26 + x, AT / 2 - 0.36 + y, -0.135);
      const l = malha(new THREE.CircleGeometry(0.082, 36), vidro, celular, false);
      l.rotation.y = Math.PI; l.position.set(0.26 + x, AT / 2 - 0.36 + y, -0.1605);
    });
  }
  const cLogo = tela(276, 276); cLogo.getContext('2d').drawImage(logo, 0, 0);
  const texLogo = textura(cLogo);
  const selo = (d, pai) => malha(new THREE.CircleGeometry(d / 2, 48), new THREE.MeshBasicMaterial({ map: texLogo, transparent: true, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }), pai, false);
  { const s = selo(0.62, celular); s.rotation.y = Math.PI; s.position.set(0, -0.1, -0.0865); }
  cena.add(celular);

  /* Tela do app: PNGs reais + acoes do passo */
  const assinatura = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const dAss = 'M330 1925 C350 1800 400 1640 430 1650 C465 1665 385 1880 350 1905 C330 1918 325 1870 390 1840 C440 1815 460 1850 445 1885 C430 1920 485 1915 505 1850 C500 1905 520 1925 545 1870 C550 1845 565 1850 560 1885 C560 1920 590 1905 605 1860 C615 1835 640 1840 632 1865 C612 1920 650 1925 680 1870 C720 1780 745 1690 725 1690 C700 1700 680 1910 705 1912 C745 1910 760 1850 790 1850 C815 1855 780 1915 805 1912 C840 1905 870 1870 930 1850';
  assinatura.setAttribute('d', dAss);
  const pAss = new Path2D(dAss), nAss = assinatura.getTotalLength();
  let chave = '';
  function pintarTela(n, acao) {
    const k = n + ':' + (n === 3 ? +(acao > 0.02) : Math.round(acao * 160));
    if (k === chave) return;
    chave = k;
    const x = xTela;
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.drawImage([t1, t2, t3][n - 1], 0, 0, 780, 1688);
    x.scale(780 / 1170, 1688 / 2532);
    if (n === 1) {
      const y = 1060 + 550 * (0.5 - 0.5 * Math.cos(acao * Math.PI * 3));
      const g = x.createLinearGradient(0, y - 90, 0, y + 90);
      g.addColorStop(0, 'rgba(255,204,0,0)'); g.addColorStop(0.5, 'rgba(255,204,0,.55)'); g.addColorStop(1, 'rgba(255,204,0,0)');
      x.fillStyle = g; x.fillRect(249, Math.max(997, y - 90), 672, Math.min(1669, y + 90) - Math.max(997, y - 90));
      x.fillStyle = AMARELO; x.beginPath(); x.roundRect(201, y - 6, 768, 12, 6); x.fill();
    }
    if (n === 2) {
      const p = faixa(acao, 0.02, 0.72);
      if (p > 0) {
        x.save(); x.strokeStyle = PRETO; x.lineWidth = 9; x.lineCap = x.lineJoin = 'round';
        x.setLineDash([nAss * p, nAss * 2]); x.stroke(pAss); x.restore();
      }
      const d = 18 * Math.sin(faixa(acao, 0.78, 1) * Math.PI);
      if (d > 0.5) {
        const e = 780 / 1170;
        x.fillStyle = '#F5F5F5'; x.fillRect(50, 2244, 1070, 212);
        x.fillStyle = PRETO; x.beginPath(); x.roundRect(60, 2250 + d, 1050, 201 - d, 54); x.fill();
        x.save(); x.beginPath(); x.roundRect(60, 2250 + d, 1050, 181, 54); x.clip();
        x.drawImage(t2, 60 * e, 2250 * e, 1050 * e, 181 * e, 60, 2250 + d, 1050, 181); x.restore();
      }
    }
    if (n === 3 && acao > 0.02) { x.fillStyle = '#fff'; x.fillRect(110, 1270, 950, 260); } // a palavra saiu da tela
    texTela.needsUpdate = true;
  }

  /* ---------- Plaquinha: so logo e QR ---------- */
  const placa = new THREE.Group();
  {
    const L = 1.0, A = 1.4;
    const corpo = new THREE.Group(); corpo.position.y = A / 2 + 0.06; corpo.rotation.x = -0.12; placa.add(corpo);
    malha(bloco(L, A, 0.07, 0.1, 0.018), new THREE.MeshStandardMaterial({ color: 0xf4f2ec, roughness: 0.35 }), corpo);
    const c = tela(1000, 1400), x = c.getContext('2d');
    x.fillStyle = '#fbfaf6'; x.fillRect(0, 0, 1000, 1400);
    x.fillStyle = PRETO; x.beginPath(); x.roundRect(90, 100, 820, 210, 105); x.fill();
    x.drawImage(logo, 118, 123, 164, 164);
    x.fillStyle = AMARELO; x.font = '62px "Archivo Black"'; x.textBaseline = 'middle'; x.fillText('ZÉ RECEBEDOR', 312, 209, 550);
    const m = 26, q = 29 * m, ox = (1000 - q) / 2, oy = 450;
    x.fillStyle = PRETO;
    QR.forEach((l, i) => [...l].forEach((v, j) => { if (v === '1') x.fillRect(ox + j * m, oy + i * m, m + 0.5, m + 0.5); }));
    const mapa = textura(c), mFace = new THREE.MeshStandardMaterial({ map: mapa, roughness: 0.45, emissive: 0xffffff, emissiveMap: mapa, emissiveIntensity: 0.4 });
    malha(plano(L - 0.04, A - 0.04, 0.085), mFace, corpo, false).position.z = 0.0358;
    const pe = malha(new RoundedBoxGeometry(L * 0.8, 0.07, 0.42, 3, 0.02), new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.5 }), placa); pe.position.set(0, 0.035, -0.04);
  }
  cena.add(placa);

  /* ---------- Caixa kraft ---------- */
  const caixa = new THREE.Group();
  {
    const W = 1.05, H = 0.72, D = 0.85;
    const c = tela(512, 512), x = c.getContext('2d');
    x.fillStyle = '#c58f55'; x.fillRect(0, 0, 512, 512);
    let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 9000; i++) {
      x.fillStyle = rnd() > 0.5 ? 'rgba(255,225,175,.10)' : 'rgba(75,40,10,.10)';
      x.fillRect(rnd() * 512, rnd() * 512, 2 + rnd() * 14, 1);
    }
    const kraft = new THREE.MeshStandardMaterial({ map: textura(c), roughness: 0.92 });
    malha(new RoundedBoxGeometry(W, H, D, 2, 0.012), kraft, caixa).position.y = H / 2;
    const fita = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.38 });
    malha(new THREE.BoxGeometry(0.17, 0.006, D + 0.008), fita, caixa, false).position.y = H + 0.002;
    [1, -1].forEach((l) => malha(new THREE.BoxGeometry(0.17, 0.2, 0.006), fita, caixa, false).position.set(0, H - 0.098, l * (D / 2 + 0.002)));
    const st = selo(0.36, caixa); st.position.set(-0.29, 0.29, D / 2 + 0.004);
    caixa.traverse((o) => { o.receiveShadow = true; });
  }
  cena.add(caixa);

  /* ---------- SOLAR em 3D ---------- */
  const palavra = new THREE.Group(), letras = [];
  {
    const E = 0.0108, frente = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.35, metalness: 0.1 });
    const lado = new THREE.MeshStandardMaterial({ color: 0x9a7700, roughness: 0.6 });
    const loader = new SVGLoader();
    SOLAR.letters.forEach((l) => {
      const { paths } = loader.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${l.d}"/></svg>`);
      const g = new THREE.ExtrudeGeometry(paths.flatMap((p) => p.toShapes()), { depth: 16, bevelEnabled: true, bevelSize: 0.7, bevelThickness: 0.9, bevelSegments: 3, curveSegments: 14 });
      g.translate(-l.w / 2, 35, 0); g.scale(E, E, E); g.rotateX(Math.PI);
      const m = malha(g, [frente, lado], palavra);
      m.userData.x = (l.x + l.w / 2 - SOLAR.width / 2) * E;
      letras.push(m);
    });
  }
  cena.add(palavra);

  /* ---------- Coreografia ----------
     [t, celular(x,y,z,rx,ry,rz), placa(x,y,z,ry), caixa(x,y,z,ry), camera(y, dist), alvoY]
     ry do celular acumula voltas: a tela troca quando ele esta de costas. */
  const V = Math.PI * 2;
  const Q = [
    [0,    [-0.75, 0.1, 0, -0.04, 0.32, 0.07],      [0.75, 0, 0.35, -0.3],         [1.75, 0, -0.1, -0.5],        [0.55, 9.6], -0.15],
    [0.5,  [-0.55, 0.3, 0, 0, 0.3 + V / 2, 0],      [1.2, 0.25, -0.7, -0.3 + V / 2], [-1.15, 0.15, 0.75, -0.5 + V / 2], [0.9, 10.6], -0.1],
    [1,    [-1.3, 4.6, -0.6, 0, 0.5 + V, 0.05],     [0, 0, 1.1, -0.18 + V],        [1.5, 0, -0.9, -0.5 + V],     [-0.35, 6.4], -0.98],
    [1.5,  [-1.3, 4.6, -0.6, 0, 0.5 + V, 0.05],     [0, 0, 1.3, 0.14 + V],         [1.5, 0, -0.9, -0.42 + V],    [-0.45, 6.0], -0.98],
    [2,    [-0.62, 0.05, 1.3, -0.05, 0.38 + V, 0.05], [1.05, 0, -0.5, -0.22 + V],  [2.7, 0, -1.9, -0.5 + V],     [0.3, 9.0], -0.12],
    [2.5,  [-0.5, 0.05, 1.3, -0.05, 0.28 + V, 0.03], [1.02, 0, -0.5, -0.2 + V],    [2.7, 0, -1.9, -0.45 + V],    [0.3, 8.8], -0.12],
    [3,    [0, 0.05, 0.6, -0.1, -0.24 + 2 * V, -0.03], [4.6, 0, -2, -0.6 + V],     [6, 0, -3, -0.4 + V],         [0.15, 7.6], -0.06],
    [3.5,  [0, 0.05, 0.6, -0.1, -0.1 + 2 * V, 0],   [4.6, 0, -2, -0.6 + V],        [6, 0, -3, -0.4 + V],         [0.15, 7.4], -0.06],
    [4,    [0, 0.05, 0, 0, 0.12 + 3 * V, 0],        [4.6, 0, -2, -0.6 + V],        [6, 0, -3, -0.4 + V],         [0.2, 8.6], -0.06],
    [4.5,  [0, 0.05, -0.3, 0, -0.08 + 3 * V, 0],    [4.6, 0, -2, -0.6 + V],        [6, 0, -3, -0.4 + V],         [0.2, 8.8], -0.06],
  ];
  const F = [
    [5,    [-0.75, 1.6, -1, 0.2, 0.3 + 2 * V, -0.2], [3.4, 0.2, -1, -1.4 + V],     [1.55, 5.2, 0, -1.6 + V],     [0.9, 11.2], -0.1],
    [5.55, [-0.75, 0.12, 0, -0.03, 0.3 + 3 * V, 0.06], [0.62, 0, 0.4, -0.28 + V],  [1.6, 3, 0.05, -1 + V],       [0.6, 10], -0.1],
    [6,    [-0.75, 0.1, 0, -0.04, 0.24 + 3 * V, 0.06], [0.62, 0, 0.4, -0.28 + V],  [1.6, 0, 0.05, -0.45 + V],    [0.55, 9.8], -0.1],
  ];
  // deslocamento do ponto central na tela (fracao da largura/altura)
  const ENQ = {
    mesa:  [[0, .235, 0], [1, .2, 0], [2, .22, 0], [3, .2, 0], [4, .21, 0], [4.5, .21, 0], [5, -.03, -.185], [6, -.03, -.185]],
    movel: [[0, -.06, .2], [1, 0, .14], [2, 0, .16], [3, 0, .17], [4, 0, .17], [4.5, 0, .17], [5, -.06, -.15], [6, -.06, -.15]],
  };
  const mistura = (a, b, k) => Array.isArray(a) ? a.map((v, i) => mistura(v, b[i], k)) : a + (b - a) * k;
  function quadro(lista, t) {
    if (t <= lista[0][0]) return lista[0];
    for (let i = 1; i < lista.length; i++)
      if (t <= lista[i][0]) return mistura(lista[i - 1], lista[i], suave(faixa(t, lista[i - 1][0], lista[i][0])));
    return lista[lista.length - 1];
  }

  let W = 0, H = 0;
  function medir() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (w === W && h === H) return false;
    W = w; H = h;
    renderer.setPixelRatio(Math.min(devicePixelRatio, movel.matches ? 1.75 : 2));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    return true;
  }

  function posar(t) {
    const [, c, p, x, cam, alvo] = quadro(t < 5 ? Q : F, t);
    celular.position.set(c[0], c[1], c[2]); celular.rotation.set(c[3], c[4], c[5]);
    placa.position.set(p[0], CHAO + p[1], p[2]); placa.rotation.y = p[3];
    caixa.position.set(x[0], CHAO + x[1], x[2]); caixa.rotation.y = x[3];
    const hf = t < 5 ? 1 - faixa(t, 0.45, 0.72) : faixa(t, 5, 5.6);
    halo.visible = hf > 0; halo.children.forEach((o) => { o.material.opacity = hf; }); halo.scale.setScalar((t < 5 ? 1 : 0.78) * (0.8 + 0.2 * hf)); halo.position.y = t < 5 ? 0.1 : -0.3;
    const longe = t >= 2.95 && t < 5;
    placa.visible = caixa.visible = !longe;

    // qual tela: troca com o celular de costas
    const volta = ((c[4] + Math.PI) / V) | 0;
    let n = 3, acao = 0;
    if (t < 5) {
      n = volta < 1 ? 3 : volta < 2 ? 1 : volta < 3 ? 2 : 3;
      acao = n === 1 ? faixa(t, 2, 2.5) : n === 2 ? faixa(t, 3, 3.5) : faixa(t, 4, 4.4);
    }
    pintarTela(n, acao);

    const s = t < 5 ? faixa(t, 4, 4.4) : 0;
    palavra.visible = s > 0.02;
    letras.forEach((m, i) => {
      const k = faixa(s, i * 0.09, i * 0.09 + 0.6), e = k === 0 ? 0 : 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
      const g = 0.245 + 0.755 * e;
      m.position.set(m.userData.x * g, 0.02 - 0.12 * (1 - e), 0.13 + 0.92 * e);
      m.scale.set(g, g, Math.max(0.02, e));
      m.rotation.set(0, (1 - e) * -0.5, 0);
    });
    palavra.rotation.y = -0.2;

    // no celular em pe, afasta o que precisar para caber na largura
    const est = camera.aspect < 1;
    const largura = t < 5 ? quadro([[0, 4.7], [0.5, 4.6], [1, 2.2], [2, 3.7], [3, 2.3], [4, 4.2], [4.12, 5]], t) : [0, 4.7];
    const util = t < 5 && !est ? 0.5 : 0.94;
    const minDist = largura[1] / (2 * Math.tan(THREE.MathUtils.degToRad(15)) * camera.aspect * util);
    const alturaUtil = est ? 1.55 : t >= 5 ? 1.16 : 1;
    const d = Math.max(cam[1] * (t < 5 && !est ? 1 : alturaUtil), minDist);
    camera.position.set(0, cam[0], d);
    camera.lookAt(0, alvo, 0);
    const [, ox, oy] = quadro(est || movel.matches ? ENQ.movel : ENQ.mesa, t);
    camera.setViewOffset(W, H, -ox * W, oy * H, W, H);
    chao.material.opacity = t > 0.6 && t < 5 ? 0.26 : 0.5;
  }

  let atual = null, antes = 0, sujo = true;
  function laco(agora) {
    requestAnimationFrame(laco);
    const dt = Math.min(0.05, (agora - antes) / 1000); antes = agora;
    const r = prova.getBoundingClientRect();
    if (r.top <= 0 && r.bottom >= innerHeight) return;
    let alvo = tempo();
    if (parado.matches) {
      alvo = alvo >= 5 ? 6 : alvo < 0.5 ? 0 : clamp(Math.round(alvo - 0.25), 1, 4) + 0.35;
      atual = alvo;
    }
    if (atual === null || Math.abs(alvo - atual) > 1.6 || (alvo >= 5) !== (atual >= 5)) { atual = alvo; sujo = true; }
    const novo = Math.abs(alvo - atual) < 0.0004 ? alvo : atual + (alvo - atual) * (1 - Math.exp(-dt * 9));
    if (medir()) sujo = true;
    if (novo === atual && !sujo && !parado.matches) return;
    if (parado.matches && laco.ultimo === alvo && !sujo) return;
    laco.ultimo = alvo; atual = novo; sujo = false;
    posar(atual);
    renderer.render(cena, camera);
  }
  medir();
  canvas.addEventListener('webglcontextrestored', () => { sujo = true; });
  requestAnimationFrame(laco);
}

addEventListener('scroll', atualizarDom, { passive: true });
addEventListener('resize', atualizarDom);
atualizarDom();
iniciar().catch((e) => { console.warn('3D indisponível, usando imagens', e); document.documentElement.classList.add('sem-3d'); atualizarDom(); });
