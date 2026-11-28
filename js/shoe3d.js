/**
 * HERO 3D SNEAKER SHOWCASE (Three.js)
 * Multi-View 6-Direction Photorealistic 3D Sneaker
 * Uses all 6 orthographic views (side-right, side-left, front, back, top, bottom)
 * projected onto a true sculpted 3D sneaker mesh with studio lighting,
 * continuous floating animation, 360° drag rotation, and aerodynamic breeze.
 */

window.HeroShoe3D = (function () {
  let container = null;
  let scene = null;
  let camera = null;
  let renderer = null;
  let shoeGroup = null;
  let shadowMesh = null;
  let animFrameId = null;

  // Interaction & animation state
  let isDragging = false;
  let prevPointer = { x: 0, y: 0 };
  let userRotY = 0;
  let userRotX = 0;
  let targetUserRotY = 0;
  let targetUserRotX = 0;
  let hoverTiltX = 0;
  let hoverTiltY = 0;
  let transitionScale = 1;
  let targetTransitionScale = 1;
  let transitionSpin = 0;
  let clock = null;

  // Breeze (shabada) effect state
  let prevFrameRotY = 0;
  let breezeIntensity = 0;
  let breezeDir = 1;
  let breezeRibbons = [];
  let breezeParticles = null;
  let particleData = [];

  function init(containerId) {
    container = document.getElementById(containerId);
    if (!container || typeof THREE === "undefined") return;

    clock = new THREE.Clock();
    scene = new THREE.Scene();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 380;
    camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 5.4);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    buildContactShadow();
    buildBreezeRibbons();
    buildBreezeParticles();
    loadMultiView3DSneaker();
    bindEvents();
    animate();
  }

  function loadMultiView3DSneaker() {
    const loader = new THREE.TextureLoader();
    const viewUrls = {
      sideRight: "assets/shoe-views/side-right.png",
      sideLeft: "assets/shoe-views/side-left.png",
      front: "assets/shoe-views/front.png",
      back: "assets/shoe-views/back.png",
      top: "assets/shoe-views/top.png",
      bottom: "assets/shoe-views/bottom.png"
    };

    const keys = Object.keys(viewUrls);
    const textures = {};
    let loaded = 0;
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    keys.forEach((key) => {
      loader.load(viewUrls[key], (tex) => {
        tex.encoding = THREE.sRGBEncoding;
        tex.anisotropy = maxAniso;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        textures[key] = tex;
        loaded++;
        if (loaded === keys.length) {
          build6ViewShoe(textures);
        }
      });
    });
  }

  function build6ViewShoe(tex) {
    if (shoeGroup) {
      scene.remove(shoeGroup);
    }

    const sideImg = tex.sideRight.image;
    const topImg = tex.top.image;
    const aspect = sideImg.width / sideImg.height;
    const W = 3.85;
    const H = W / aspect;
    const maxHalfZ = 0.62;

    const geo = createSculptedShoeGeometry(sideImg, topImg, W, H, maxHalfZ);

    const mat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: {
        uSideRight: { value: tex.sideRight },
        uSideLeft: { value: tex.sideLeft },
        uFront: { value: tex.front },
        uBack: { value: tex.back },
        uTop: { value: tex.top },
        uBottom: { value: tex.bottom },
        uBoundsMin: { value: new THREE.Vector3(-W / 2, -H / 2, -maxHalfZ) },
        uBoundsSize: { value: new THREE.Vector3(W, H, maxHalfZ * 2) }
      },
      vertexShader: `
        varying vec3 vLocalPos;
        varying vec3 vLocalNormal;
        varying vec3 vWorldNormal;
        varying vec3 vViewPos;

        void main() {
          vLocalPos = position;
          vLocalNormal = normalize(normal);
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D uSideRight;
        uniform sampler2D uSideLeft;
        uniform sampler2D uFront;
        uniform sampler2D uBack;
        uniform sampler2D uTop;
        uniform sampler2D uBottom;
        uniform vec3 uBoundsMin;
        uniform vec3 uBoundsSize;

        varying vec3 vLocalPos;
        varying vec3 vLocalNormal;
        varying vec3 vWorldNormal;
        varying vec3 vViewPos;

        vec4 sampleView(sampler2D map, vec2 uv) {
          vec2 c = clamp(uv, 0.002, 0.998);
          return texture2D(map, c);
        }

        void main() {
          vec3 p = (vLocalPos - uBoundsMin) / uBoundsSize;
          vec3 n = normalize(vLocalNormal);

          // 6-direction normal weights
          float wR = pow(max(0.0, n.z), 3.0);
          float wL = pow(max(0.0, -n.z), 3.0);
          float wF = pow(max(0.0, n.x), 3.0);
          float wBk = pow(max(0.0, -n.x), 3.0);
          float wT = pow(max(0.0, n.y), 3.0);
          float wBt = pow(max(0.0, -n.y), 3.0);

          vec4 cR = sampleView(uSideRight, vec2(p.x, p.y));
          vec4 cL = sampleView(uSideLeft,  vec2(1.0 - p.x, p.y));
          vec4 cF = sampleView(uFront,     vec2(1.0 - p.z, p.y));
          vec4 cBk = sampleView(uBack,     vec2(p.z, p.y));
          vec4 cT = sampleView(uTop,       vec2(p.x, 1.0 - p.z));
          vec4 cBt = sampleView(uBottom,   vec2(p.x, p.z));

          // Suppress transparent exterior pixels from each view
          wR  *= smoothstep(0.15, 0.55, cR.a);
          wL  *= smoothstep(0.15, 0.55, cL.a);
          wF  *= smoothstep(0.15, 0.55, cF.a);
          wBk *= smoothstep(0.15, 0.55, cBk.a);
          wT  *= smoothstep(0.15, 0.55, cT.a);
          wBt *= smoothstep(0.15, 0.55, cBt.a);

          float totalW = wR + wL + wF + wBk + wT + wBt;
          vec3 albedo = vec3(0.065, 0.065, 0.075);
          if (totalW > 0.001) {
            albedo = (
              cR.rgb * wR +
              cL.rgb * wL +
              cF.rgb * wF +
              cBk.rgb * wBk +
              cT.rgb * wT +
              cBt.rgb * wBt
            ) / totalW;
          }

          // Studio 3-point lighting in world/view space
          vec3 wn = normalize(vWorldNormal);
          vec3 keyDir = normalize(vec3(0.55, 0.85, 0.75));
          vec3 rimDir = normalize(vec3(-0.75, 0.45, -0.65));
          vec3 viewDir = normalize(vViewPos);

          float diffKey = max(0.0, dot(wn, keyDir));
          float diffRim = max(0.0, dot(wn, rimDir));
          vec3 halfVec = normalize(keyDir + viewDir);
          float spec = pow(max(0.0, dot(wn, halfVec)), 36.0) * 0.22;

          vec3 lighting = vec3(0.82) + vec3(0.28) * diffKey + vec3(0.14, 0.18, 0.25) * diffRim;
          vec3 finalColor = albedo * lighting + vec3(spec);

          gl_FragColor = vec4(finalColor, 1.0);
        }
      `
    });

    shoeGroup = new THREE.Group();
    const shoeMesh = new THREE.Mesh(geo, mat);
    shoeGroup.add(shoeMesh);
    shoeGroup.rotation.set(0.06, -0.18, 0.08);
    scene.add(shoeGroup);
  }

  function createSculptedShoeGeometry(sideImg, topImg, W, H, maxHalfZ) {
    const NX = 128;
    const NY = 64;
    const padCells = 3;

    // Sample side silhouette with transparent margin so +Z and -Z always seal at edges
    const sideCanvas = document.createElement("canvas");
    sideCanvas.width = NX;
    sideCanvas.height = NY;
    const sCtx = sideCanvas.getContext("2d");
    sCtx.clearRect(0, 0, NX, NY);
    sCtx.drawImage(sideImg, padCells, padCells, NX - padCells * 2, NY - padCells * 2);
    const sideData = sCtx.getImageData(0, 0, NX, NY).data;

    // Sample top silhouette for REAL asymmetric foot-last (zMin & zMax along X)
    const topCanvas = document.createElement("canvas");
    topCanvas.width = NX;
    topCanvas.height = NY;
    const tCtx = topCanvas.getContext("2d");
    tCtx.clearRect(0, 0, NX, NY);
    tCtx.drawImage(topImg, padCells, padCells, NX - padCells * 2, NY - padCells * 2);
    const topData = tCtx.getImageData(0, 0, NX, NY).data;

    const zCenterProfile = new Float32Array(NX);
    const zHalfProfile = new Float32Array(NX);
    for (let ix = 0; ix < NX; ix++) {
      let minY = NY, maxY = -1;
      for (let iy = 0; iy < NY; iy++) {
        if (topData[(iy * NX + ix) * 4 + 3] > 30) {
          if (iy < minY) minY = iy;
          if (iy > maxY) maxY = iy;
        }
      }
      if (maxY >= minY) {
        const yTopNorm = (minY - padCells) / (NY - padCells * 2); // 0..1
        const yBotNorm = (maxY - padCells) / (NY - padCells * 2); // 0..1
        const cNorm = (yTopNorm + yBotNorm) * 0.5 - 0.5;
        const halfNorm = Math.max(0.18, (yBotNorm - yTopNorm) * 0.5);
        zCenterProfile[ix] = cNorm * (maxHalfZ * 2.1);
        zHalfProfile[ix] = halfNorm * (maxHalfZ * 2.15);
      } else {
        zCenterProfile[ix] = 0;
        zHalfProfile[ix] = maxHalfZ * 0.45;
      }
    }

    const mask = new Uint8Array(NX * NY);
    for (let iy = 0; iy < NY; iy++) {
      for (let ix = 0; ix < NX; ix++) {
        if (ix <= 1 || ix >= NX - 2 || iy <= 1 || iy >= NY - 2) {
          mask[iy * NX + ix] = 0;
        } else {
          mask[iy * NX + ix] = sideData[(iy * NX + ix) * 4 + 3] > 20 ? 1 : 0;
        }
      }
    }

    // Distance transform for smooth rounded 3D edges
    const dist = new Float32Array(NX * NY);
    const INF = 1e6;
    for (let i = 0; i < NX * NY; i++) {
      dist[i] = mask[i] ? INF : 0;
    }
    for (let iy = 0; iy < NY; iy++) {
      for (let ix = 0; ix < NX; ix++) {
        const idx = iy * NX + ix;
        if (dist[idx] === 0) continue;
        if (ix > 0) dist[idx] = Math.min(dist[idx], dist[idx - 1] + 1);
        if (iy > 0) dist[idx] = Math.min(dist[idx], dist[(iy - 1) * NX + ix] + 1);
        if (ix > 0 && iy > 0) dist[idx] = Math.min(dist[idx], dist[(iy - 1) * NX + (ix - 1)] + 1.414);
        if (ix < NX - 1 && iy > 0) dist[idx] = Math.min(dist[idx], dist[(iy - 1) * NX + (ix + 1)] + 1.414);
      }
    }
    for (let iy = NY - 1; iy >= 0; iy--) {
      for (let ix = NX - 1; ix >= 0; ix--) {
        const idx = iy * NX + ix;
        if (dist[idx] === 0) continue;
        if (ix < NX - 1) dist[idx] = Math.min(dist[idx], dist[idx + 1] + 1);
        if (iy < NY - 1) dist[idx] = Math.min(dist[idx], dist[(iy + 1) * NX + ix] + 1);
        if (ix < NX - 1 && iy < NY - 1) dist[idx] = Math.min(dist[idx], dist[(iy + 1) * NX + (ix + 1)] + 1.414);
        if (ix > 0 && iy < NY - 1) dist[idx] = Math.min(dist[idx], dist[(iy + 1) * NX + (ix - 1)] + 1.414);
      }
    }

    const totalVerts = NX * NY;
    const zVals = new Float32Array(totalVerts);
    const yOffsets = new Float32Array(totalVerts);

    for (let iy = 0; iy < NY; iy++) {
      const v = 1 - iy / (NY - 1); // 0 = bottom sole, 1 = top tongue
      for (let ix = 0; ix < NX; ix++) {
        const u = ix / (NX - 1); // 0 = heel, 1 = toe
        const idx = iy * NX + ix;
        const d = dist[idx];
        if (d <= 0) {
          zVals[idx] = 0;
          continue;
        }

        // Sharp, planted sole bevel at bottom (v < 0.25) vs smooth rounded upper
        const bevelRadius = v < 0.26 ? 1.8 : 4.5;
        const edgeBevel = Math.sqrt(Math.min(1.0, d / bevelRadius));

        // Vertical anatomical cross-section:
        // - Sole (v < 0.26): full planted width
        // - Midfoot/Upper (0.26..0.65): smooth dome taper
        // - Tongue & Collar (v > 0.65): narrower throat
        let verticalProfile = 1.0;
        if (v >= 0.26) {
          const t = (v - 0.26) / 0.74;
          verticalProfile = 1.0 - 0.42 * Math.pow(t, 1.15);
        }

        // Subtle toebox sleekness so front doesn't look puffy
        const toeSleek = u > 0.72 ? 1.0 - 0.15 * ((u - 0.72) / 0.28) : 1.0;

        zVals[idx] = zHalfProfile[ix] * verticalProfile * toeSleek * edgeBevel;

        // Subtle 3D ankle collar depression around the opening (u ~ 0.14..0.40, v ~ 0.55..0.78)
        const dxCollar = (u - 0.26) / 0.14;
        const dyCollar = (v - 0.65) / 0.14;
        const collarR2 = dxCollar * dxCollar + dyCollar * dyCollar;
        if (collarR2 < 1.0) {
          yOffsets[idx] = -0.09 * (1.0 - collarR2);
        }
      }
    }

    const positions = [];
    const indices = [];

    for (let side = 0; side < 2; side++) {
      const zSign = side === 0 ? 1 : -1;
      for (let iy = 0; iy < NY; iy++) {
        const v = 1 - iy / (NY - 1);
        for (let ix = 0; ix < NX; ix++) {
          const u = ix / (NX - 1);
          const idx = iy * NX + ix;
          const x = (u - 0.5) * W;
          const y = (v - 0.5) * H + yOffsets[idx];
          // Shift by asymmetric foot-last centerline (tapers to 0 at boundary so sides seal cleanly)
          const seamFade = mask[idx] ? Math.min(1.0, dist[idx] / 2.0) : 0.0;
          const z = zCenterProfile[ix] * seamFade + zVals[idx] * zSign;
          positions.push(x, y, z);
        }
      }
    }

    const backOffset = totalVerts;
    for (let iy = 0; iy < NY - 1; iy++) {
      for (let ix = 0; ix < NX - 1; ix++) {
        const a = iy * NX + ix;
        const b = iy * NX + (ix + 1);
        const c = (iy + 1) * NX + ix;
        const d = (iy + 1) * NX + (ix + 1);

        if (mask[a] || mask[b] || mask[c] || mask[d]) {
          indices.push(a, c, b);
          indices.push(b, c, d);

          const ba = backOffset + a;
          const bb = backOffset + b;
          const bc = backOffset + c;
          const bd = backOffset + d;
          indices.push(ba, bb, bc);
          indices.push(bb, bd, bc);
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  function buildContactShadow() {
    if (shadowMesh) scene.remove(shadowMesh);

    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
    grad.addColorStop(0, "rgba(0, 0, 0, 0.72)");
    grad.addColorStop(0.5, "rgba(0, 0, 0, 0.30)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    const tex = new THREE.CanvasTexture(canvas);
    const geo = new THREE.PlaneGeometry(4.2, 1.8);
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false
    });
    shadowMesh = new THREE.Mesh(geo, mat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, -1.18, 0);
    scene.add(shadowMesh);
  }

  function buildBreezeRibbons() {
    breezeRibbons = [];
    const ribbonCount = 12;

    for (let i = 0; i < ribbonCount; i++) {
      const radius = 1.35 + (i % 4) * 0.24;
      const yPos = -0.65 + (i / (ribbonCount - 1)) * 1.45;
      const arcSpan = 0.55 + (i % 3) * 0.28;
      const segments = 24;
      const points = [];

      for (let s = 0; s <= segments; s++) {
        const theta = (s / segments) * arcSpan;
        const rWave = radius + Math.sin((s / segments) * Math.PI) * 0.1;
        points.push(new THREE.Vector3(Math.cos(theta) * rWave, 0, Math.sin(theta) * rWave));
      }

      const geo = new THREE.BufferGeometry().setFromPoints(points);
      const isCoolTint = i % 2 === 0;
      const mat = new THREE.LineBasicMaterial({
        color: isCoolTint ? 0xe2e8f0 : 0xb8d4ff,
        transparent: true,
        opacity: 0,
        depthWrite: false
      });

      const line = new THREE.Line(geo, mat);
      line.position.y = yPos;
      line.rotation.y = (i / ribbonCount) * Math.PI * 2;
      line.rotation.z = ((i % 3) - 1) * 0.08;
      scene.add(line);

      breezeRibbons.push({
        mesh: line,
        mat,
        baseY: yPos,
        speed: 2.8 + (i % 4) * 0.9,
        maxOpacity: 0.22 + (i % 3) * 0.14,
        phase: i * 0.7
      });
    }
  }

  function buildBreezeParticles() {
    const count = 65;
    const positions = new Float32Array(count * 3);
    particleData = [];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.25 + Math.random() * 1.1;
      const y = -0.85 + Math.random() * 1.7;

      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(angle) * radius;

      particleData.push({
        angle,
        baseRadius: radius,
        radius,
        baseY: y,
        speed: 1.5 + Math.random() * 2.4,
        driftPhase: Math.random() * Math.PI * 2
      });
    }

    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.45, "rgba(210, 228, 255, 0.55)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);

    const tex = new THREE.CanvasTexture(canvas);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.09,
      map: tex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    breezeParticles = new THREE.Points(geo, mat);
    scene.add(breezeParticles);
  }

  function updateBreeze(t) {
    const deltaRot = (userRotY - prevFrameRotY) + transitionSpin * 0.08;
    prevFrameRotY = userRotY;

    if (Math.abs(deltaRot) > 0.001) {
      breezeDir = deltaRot >= 0 ? 1 : -1;
    }

    const targetBreeze = Math.min(1.0, Math.abs(deltaRot) * 22);
    const smoothing = targetBreeze > breezeIntensity ? 0.22 : 0.055;
    breezeIntensity += (targetBreeze - breezeIntensity) * smoothing;

    for (let i = 0; i < breezeRibbons.length; i++) {
      const r = breezeRibbons[i];
      r.mesh.rotation.y += breezeDir * (0.012 + breezeIntensity * 0.095) * (r.speed / 3.5);
      r.mesh.position.y = r.baseY + Math.sin(t * 3.2 + r.phase) * (0.03 + breezeIntensity * 0.06);
      const scaleXZ = 1 + breezeIntensity * 0.18;
      r.mesh.scale.set(scaleXZ, 1, scaleXZ);
      r.mat.opacity = breezeIntensity * r.maxOpacity;
    }

    if (breezeParticles) {
      const posAttr = breezeParticles.geometry.attributes.position;
      const arr = posAttr.array;

      for (let i = 0; i < particleData.length; i++) {
        const p = particleData[i];
        p.angle += breezeDir * (0.006 + breezeIntensity * 0.065) * p.speed;
        const targetR = p.baseRadius + breezeIntensity * (0.35 + Math.sin(t * 4 + p.driftPhase) * 0.15);
        p.radius += (targetR - p.radius) * 0.1;

        arr[i * 3] = Math.cos(p.angle) * p.radius;
        arr[i * 3 + 1] = p.baseY + Math.sin(t * 2.5 + p.driftPhase) * (0.05 + breezeIntensity * 0.12);
        arr[i * 3 + 2] = Math.sin(p.angle) * p.radius;
      }

      posAttr.needsUpdate = true;
      breezeParticles.material.opacity = breezeIntensity * 0.72;
    }
  }

  function setDrop() {
    targetTransitionScale = 0.85;
    transitionSpin = Math.PI * 0.55;
    setTimeout(() => {
      targetTransitionScale = 1.0;
    }, 180);
  }

  function bindEvents() {
    const dom = renderer.domElement;

    dom.addEventListener("pointerdown", (e) => {
      isDragging = true;
      prevPointer = { x: e.clientX, y: e.clientY };
      dom.setPointerCapture(e.pointerId);
      container.classList.add("is-dragging");
    });

    dom.addEventListener("pointermove", (e) => {
      const rect = dom.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      if (isDragging) {
        const dx = e.clientX - prevPointer.x;
        const dy = e.clientY - prevPointer.y;
        targetUserRotY += dx * 0.012;
        targetUserRotX = Math.max(-0.6, Math.min(0.6, targetUserRotX + dy * 0.008));
        prevPointer = { x: e.clientX, y: e.clientY };
      } else {
        hoverTiltY = nx * 0.22;
        hoverTiltX = ny * 0.1;
      }
    });

    const endDrag = () => {
      isDragging = false;
      container.classList.remove("is-dragging");
    };

    dom.addEventListener("pointerup", endDrag);
    dom.addEventListener("pointercancel", endDrag);
    dom.addEventListener("pointerleave", () => {
      if (!isDragging) {
        hoverTiltX = 0;
        hoverTiltY = 0;
      }
    });

    window.addEventListener("resize", handleResize);
  }

  function handleResize() {
    if (!container || !renderer || !camera) return;
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 380;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }

  function animate() {
    animFrameId = requestAnimationFrame(animate);
    if (!renderer || !scene || !camera) return;

    if (shoeGroup) {
      const t = clock.getElapsedTime();

      if (!isDragging) {
        targetUserRotY *= 0.975;
        targetUserRotX *= 0.975;
      }

      userRotY += (targetUserRotY - userRotY) * 0.1;
      userRotX += (targetUserRotX - userRotX) * 0.1;
      transitionScale += (targetTransitionScale - transitionScale) * 0.14;
      transitionSpin *= 0.88;

      updateBreeze(t);

      const floatY = Math.sin(t * 1.8) * 0.11;
      const swayY = Math.sin(t * 0.9) * 0.26;
      const swayZ = Math.cos(t * 1.35) * 0.045;
      const swayX = Math.sin(t * 1.15) * 0.045;

      shoeGroup.position.y = floatY;
      shoeGroup.rotation.y = -0.15 + swayY + userRotY + hoverTiltY + transitionSpin;
      shoeGroup.rotation.x = 0.05 + swayX + userRotX + hoverTiltX;
      shoeGroup.rotation.z = 0.06 + swayZ;

      const baseScale = window.innerWidth < 768 ? 0.92 : 1.05;
      shoeGroup.scale.setScalar(baseScale * transitionScale);

      if (shadowMesh) {
        const shadowScale = 1 - floatY * 0.45;
        shadowMesh.scale.set(shadowScale, shadowScale, 1);
        shadowMesh.material.opacity = 0.85 - floatY * 1.2;
      }
    }

    renderer.render(scene, camera);
  }

  return {
    init,
    setDrop
  };
})();
