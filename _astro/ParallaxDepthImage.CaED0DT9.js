import{j as w}from"./jsx-runtime.u17CrQMm.js";import{r as i}from"./index.DGMIeH36.js";const H=`
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`,O=`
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
`;function b(r,s,p){const n=r.createShader(s);return n?(r.shaderSource(n,p),r.compileShader(n),r.getShaderParameter(n,r.COMPILE_STATUS)?n:(r.deleteShader(n),null)):null}function k({src:r,depthSrc:s,alt:p="",intensity:n=.026,className:F="",children:X}){const f=i.useRef(null),L=i.useRef(null),d=i.useRef({x:0,y:0}),c=i.useRef({x:0,y:0}),E=i.useRef(!1),[P,N]=i.useState(!1);return i.useEffect(()=>{const o=L.current;if(!o||!r||!s||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;const e=o.getContext("webgl",{alpha:!1,antialias:!0,powerPreference:"low-power"});if(!e)return;const l=b(e,e.VERTEX_SHADER,H),m=b(e,e.FRAGMENT_SHADER,O);if(!l||!m)return;const t=e.createProgram();if(!t)return;if(e.attachShader(t,l),e.attachShader(t,m),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS)){e.deleteProgram(t);return}e.useProgram(t);const R=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,R),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),e.STATIC_DRAW);const y=e.getAttribLocation(t,"a_position");e.enableVertexAttribArray(y),e.vertexAttribPointer(y,2,e.FLOAT,!1,0,0);const B=e.getUniformLocation(t,"u_image"),C=e.getUniformLocation(t,"u_depth"),G=e.getUniformLocation(t,"u_offset"),j=e.getUniformLocation(t,"u_zoom"),U=(u,a)=>{const _=e.createTexture();return e.activeTexture(e.TEXTURE0+u),e.bindTexture(e.TEXTURE_2D,_),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,a),_};let h=0,v=!1,S=0,T=null,x=null;const g=new Image,A=new Image,D=()=>{if(!o||!f.current)return;const u=f.current.getBoundingClientRect(),a=Math.min(window.devicePixelRatio||1,2);o.width=Math.max(1,Math.round(u.width*a)),o.height=Math.max(1,Math.round(u.height*a)),e.viewport(0,0,o.width,o.height)},z=()=>{if(v)return;T=U(0,g),x=U(1,A),e.uniform1i(B,0),e.uniform1i(C,1),e.uniform1f(j,1.045),D(),N(!0);const u=performance.now(),a=_=>{if(!v){if(!document.hidden){if(!E.current){const I=(_-u)*55e-5;d.current.x=Math.sin(I)*.35,d.current.y=Math.cos(I*.8)*.22}c.current.x+=(d.current.x-c.current.x)*.08,c.current.y+=(d.current.y-c.current.y)*.08,e.uniform2f(G,c.current.x*n,c.current.y*n),e.drawArrays(e.TRIANGLES,0,6)}h=requestAnimationFrame(a)}};h=requestAnimationFrame(a)},M=()=>{S+=1,S===2&&z()};return g.onload=M,A.onload=M,g.src=r,A.src=s,window.addEventListener("resize",D,{passive:!0}),()=>{v=!0,h&&cancelAnimationFrame(h),window.removeEventListener("resize",D),T&&e.deleteTexture(T),x&&e.deleteTexture(x),R&&e.deleteBuffer(R),t&&e.deleteProgram(t),l&&e.deleteShader(l),m&&e.deleteShader(m)}},[r,s,n]),w.jsxs("div",{ref:f,onPointerMove:o=>{const e=f.current?.getBoundingClientRect();e&&(E.current=!0,d.current={x:Math.max(-1,Math.min(1,(o.clientX-e.left)/e.width*2-1)),y:Math.max(-1,Math.min(1,(o.clientY-e.top)/e.height*2-1))})},onPointerLeave:()=>{E.current=!1},className:`relative overflow-hidden select-none ${F}`,children:[w.jsx("img",{src:r,alt:p,loading:"eager",decoding:"async",className:`block h-full w-full object-cover transition-opacity duration-500 ${P?"opacity-0":"opacity-100"}`}),w.jsx("canvas",{ref:L,"aria-hidden":"true",className:`pointer-events-none absolute inset-0 block h-full w-full transition-opacity duration-500 ${P?"opacity-100":"opacity-0"}`}),X]})}export{k as default};
