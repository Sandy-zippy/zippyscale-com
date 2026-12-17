// ZippyScale effects: real HTML drawn into canvas (HTML-in-Canvas, Chrome 157+ and the Claude desktop app).
// Any element with data-fx="glass|jelly|silk|shatter|cube|city|droste" is moved into a <canvas content=drawable>
// and redrawn through WebGL (or 2D for droste). Browsers without the API, and anyone with reduced motion,
// keep the plain page: nothing here runs.
(function () {
  'use strict';
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CP = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  var OK = !RM && CP && 'drawElementImage' in CP && 'requestPaint' in HTMLCanvasElement.prototype &&
    window.WebGL2RenderingContext && 'texElementSubImage2D' in WebGL2RenderingContext.prototype;
  if (!OK) return;
  document.documentElement.classList.add('fx-on');

  var MODES = { silk: 1, jelly: 2, shatter: 3, cube: 4, glass: 5, city: 6 };
  var PAD = { silk: 70, jelly: 60, shatter: 90, cube: 60, glass: 10, city: 140, droste: 0 };
  var GRID = 48;

  // ---- shared input: scroll velocity and pointer
  var lastY = scrollY, vel = 0, px = -1e4, py = -1e4, ptrMoved = 0;
  addEventListener('scroll', function () { vel += (scrollY - lastY); lastY = scrollY; }, { passive: true });
  addEventListener('pointermove', function (e) { px = e.clientX; py = e.clientY; ptrMoved = 1; }, { passive: true });

  var VS = '#version 300 es\nprecision highp float;\nprecision highp int;\n' +
    'in vec2 aPos; in vec3 aTri;\n' +
    'uniform vec2 uCanvas; uniform vec4 uRect; uniform int uMode; uniform float uT, uAmp, uProg, uAngle, uFace; uniform vec2 uPtr;\n' +
    'out vec2 vUv; out float vShade; out float vA;\n' +
    'mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}\n' +
    'void main(){\n' +
    ' vec2 uv=aPos; vec2 p=uRect.xy+uv*uRect.zw; float shade=0.; float a=1.;\n' +
    ' if(uMode==1){ float w=sin(uv.x*5.5+uT*1.7+uv.y*2.)*cos(uv.y*3.2-uT*1.2);\n' +
    '   p.y+=w*uAmp; p.x+=cos(uv.y*4.+uT)*uAmp*.25; shade=cos(uv.x*5.5+uT*1.7+uv.y*2.)*uAmp/90.; }\n' +
    ' else if(uMode==2){ vec2 c=uRect.xy+uRect.zw*.5; vec2 d=p-uPtr; float r=max(uRect.z,uRect.w)*.45;\n' +
    '   float f=exp(-dot(d,d)/(r*r)); float b=sin(uv.x*3.1416)*sin(uv.y*3.1416);\n' +
    '   p+= (p-c)*uAmp*.012*b + vec2(sin(uv.y*7.+uT*9.),cos(uv.x*6.+uT*11.))*uAmp*(.35+f);\n' +
    '   shade=uAmp*.01*b*sin(uT*9.); }\n' +
    ' else if(uMode==3){ vec2 c=uRect.xy+aTri.xy*uRect.zw; float r=aTri.z; float u=uProg;\n' +
    '   p=c+rot((r-.5)*7.*u)*(p-c); p+=vec2(cos(r*40.)*(.6+r),sin(r*23.)*.8-.4)*u*u*uRect.w*1.1;\n' +
    '   a=1.-smoothstep(.55,1.,u); shade=(r-.5)*u*.6; }\n' +
    ' else if(uMode==4){ vec2 c=uRect.xy+uRect.zw*.5; float D=uRect.z*.5; vec3 q;\n' +
    '   if(uFace<.5) q=vec3(p.x-c.x,p.y-c.y,-D); else q=vec3(D,p.y-c.y,(uv.x-.5)*uRect.z);\n' +
    '   float ca=cos(uAngle), sa=sin(uAngle); q=vec3(q.x*ca+q.z*sa,q.y,-q.x*sa+q.z*ca);\n' +
    '   float F=uRect.z*2.6; float s=F/(F+q.z+D); p=c+q.xy*s; shade=uFace<.5?-abs(sa)*.25:-(1.-abs(sa))*.55-.1; }\n' +
    ' else if(uMode==6){ float r=aTri.z; float u=uProg; float h=(.25+r*.75)*uRect.w*.9*u;\n' +
    '   p.y+=h*(.4+uv.y*.6); shade=(r-.5)*u*.5-u*.1; a=1.-u*.25; }\n' +
    ' vUv=uv; vShade=shade; vA=a;\n' +
    ' gl_Position=vec4(p.x/uCanvas.x*2.-1.,1.-p.y/uCanvas.y*2.,0.,1.);\n' +
    '}';
  var FS = '#version 300 es\nprecision highp float;\nprecision highp int;\n' +
    'in vec2 vUv; in float vShade; in float vA; uniform sampler2D uTex; uniform int uMode; uniform vec2 uPtrUv; uniform float uR, uAsp, uT;\n' +
    'out vec4 o;\n' +
    'vec4 tx(vec2 uv){return texture(uTex,vec2(uv.x,1.-uv.y));}\n' +
    'void main(){ vec2 uv=vUv; vec4 c;\n' +
    ' if(uMode==5){ vec2 d=(uv-uPtrUv)*vec2(uAsp,1.); float r=length(d)/uR;\n' +
    '   if(r<1.){ float k=sqrt(1.-r*r); vec2 off=-(d/vec2(uAsp,1.))*(1.-k)*.9 - (uv-uPtrUv)*.22;\n' +
    '     vec4 cr=tx(uv+off*1.12), cg=tx(uv+off), cb=tx(uv+off*.88); c=vec4(cr.r,cg.g,cb.b,max(max(cr.a,cg.a),cb.a));\n' +
    '     float rim=smoothstep(.86,.98,r)*(1.-smoothstep(.98,1.,r)); float spec=smoothstep(.5,.0,length(d/uR-vec2(-.35,-.45)));\n' +
    '     vec3 glass=vec3(.941,.933,.914); c.rgb=c.rgb+glass*(1.-c.a)*.22; c.a=max(c.a,.22);\n' +
    '     c=mix(c,vec4(glass,1.),rim*.9+spec*.35); }\n' +
    '   else c=tx(uv); }\n' +
    ' else c=tx(uv);\n' +
    ' c.rgb*=1.+vShade; c*=vA; o=c; }';

  function compile(gl) {
    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }
    var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return p;
  }

  // Non-indexed triangles over a grid. aTri = triangle centroid uv + a random per triangle (per column for city).
  function mesh(mode) {
    var n = mode === 'shatter' ? 14 : GRID, cols = mode === 'city' ? 22 : n, rows = mode === 'city' ? 8 : n;
    var pos = [], tri = [], colR = [];
    for (var i = 0; i < cols; i++) colR.push(Math.random());
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
      var x0 = x / cols, x1 = (x + 1) / cols, y0 = y / rows, y1 = (y + 1) / rows;
      var j = mode === 'shatter' ? (Math.random() - .5) * .6 / n : 0;
      var A = [x0, y0], B = [x1 + j, y0], C = [x0 - j, y1], D = [x1, y1];
      [[A, B, C], [B, D, C]].forEach(function (t) {
        var cx = (t[0][0] + t[1][0] + t[2][0]) / 3, cy = (t[0][1] + t[1][1] + t[2][1]) / 3, r = mode === 'city' ? colR[x] : Math.random();
        t.forEach(function (v) { pos.push(v[0], v[1]); tri.push(cx, cy, r); });
      });
    }
    return { pos: new Float32Array(pos), tri: new Float32Array(tri), count: pos.length / 2 };
  }

  var items = []; if (window.FX_DEBUG) window.__fx = items;

  function wrap(el, mode) {
    var pad = PAD[mode];
    el.querySelectorAll('img[loading]').forEach(function (i) { i.loading = 'eager'; });
    var cv = document.createElement('canvas');
    cv.setAttribute('content', 'drawable'); cv.setAttribute('layoutsubtree', '');
    cv.className = 'fx-canvas'; cv.dataset.mode = mode;
    cv.style.cssText = 'display:block;width:100%;pointer-events:none;margin:' + (-pad) + 'px 0;position:relative;z-index:1';
    var cs = getComputedStyle(el);
    el.parentNode.insertBefore(cv, el); cv.appendChild(el);
    el.setAttribute('drawable', '');
    el.style.marginTop = el.style.marginBottom = pad + 'px'; el.style.width = '100%';
    if (cs.display === 'inline' || cs.display === 'inline-block' || cs.display === 'inline-flex') el.style.display = cs.display === 'inline-flex' ? 'flex' : 'block';
    var it = { el: el, cv: cv, mode: mode, pad: pad, vis: false, ready: false, amp: 0, ampV: 0, prog: mode === 'shatter' || mode === 'city' ? 1 : 0, gx: .5, gy: .5, lx: -1, ly: -1 };
    var size = function () {
      var h = el.offsetHeight + pad * 2, w = cv.clientWidth, dpr = Math.min(devicePixelRatio || 1, 2);
      cv.style.height = h + 'px'; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); it.w = w; it.h = h; it.dpr = dpr;
      it.dirty = true; if (it.ready) cv.requestPaint();
    };
    it.ro = new ResizeObserver(size); it.ro.observe(el); it.ro.observe(cv); size();
    new IntersectionObserver(function (es) { it.vis = es[0].isIntersecting; if (it.vis) cv.requestPaint(); }, { rootMargin: '200px' }).observe(cv);
    if (mode === 'droste') setup2d(it); else setupGl(it);
    items.push(it);
  }

  function setupGl(it) {
    var gl = it.cv.getContext('webgl2', { premultipliedAlpha: true, alpha: true, antialias: true });
    if (!gl) throw new Error('no webgl2');
    var prog = compile(gl), m = mesh(it.mode);
    var vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    function attr(name, data, size) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); var l = gl.getAttribLocation(prog, name); if (l < 0) return; gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); }
    attr('aPos', m.pos, 2); attr('aTri', m.tri, 3);
    var tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    var U = {}; ['uCanvas', 'uRect', 'uMode', 'uT', 'uAmp', 'uProg', 'uAngle', 'uFace', 'uPtr', 'uTex', 'uPtrUv', 'uR', 'uAsp'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
    it.gl = { gl: gl, prog: prog, vao: vao, tex: tex, U: U, count: m.count };
    it.cv.onpaint = function () {
      try {
        var s = it.cv.getElementImageDefaultSize ? it.cv.getElementImageDefaultSize(it.el) : { width: it.el.offsetWidth * it.dpr, height: it.el.offsetHeight * it.dpr };
        gl.bindTexture(gl.TEXTURE_2D, tex);
        var tw = Math.ceil(s.width), th = Math.ceil(s.height);
        if (tw !== it.tw || th !== it.th) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, tw, th, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); it.tw = tw; it.th = th; }
        gl.texElementSubImage2D(gl.TEXTURE_2D, 0, 0, 0, it.el);
        var ge = gl.getError(); if (ge && window.FX_DEBUG) console.error('fx gl', it.mode, ge, tw, th);
        it.ready = true; draw(it, performance.now() / 1000);
      } catch (e) { if (window.FX_DEBUG) console.error("fx paint", it.mode, e && e.message); }
    };
  }

  function setup2d(it) {
    var ctx = it.cv.getContext('2d'); it.ctx = ctx;
    it.cv.onpaint = function () { it.ready = true; drawDroste(it, performance.now() / 1000); };
  }

  // Droste: the element drawn inside its own screen area, zooming in forever.
  function drawDroste(it, t) {
    var ctx = it.ctx, el = it.el, W = el.offsetWidth, H = el.offsetHeight;
    var r = (el.dataset.drosteRect || '0.06,0.12,0.88,0.84').split(',').map(Number);
    var rx = r[0] * W, ry = r[1] * H, k = r[2];
    var fx = rx / (1 - k), fy = ry / (1 - k);
    var ph = ((it.ph || 0) % 1 + 1) % 1, S = Math.pow(1 / k, ph);
    ctx.reset(); ctx.scale(it.dpr, it.dpr);
    ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, W, H, 14); ctx.clip();
    ctx.translate(fx, fy); ctx.scale(S, S); ctx.translate(-fx, -fy);
    for (var i = 0; i < 7; i++) {
      try { ctx.drawElementImage(el, 0, 0, W, H); } catch (e) { break; }
      ctx.translate(rx, ry); ctx.scale(k, k);
    }
    ctx.restore();
  }

  function draw(it, t) {
    var g = it.gl; if (!g || !it.ready) return;
    var gl = g.gl, U = g.U, w = it.w, h = it.h;
    gl.viewport(0, 0, it.cv.width, it.cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(g.prog); gl.bindVertexArray(g.vao); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, g.tex);
    var ew = it.el.offsetWidth, eh = it.el.offsetHeight;
    gl.uniform2f(U.uCanvas, w, h); gl.uniform4f(U.uRect, it.el.offsetLeft, it.pad, ew, eh); gl.uniform1i(U.uMode, MODES[it.mode]);
    gl.uniform1f(U.uT, t); gl.uniform1f(U.uAmp, it.amp); gl.uniform1f(U.uProg, it.prog); gl.uniform1i(U.uTex, 0);
    gl.uniform2f(U.uPtr, it.lx, it.ly);
    gl.uniform2f(U.uPtrUv, it.gx, it.gy); gl.uniform1f(U.uR, Math.max(1e-4, Math.min(.36, 115 / Math.max(eh, 1)) * (it.mode === 'glass' ? (it.lens || 0) : 1))); gl.uniform1f(U.uAsp, ew / Math.max(eh, 1));
    if (it.mode === 'cube') {
      gl.uniform1f(U.uAngle, it.angle || 0);
      var sideFirst = (it.angle || 0) > 0;
      [sideFirst ? 0 : 1, sideFirst ? 1 : 0].forEach(function (f) { gl.uniform1f(U.uFace, f); gl.drawArrays(gl.TRIANGLES, 0, g.count); });
    } else { gl.uniform1f(U.uFace, 0); gl.uniform1f(U.uAngle, 0); gl.drawArrays(gl.TRIANGLES, 0, g.count); }
    if (it.cv.updateElementGeometry) { try { it.cv.updateElementGeometry(it.el, { canvasTransform: new DOMMatrix().translate(it.el.offsetLeft, it.pad) }); } catch (e) {} }
  }

  var vh = innerHeight; addEventListener('resize', function () { vh = innerHeight; });
  var last = performance.now();
  function frame(now) {
    var t = now / 1000, dt = Math.min(.05, (now - last) / 1000); last = now;
    var v = vel; vel = 0;
    for (var i = 0; i < items.length; i++) {
      var it = items[i]; if (!it.vis || !it.ready) continue;
      var R = it.cv.getBoundingClientRect(), elTop = R.top + it.pad, elH = R.height - it.pad * 2;
      var inside = px > R.left && px < R.right && py > elTop && py < elTop + elH;
      if (it.mode === 'droste') { if (v) { it.ph = (it.ph || 0) + v * .0012; drawDroste(it, t); } continue; }
      if (it.mode === 'silk') { var target = Math.min(Math.abs(v) * .6, 22); it.amp += (target - it.amp) * Math.min(1, dt * (target > it.amp ? 4 : 2.5)); if (it.amp < .05) it.amp = 0; }
      if (it.mode === 'jelly') {
        var kick = Math.min(Math.abs(v) * .25, 6) + (inside && ptrMoved ? 1.4 : 0);
        it.ampV += (-it.amp * 60 - it.ampV * 5) * dt + kick; it.amp += it.ampV * dt; it.amp = Math.max(-18, Math.min(18, it.amp));
      }
      if (it.mode === 'shatter' || it.mode === 'city') {
        var u = Math.max(0, Math.min(1, (elTop - vh * .45) / (vh * .5)));
        it.prog += (u - it.prog) * Math.min(1, dt * 6);
      }
      if (it.mode === 'cube') {
        var c = (elTop + elH / 2 - vh / 2) / (vh * .8); c = Math.max(-1, Math.min(1, c));
        var ta = c * .62 + (inside ? (px - (R.left + R.width / 2)) / R.width * .5 : 0);
        it.angle = (it.angle || 0) + (ta - (it.angle || 0)) * Math.min(1, dt * 5);
      }
      if (it.mode === 'glass') {
        var tx, ty;
        if (inside) { tx = (px - R.left) / R.width; ty = (py - elTop) / elH; }
        else { tx = it.gx; ty = it.gy; }
        it.lens = (it.lens || 0) + ((inside ? 1 : 0) - (it.lens || 0)) * Math.min(1, dt * 6);
        it.gx += (tx - it.gx) * Math.min(1, dt * 7); it.gy += (ty - it.gy) * Math.min(1, dt * 7);
      }
      it.lx = px - R.left; it.ly = py - R.top;
      draw(it, t);
    }
    ptrMoved = 0;
    requestAnimationFrame(frame);
  }

  function boot() {
    document.querySelectorAll('[data-fx]').forEach(function (el) {
      var m = el.dataset.fx;
      if (m === 'jelly-nums') m = 'jelly';
      if (PAD[m] === undefined) return;
      try { wrap(el, m); } catch (e) {
        if (window.FX_DEBUG) console.error("fx wrap", m, e && e.message);
        var cv = el.parentNode; // put the plain element back where it was
        if (cv && cv.classList && cv.classList.contains('fx-canvas')) { cv.parentNode.insertBefore(el, cv); cv.remove(); el.removeAttribute('drawable'); el.style.marginTop = el.style.marginBottom = ''; el.style.width = ''; }
      }
    });
    requestAnimationFrame(frame);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
