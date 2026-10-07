import React, { useEffect, useRef, useState } from 'react';

interface TransparentVideoFishProps {
  videoSrc: string;
  posterSrc: string;
  alt: string;
  isPlaying?: boolean;
  className?: string;
}

export const TransparentVideoFish: React.FC<TransparentVideoFishProps> = ({
  videoSrc,
  posterSrc,
  alt,
  isPlaying = true,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [webGlFailed, setWebGlFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Create off-screen video element
    const video = document.createElement('video');
    video.src = videoSrc;
    video.crossOrigin = 'anonymous';
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.autoplay = true;
    videoRef.current = video;

    const gl = canvas.getContext('webgl', {
      premultipliedAlpha: true,
      alpha: true,
      antialias: true,
    });

    if (!gl) {
      setWebGlFailed(true);
      return;
    }

    const vsSource = `
      attribute vec2 a_pos;
      attribute vec2 a_tex;
      varying vec2 v_tex;
      void main() {
        gl_Position = vec4(a_pos, 0.0, 1.0);
        v_tex = a_tex;
      }
    `;

    const fsSource = `
      precision mediump float;
      uniform sampler2D u_image;
      varying vec2 v_tex;

      float getBg(vec4 c) {
        float maxC = max(c.r, max(c.g, c.b));
        float minC = min(c.r, min(c.g, c.b));
        float sat = maxC > 0.0 ? (maxC - minC) / maxC : 0.0;
        // Key out the neutral checkerboard (grey squares minC ~0.86, sat < 0.05)
        float b = smoothstep(0.74, 0.84, minC);
        float s = smoothstep(0.09, 0.03, sat);
        return b * s;
      }

      void main() {
        vec2 texel = vec2(1.0 / 1280.0, 1.0 / 720.0);
        vec4 col = texture2D(u_image, v_tex);

        // 5-point multi-sample cross filter: eliminates single-pixel jitter and edge breaking
        float bgCenter = getBg(col);
        float bgLeft   = getBg(texture2D(u_image, v_tex + vec2(-texel.x * 1.25, 0.0)));
        float bgRight  = getBg(texture2D(u_image, v_tex + vec2( texel.x * 1.25, 0.0)));
        float bgUp     = getBg(texture2D(u_image, v_tex + vec2(0.0, -texel.y * 1.25)));
        float bgDown   = getBg(texture2D(u_image, v_tex + vec2(0.0,  texel.y * 1.25)));

        float smoothBg = (bgCenter * 4.0 + bgLeft + bgRight + bgUp + bgDown) / 8.0;
        float alpha = clamp(1.0 - smoothBg, 0.0, 1.0);

        // De-fringe: smoothly blend neutral white edge contamination into deep ocean tone
        float edge = smoothstep(0.0, 0.4, alpha) * (1.0 - smoothstep(0.75, 1.0, alpha));
        float maxC = max(col.r, max(col.g, col.b));
        float minC = min(col.r, min(col.g, col.b));
        float sat = maxC > 0.0 ? (maxC - minC) / maxC : 0.0;

        float neutral = 1.0 - smoothstep(0.02, 0.08, sat);
        vec3 oceanTone = col.rgb * vec3(0.35, 0.55, 0.65);
        vec3 finalColor = mix(col.rgb, oceanTone, (neutral * 0.70) + (edge * neutral * 0.40));

        // Clean outer margins
        float edgeX = smoothstep(0.0, 0.02, v_tex.x) * smoothstep(1.0, 0.98, v_tex.x);
        float edgeY = smoothstep(0.0, 0.02, v_tex.y) * smoothstep(1.0, 0.98, v_tex.y);
        alpha *= edgeX * edgeY;

        // Output premultiplied alpha for clean compositing
        gl_FragColor = vec4(finalColor * alpha, alpha);
      }
    `;

    function createShader(glCtx: WebGLRenderingContext, type: number, source: string) {
      const shader = glCtx.createShader(type);
      if (!shader) return null;
      glCtx.shaderSource(shader, source);
      glCtx.compileShader(shader);
      if (!glCtx.getShaderParameter(shader, glCtx.COMPILE_STATUS)) {
        glCtx.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vsSource);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
    if (!vertexShader || !fragmentShader) {
      setWebGlFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebGlFailed(true);
      return;
    }
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebGlFailed(true);
      return;
    }
    gl.useProgram(program);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1, -1, 0, 1,
         1, -1, 1, 1,
        -1,  1, 0, 0,
        -1,  1, 0, 0,
         1, -1, 1, 1,
         1,  1, 1, 0,
      ]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'a_pos');
    const aTex = gl.getAttribLocation(program, 'a_tex');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(aTex);
    gl.vertexAttribPointer(aTex, 2, gl.FLOAT, false, 16, 8);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let animationFrameId: number;

    const renderLoop = () => {
      if (video.readyState >= 2 && !video.paused) {
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          canvas.width = video.videoWidth || 1280;
          canvas.height = video.videoHeight || 720;
          gl.viewport(0, 0, canvas.width, canvas.height);
        }

        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        setIsReady(true);
      }
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    video.play().then(() => {
      renderLoop();
    }).catch(() => {
      // Autoplay fallback
      renderLoop();
    });

    return () => {
      cancelAnimationFrame(animationFrameId);
      video.pause();
      video.src = '';
      video.load();
      if (texture) gl.deleteTexture(texture);
      if (program) gl.deleteProgram(program);
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
    };
  }, [videoSrc]);

  // Handle play/pause toggle from hero controls
  useEffect(() => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [isPlaying]);

  if (webGlFailed) {
    return (
      <img
        src={posterSrc}
        alt={alt}
        className={className}
        loading="eager"
      />
    );
  }

  return (
    <div className="relative w-full h-auto">
      {/* Poster image shown while video texture buffers */}
      {!isReady && (
        <img
          src={posterSrc}
          alt={alt}
          className={className}
          loading="eager"
        />
      )}
      <canvas
        ref={canvasRef}
        width={1280}
        height={720}
        role="img"
        aria-label={alt}
        className={`${className} ${isReady ? 'block' : 'hidden'}`}
      />
    </div>
  );
};
