/** WebGL uses the same strip coordinates as the DOM controller. */
export function initBusinessCarouselGL(root: HTMLElement, images: HTMLImageElement[]): {
  draw: (width: number, height: number, tileWidth: number, tileHeight: number, step: number, position: number) => void;
  destroy: (final?: boolean) => void;
} | null {
  const canvas = root.querySelector<HTMLCanvasElement>('[data-home-bc-gl]');
  if (!canvas || !images.length) return null;
  let gl: WebGLRenderingContext | null;
  try { gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true }); } catch { return null; }
  if (!gl) return null;
  const ctx = gl;
  let program: WebGLProgram | null = null;
  let buffer: WebGLBuffer | null = null;
  const textures: WebGLTexture[] = [];
  let destroyed = false, ready = false;
  const controller = new AbortController();
  const queued = new Set<number>();
  const uploadedSources = new Array<string>(images.length);
  const queue: number[] = [];
  const pendingLoads = new Set<number>();
  let uploadFrame = 0, redrawFrame = 0, uploading = false;
  let lastDraw: (() => void) | null = null;
  const destroy = (final = true) => {
    if (destroyed) {
      if (final) { ctx.getExtension('WEBGL_lose_context')?.loseContext(); canvas.width = canvas.height = 0; }
      return;
    }
    destroyed = true;
    controller.abort();
    if (uploadFrame) cancelAnimationFrame(uploadFrame);
    if (redrawFrame) cancelAnimationFrame(redrawFrame);
    canvas.removeEventListener('webglcontextlost', lost);
    textures.forEach(texture => ctx.deleteTexture(texture));
    if (buffer) ctx.deleteBuffer(buffer);
    if (program) ctx.deleteProgram(program);
    if (final) { ctx.getExtension('WEBGL_lose_context')?.loseContext(); canvas.width = canvas.height = 0; }
  };
  const fail = () => { if (!destroyed) { destroy(false); root.dispatchEvent(new Event('tira-gl-error')); } };
  const lost = (event: Event) => { event.preventDefault(); fail(); };
  const compile = (type: number, source: string) => {
    const shader = ctx.createShader(type);
    if (!shader) throw new Error('shader');
    ctx.shaderSource(shader, source); ctx.compileShader(shader);
    if (!ctx.getShaderParameter(shader, ctx.COMPILE_STATUS)) { ctx.deleteShader(shader); throw new Error('shader'); }
    return shader;
  };
  try {
    const vertex = compile(ctx.VERTEX_SHADER, `
      attribute vec2 aPos;
      uniform vec2 uCanvas, uTile;
      uniform float uStart, uOffset, uCenterY;
      varying vec2 vUv;
      varying float vCurva;
      void main() {
        float x = uStart + aPos.x * uTile.x - uOffset;
        float u = clamp((x - uCanvas.x * 0.5) / (uCanvas.x * 0.5), -1.0, 1.0);
        float curva = pow(abs(u), 3.0);
        float y = uCenterY + (aPos.y - 0.5) * uTile.y * (1.0 + 0.9 * curva) + 0.025 * uTile.y * u * u;
        gl_Position = vec4(x / uCanvas.x * 2.0 - 1.0, 1.0 - y / uCanvas.y * 2.0, 0.0, 1.0);
        vUv = aPos; vCurva = curva;
      }
    `);
    let fragment: WebGLShader;
    try { fragment = compile(ctx.FRAGMENT_SHADER, `
      #ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
      #else
      precision mediump float;
      #endif
      uniform sampler2D uTexture;
      uniform vec2 uTile, uCrop;
      varying vec2 vUv;
      varying float vCurva;
      void main() {
        vec2 uv = (vUv - 0.5) * uCrop + 0.5;
        vec2 radio = 5.0 * vCurva / uTile * uCrop;
        vec4 color = texture2D(uTexture, uv) * 0.2;
        color += texture2D(uTexture, uv + vec2(radio.x, 0.0)) * 0.2;
        color += texture2D(uTexture, uv - vec2(radio.x, 0.0)) * 0.2;
        color += texture2D(uTexture, uv + vec2(0.0, radio.y)) * 0.2;
        color += texture2D(uTexture, uv - vec2(0.0, radio.y)) * 0.2;
        float shade = 0.7 * smoothstep(0.55, 1.0, vUv.y);
        color.rgb *= 1.0 - shade;
        gl_FragColor = color * (1.0 - 0.85 * vCurva);
      }
    `); } catch (error) { ctx.deleteShader(vertex); throw error; }
    program = ctx.createProgram();
    if (!program) { ctx.deleteShader(vertex); ctx.deleteShader(fragment); throw new Error('program'); }
    ctx.attachShader(program, vertex); ctx.attachShader(program, fragment); ctx.linkProgram(program);
    ctx.deleteShader(vertex); ctx.deleteShader(fragment);
    if (!ctx.getProgramParameter(program, ctx.LINK_STATUS)) throw new Error('link');
    ctx.useProgram(program);
    const vertices: number[] = [];
    for (let y = 0; y < 8; y++) for (let x = 0; x < 48; x++) {
      const x0 = x / 48, x1 = (x + 1) / 48, y0 = y / 8, y1 = (y + 1) / 8;
      vertices.push(x0, y0, x1, y0, x0, y1, x0, y1, x1, y0, x1, y1);
    }
    buffer = ctx.createBuffer(); if (!buffer) throw new Error('buffer');
    ctx.bindBuffer(ctx.ARRAY_BUFFER, buffer); ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array(vertices), ctx.STATIC_DRAW);
    const a = ctx.getAttribLocation(program, 'aPos'); ctx.enableVertexAttribArray(a); ctx.vertexAttribPointer(a, 2, ctx.FLOAT, false, 0, 0);
    const u = (name: string) => ctx.getUniformLocation(program!, name);
    const uniforms = { canvas: u('uCanvas'), tile: u('uTile'), start: u('uStart'), offset: u('uOffset'), center: u('uCenterY'), crop: u('uCrop'), texture: u('uTexture') };
    ctx.uniform1i(uniforms.texture, 0); ctx.enable(ctx.BLEND); ctx.blendFunc(ctx.ONE, ctx.ONE_MINUS_SRC_ALPHA);
    ctx.pixelStorei(ctx.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
    canvas.addEventListener('webglcontextlost', lost);
    const draw = (width: number, height: number, tileWidth: number, tileHeight: number, step: number, position: number) => {
      lastDraw = () => draw(width, height, tileWidth, tileHeight, step, position);
      if (!ready || destroyed || width <= 0 || height <= 0 || step <= 0) return;
      try {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.round(width * dpr), h = Math.round(height * dpr);
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        ctx.viewport(0, 0, w, h); ctx.clearColor(0, 0, 0, 0); ctx.clear(ctx.COLOR_BUFFER_BIT);
        ctx.uniform2f(uniforms.canvas, width, height); ctx.uniform2f(uniforms.tile, tileWidth, tileHeight);
        ctx.uniform1f(uniforms.center, tileHeight * 1.1); ctx.uniform1f(uniforms.offset, position);
        for (let i = Math.floor(position / step); i <= Math.ceil((position + width) / step); i++) {
          const index = ((i % images.length) + images.length) % images.length;
          const img = images[index], imageAspect = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1, tileAspect = tileWidth / tileHeight;
          ctx.uniform2f(uniforms.crop, Math.min(1, tileAspect / imageAspect), Math.min(1, imageAspect / tileAspect));
          ctx.uniform1f(uniforms.start, i * step); ctx.bindTexture(ctx.TEXTURE_2D, textures[index]); ctx.drawArrays(ctx.TRIANGLES, 0, vertices.length / 2);
        }
      } catch { fail(); }
    };
    // Every slide is drawable immediately, even when its image is still lazy.
    images.forEach(() => {
      const texture = ctx.createTexture();
      if (!texture) throw new Error('texture');
      textures.push(texture); ctx.bindTexture(ctx.TEXTURE_2D, texture);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_S, ctx.CLAMP_TO_EDGE);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_T, ctx.CLAMP_TO_EDGE);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MIN_FILTER, ctx.LINEAR);
      ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MAG_FILTER, ctx.LINEAR);
      ctx.texImage2D(ctx.TEXTURE_2D, 0, ctx.RGBA, 1, 1, 0, ctx.RGBA, ctx.UNSIGNED_BYTE, new Uint8Array([218, 230, 238, 255]));
    });
    const scheduleUpload = () => {
      if (!destroyed && !uploading && !uploadFrame && queue.length) uploadFrame = requestAnimationFrame(() => { void uploadNext(); });
    };
    const uploadNext = async () => {
      uploadFrame = 0;
      const index = queue.shift();
      if (destroyed || index === undefined) return;
      uploading = true;
      const image = images[index];
      let bitmap: ImageBitmap | undefined;
      try {
        await image.decode();
        const source = image.currentSrc;
        if (!source || !image.naturalWidth || destroyed) return;
        if (typeof createImageBitmap === 'function') {
          try { bitmap = await createImageBitmap(image); } catch { /* Upload the decoded element instead. */ }
        }
        if (destroyed) return;
        ctx.bindTexture(ctx.TEXTURE_2D, textures[index]);
        ctx.texImage2D(ctx.TEXTURE_2D, 0, ctx.RGBA, ctx.RGBA, ctx.UNSIGNED_BYTE, bitmap ?? image);
        const width = bitmap?.width ?? image.naturalWidth, height = bitmap?.height ?? image.naturalHeight;
        const powerOfTwo = (value: number) => value > 0 && (value & (value - 1)) === 0;
        if (powerOfTwo(width) && powerOfTwo(height)) {
          ctx.generateMipmap(ctx.TEXTURE_2D);
          ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MIN_FILTER, ctx.LINEAR_MIPMAP_LINEAR);
        } else ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MIN_FILTER, ctx.LINEAR);
        if (ctx.getError() !== ctx.NO_ERROR) throw new Error('upload');
        uploadedSources[index] = source;
        if (!redrawFrame) redrawFrame = requestAnimationFrame(() => { redrawFrame = 0; lastDraw?.(); });
      } catch { /* Keep the placeholder if an individual image cannot be decoded or uploaded. */ }
      finally {
        bitmap?.close();
        queued.delete(index); uploading = false;
        if (pendingLoads.delete(index)) enqueue(index);
        scheduleUpload();
      }
    };
    const enqueue = (index: number) => {
      if (destroyed || queued.has(index) || !images[index].naturalWidth || images[index].currentSrc === uploadedSources[index]) return;
      queued.add(index); queue.push(index); scheduleUpload();
    };
    images.forEach((image, index) => {
      image.addEventListener('load', () => {
        if (queued.has(index)) pendingLoads.add(index);
        else enqueue(index);
      }, { signal: controller.signal });
      if (image.complete) enqueue(index);
    });
    ready = true;
    root.dispatchEvent(new Event('tira-gl-lista'));
    return { draw, destroy };
  } catch { destroy(false); return null; }
}
