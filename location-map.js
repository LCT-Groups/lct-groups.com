// Orthographic projection of metre-based building outlines around the business address.
function mountLocationMap(model) {
  const panel = document.querySelector('.district-map');
  const canvas = panel.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const marker = panel.querySelector('.site-marker');
  const popup = panel.querySelector('#map3d-address');
  const toolbar = panel.querySelector('.map-toolbar');
  const compass = panel.querySelector('.map-compass i');
  const zoomIn = toolbar.querySelector('[data-map="in"]');
  const zoomOut = toolbar.querySelector('[data-map="out"]');
  const initial = { bearing: -.52, tilt: .83, zoom: 1 };
  const camera = { ...initial };
  const zoomMin = .68;
  const zoomMax = 2.8;
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  let redraw = 0;

  function surface(rings, roof) {
    const points = rings[0];
    let nx = 0, ny = 0, nz = 0, x = 0, y = 0, z = 0;
    for (let i = 0; i < points.length; i++) {
      const [a, b, c] = points[i];
      const [d, e, f] = points[(i + 1) % points.length];
      // The local south axis reverses the winding of the source CityGML.
      nx -= (b - e) * (c + f);
      ny -= (c - f) * (a + d);
      nz -= (a - d) * (b + e);
      x += a; y += b; z += c;
    }
    const length = Math.hypot(nx, ny, nz) || 1;
    return { rings, roof, nx: nx / length, ny: ny / length, nz: nz / length,
      x: x / points.length, y: y / points.length, z: z / points.length };
  }
  const buildings = model.buildings.map(b => {
    const footprint = b.ground.flatMap(rings => rings[0]);
    const east = footprint.reduce((sum, p) => sum + p[0], 0) / footprint.length;
    const south = footprint.reduce((sum, p) => sum + p[1], 0) / footprint.length;
    const faces = [...b.wall.map(r => surface(r, false)), ...b.roof.map(r => surface(r, true))];
    const height = Math.max(...b.roof.flat(2).map(p => p[2]));
    const tone = (Math.abs(Math.round(east + south)) % 15) - 7;
    return { ground: b.ground, faces, height, east, south, tone, site: b.site };
  });
  const site = buildings.find(b => b.site);

  function traceRings(rings, projectPoint) {
    ctx.beginPath();
    for (const ring of rings) {
      ring.forEach((p, index) => {
        const [x, y] = projectPoint(p);
        if (index) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      });
      ctx.closePath();
    }
  }

  // Openings are illustrative. Clip each row to its surveyed wall outline.
  function facade(face, project, windowColor) {
    const points = face.rings[0];
    const along = p => p[0] * face.ny - p[1] * face.nx;
    let left = points[0], right = left;
    for (const p of points) {
      if (along(p) < along(left)) left = p;
      if (along(p) > along(right)) right = p;
    }
    const span = along(right) - along(left);
    const bottom = Math.min(...points.map(p => p[2]));
    const top = Math.max(...points.map(p => p[2]));
    if (span < 4.2 || top - bottom < 4.3) return;
    const columns = Math.max(1, Math.floor(span / 3.4));
    const dx = (right[0] - left[0]) / columns, dy = (right[1] - left[1]) / columns;
    const half = Math.min(.25, .92 * columns / span);
    for (let z = bottom + 1.05; z + 1.35 < top; z += 3.1) {
      for (let col = .5; col < columns; col++) {
        const a = [left[0] + dx * (col - half), left[1] + dy * (col - half)];
        const b = [left[0] + dx * (col + half), left[1] + dy * (col + half)];
        path([project(a,z),project(b,z),project(b,z+1.4),project(a,z+1.4)],true);
        ctx.fillStyle = windowColor;
        ctx.fill();
        path([project(a,z),project(b,z)]);
        ctx.strokeStyle = '#e2e0d88c'; ctx.lineWidth = .65; ctx.stroke();
      }
    }
  }

  function path(points, close = false) {
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    if (close) ctx.closePath();
  }

  function mapAccent() {
    const root = document.documentElement;
    if (!root.hasAttribute('data-palette')) return null;
    const hex = getComputedStyle(root).getPropertyValue('--gold').trim();
    const channels = hex.slice(1).match(/../g).map(pair => parseInt(pair, 16));
    return factor => 'rgb(' + channels.map(value => Math.round(clamp(value * factor, 0, 255))).join(',') + ')';
  }

  function paint() {
    redraw = 0;
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const pixelsWide = Math.round(width * ratio), pixelsHigh = Math.round(height * ratio);
    if (canvas.width !== pixelsWide || canvas.height !== pixelsHigh) {
      canvas.width = pixelsWide;
      canvas.height = pixelsHigh;
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.fillStyle = '#191b1d';
    ctx.fillRect(0, 0, width, height);
    const accent = mapAccent();
    const roadEdge = accent ? accent(.38) : '#63573a';
    const roadSurface = accent ? accent(.21) : '#37332a';
    const siteWindows = accent ? accent(.32) : '#57472f';
    const scale = Math.max(width / 213, height / 174) * camera.zoom;
    const cos = Math.cos(camera.bearing), sin = Math.sin(camera.bearing);
    const incline = Math.cos(camera.tilt), lift = Math.sin(camera.tilt);
    const depth = (x, y) => x * sin + y * cos;
    function project([x, y, elevation = 0], z = elevation) {
      return [width * .5 + (x * cos - y * sin) * scale, height * .54 + (depth(x, y) * incline - z * lift) * scale];
    }

    // Base grid, street casings and carriageways share the same ground plane.
    ctx.strokeStyle = '#222527';
    ctx.lineWidth = .65;
    for (let d = -270; d <= 270; d += 20) {
      path([project([d, -270]), project([d, 270])]); ctx.stroke();
      path([project([-270, d]), project([270, d])]); ctx.stroke();
    }
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const roads = model.roads.map(road => ({ ...road, line: road.points.map(p => project(p)) }));
    for (const casing of [true, false]) {
      for (const road of roads) {
        const major = road.width >= 7;
        ctx.strokeStyle = casing ? (major ? roadEdge : '#434547') : (major ? roadSurface : '#2c2e30');
        ctx.lineWidth = Math.max(.65, road.width * scale * incline) + (casing ? 1.9 : 0);
        path(road.line); ctx.stroke();
      }
    }

    const visible = buildings.filter(b => {
      const [x, y] = project([b.east, b.south]);
      const margin = 65 * scale;
      return x > -margin && x < width + margin && y > -margin && y < height + margin;
    }).sort((a, b) => depth(a.east, a.south) - depth(b.east, b.south));
    for (const b of visible) {
      for (const rings of b.ground) {
        traceRings(rings, ([x,y]) => project([x + b.height * .44, y + b.height * .34]));
        ctx.fillStyle = '#05060980'; ctx.fill('evenodd');
      }
    }
    for (const b of visible) {
      const ordered = b.faces.filter(f => depth(f.nx, f.ny) * lift + f.nz * incline > .005)
        .sort((a, c) => (depth(a.x - c.x, a.y - c.y) * lift + (a.z - c.z) * incline));
      for (const face of ordered) {
        const light = clamp(.45 * -face.nx - .35 * face.ny + .7 * face.nz, -1, 1);
        const luminance = (face.roof ? 34 : 56) + light * 21 + b.tone * .4;
        traceRings(face.rings, p => project(p));
        ctx.fillStyle = b.site ? (accent ? accent((luminance + 6) / 65) : 'hsl(42 61% ' + (luminance + 7) + '%)') : 'hsl(' + (face.roof ? '218 5% ' : '35 5% ') + luminance + '%)';
        ctx.fill('evenodd');
        ctx.strokeStyle = face.roof ? '#bbb9ae87' : '#1a1b1b66';
        ctx.lineWidth = face.roof ? .7 : .45;
        ctx.stroke();
        if (!face.roof && scale > 1.05) {
          ctx.save(); ctx.clip('evenodd');
          facade(face, project, b.site ? siteWindows : '#3f454a');
          ctx.restore();
        }
      }
    }

    const [mx, my] = project([0, 0], site.height);
    marker.style.left = mx + 'px';
    marker.style.top = (my - 10) + 'px';
    compass.style.transform = 'rotate(' + Math.atan2(sin, cos * incline) + 'rad)';
    zoomIn.disabled = camera.zoom >= zoomMax;
    zoomOut.disabled = camera.zoom <= zoomMin;
  }

  function requestPaint() {
    if (!redraw) redraw = requestAnimationFrame(paint);
  }
  function changeZoom(next) {
    camera.zoom = clamp(next, zoomMin, zoomMax);
    requestPaint();
  }
  function control(action) {
    switch (action) {
      case 'left': camera.bearing -= Math.PI / 8; break;
      case 'right': camera.bearing += Math.PI / 8; break;
      case 'up': camera.tilt = clamp(camera.tilt + .12, .25, 1.18); break;
      case 'down': camera.tilt = clamp(camera.tilt - .12, .25, 1.18); break;
      case 'in': changeZoom(camera.zoom * 1.25); break;
      case 'out': changeZoom(camera.zoom / 1.25); break;
      case 'reset': Object.assign(camera, initial); break;
    }
    requestPaint();
  }
  toolbar.addEventListener('click', event => {
    const button = event.target.closest('button[data-map]');
    if (button) control(button.dataset.map);
  });
  canvas.addEventListener('keydown', event => {
    const action = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', '+': 'in', '=': 'in', '-': 'out', Home: 'reset' }[event.key];
    if (!action || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    control(action);
  });

  // One pointer orbits the address. Two pointers adjust distance to the model.
  const pointers = new Map();
  function distance() {
    const [a, b] = Array.from(pointers.values());
    return Math.hypot(a.x - b.x, a.y - b.y);
  }
  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0 || pointers.size >= 2) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', event => {
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const formerDistance = pointers.size === 2 ? distance() : 0;
    const here = { x: event.clientX, y: event.clientY };
    pointers.set(event.pointerId, here);
    if (pointers.size === 2) {
      if (formerDistance > 2) changeZoom(camera.zoom * distance() / formerDistance);
    } else {
      camera.bearing += (here.x - previous.x) * .008;
      camera.tilt = clamp(camera.tilt + (here.y - previous.y) * .006, .25, 1.18);
      requestPaint();
    }
  });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(event, e => pointers.delete(e.pointerId));
  }
  canvas.addEventListener('wheel', event => {
    if (document.activeElement !== canvas || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    changeZoom(camera.zoom * Math.exp(-clamp(event.deltaY, -150, 150) * .002));
  }, { passive: false });
  marker.addEventListener('click', () => {
    popup.hidden = !popup.hidden;
    marker.setAttribute('aria-expanded', String(!popup.hidden));
  });
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !popup.hidden) {
      popup.hidden = true;
      marker.setAttribute('aria-expanded', 'false');
      marker.focus();
    }
  });

  toolbar.hidden = false;
  marker.hidden = false;
  paint();
  if ('ResizeObserver' in window) new ResizeObserver(requestPaint).observe(canvas);
  new MutationObserver(requestPaint).observe(document.documentElement, { attributes: true, attributeFilter: ['data-palette', 'data-type'] });
  window.addEventListener('resize', requestPaint);
}
if (typeof traunsteinMap !== 'undefined') mountLocationMap(traunsteinMap);
