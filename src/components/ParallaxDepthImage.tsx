import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ParallaxDepthImageProps {
  src: string;
  depthSrc: string;
  alt?: string;
  intensity?: number;
  className?: string;
  children?: ReactNode;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform sampler2D u_image;
  uniform sampler2D u_depth;
  uniform vec2 u_offset;
  uniform float u_zoom;
  varying vec2 v_uv;

  void main() {
    vec2 centered = (v_uv - 0.5) / u_zoom + 0.5;
    float depth = texture2D(u_depth, centered).r;
    float d1 = texture2D(u_depth, centered + vec2(0.004, 0.0)).r;
    float d2 = texture2D(u_depth, centered - vec2(0.004, 0.0)).r;
    float d3 = texture2D(u_depth, centered + vec2(0.0, 0.004)).r;
    float d4 = texture2D(u_depth, centered - vec2(0.0, 0.004)).r;
    float smoothDepth = (depth * 2.0 + d1 + d2 + d3 + d4) / 6.0;

    vec2 displacedUv = clamp(centered + u_offset * (smoothDepth - 0.35), 0.001, 0.999);
    gl_FragColor = texture2D(u_image, displacedUv);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function ParallaxDepthImage({
  src,
  depthSrc,
  alt = '',
  intensity = 0.026,
  className = '',
  children,
}: ParallaxDepthImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const isHoveringRef = useRef(false);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !src || !depthSrc) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uImageLoc = gl.getUniformLocation(program, 'u_image');
    const uDepthLoc = gl.getUniformLocation(program, 'u_depth');
    const uOffsetLoc = gl.getUniformLocation(program, 'u_offset');
    const uZoomLoc = gl.getUniformLocation(program, 'u_zoom');

    const createTex = (unit: number, image: HTMLImageElement) => {
      const tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      return tex;
    };

    let rafId = 0;
    let isCancelled = false;
    let loadedCount = 0;
    let colorTex: WebGLTexture | null = null;
    let depthTex: WebGLTexture | null = null;
    const colorImg = new Image();
    const depthImg = new Image();

    const resizeCanvas = () => {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const startLoop = () => {
      if (isCancelled) return;
      colorTex = createTex(0, colorImg);
      depthTex = createTex(1, depthImg);
      gl.uniform1i(uImageLoc, 0);
      gl.uniform1i(uDepthLoc, 1);
      gl.uniform1f(uZoomLoc, 1.045);
      resizeCanvas();
      setWebglReady(true);

      const startTime = performance.now();
      const render = (now: number) => {
        if (isCancelled) return;
        if (!document.hidden) {
          if (!isHoveringRef.current) {
            const t = (now - startTime) * 0.00055;
            targetRef.current.x = Math.sin(t) * 0.35;
            targetRef.current.y = Math.cos(t * 0.8) * 0.22;
          }
          currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.08;
          currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.08;
          gl.uniform2f(
            uOffsetLoc,
            currentRef.current.x * intensity,
            currentRef.current.y * intensity,
          );
          gl.drawArrays(gl.TRIANGLES, 0, 6);
        }
        rafId = requestAnimationFrame(render);
      };
      rafId = requestAnimationFrame(render);
    };

    const onLoad = () => {
      loadedCount += 1;
      if (loadedCount === 2) startLoop();
    };
    colorImg.onload = onLoad;
    depthImg.onload = onLoad;
    colorImg.src = src;
    depthImg.src = depthSrc;

    window.addEventListener('resize', resizeCanvas, { passive: true });
    return () => {
      isCancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      if (colorTex) gl.deleteTexture(colorTex);
      if (depthTex) gl.deleteTexture(depthTex);
      if (posBuffer) gl.deleteBuffer(posBuffer);
      if (program) gl.deleteProgram(program);
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
    };
  }, [src, depthSrc, intensity]);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        isHoveringRef.current = true;
        targetRef.current = {
          x: Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1)),
          y: Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1)),
        };
      }}
      onPointerLeave={() => {
        isHoveringRef.current = false;
      }}
      className={`relative overflow-hidden select-none ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        className={`block h-full w-full object-cover transition-opacity duration-500 ${
          webglReady ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 block h-full w-full transition-opacity duration-500 ${
          webglReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {children}
    </div>
  );
}
