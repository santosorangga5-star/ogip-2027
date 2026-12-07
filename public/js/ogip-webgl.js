(function () {
    const PHOTO_SRC = '/assets/aistudio/pexels-jan-rune-smenes-reite-221584-3192669_27d15860.jpg';
    const HERO_TITLE = 'OGIP 2027';

    const VERTEX_SHADER_SOURCE = `
      attribute vec2 a_position;
      varying vec2 v_uv;

      void main() {
        v_uv = a_position * 0.5 + 0.5;
        v_uv.y = 1.0 - v_uv.y;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const FRAGMENT_SHADER_SOURCE = `
      #ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
      #else
      precision mediump float;
      #endif

      uniform sampler2D u_image;
      uniform sampler2D u_skyMask;
      uniform sampler2D u_textTex;
      uniform vec2 u_resolution;
      uniform vec2 u_imageResolution;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform float u_scroll;
      uniform float u_showTitle;

      varying vec2 v_uv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        float screenAspect = u_resolution.x / max(u_resolution.y, 1.0);
        float imageAspect = u_imageResolution.x / max(u_imageResolution.y, 1.0);

        vec2 coverScale = vec2(1.0);
        if (screenAspect > imageAspect) {
          coverScale.y = imageAspect / screenAspect;
        } else {
          coverScale.x = screenAspect / imageAspect;
        }

        float zoom = 1.08 + 0.016 * sin(u_time * 0.11);
        vec2 swell = vec2(
          sin(u_time * 0.17) * 0.005,
          cos(u_time * 0.23) * 0.0035
        );

        vec2 parallax = vec2(u_mouse.x * 0.022, u_mouse.y * 0.010);

        vec2 focal = vec2(0.53, 0.50);
        vec2 imgUv = focal + (v_uv - 0.5) * (coverScale / zoom) + swell + parallax;

        float waterMask = smoothstep(0.662, 0.735, imgUv.y);
        float legGuard =
          (1.0 - smoothstep(0.675, 0.720, imgUv.y)) *
          smoothstep(0.24, 0.28, imgUv.x) *
          (1.0 - smoothstep(0.72, 0.76, imgUv.x));
        float waveWeight = waterMask * (1.0 - legGuard * 0.8);

        float depthFactor = 0.30 + 1.05 * smoothstep(0.665, 1.0, imgUv.y);
        float t = u_time;

        float wave1 = sin(imgUv.x * 20.0 - t * 0.85 + imgUv.y * 10.0);
        float wave2 = sin(imgUv.x * 36.0 + t * 0.60 - imgUv.y * 20.0);
        float wave3 = noise(vec2(imgUv.x * 12.0 - t * 0.28, imgUv.y * 18.0 + t * 0.22)) - 0.5;

        vec2 waterOffset = vec2(
          (wave1 * 0.0022 + wave2 * 0.0010 + wave3 * 0.0030) * waveWeight * depthFactor,
          (wave2 * 0.0013 + wave3 * 0.0018) * waveWeight * depthFactor
        );

        float skyMaskGrad = 1.0 - smoothstep(0.45, 0.66, imgUv.y);
        float cloudNoise = noise(vec2(imgUv.x * 4.0 + t * 0.028, imgUv.y * 3.0));
        float cloudLight = (cloudNoise - 0.5) * 0.028 * skyMaskGrad;

        vec2 finalUv = clamp(imgUv + waterOffset, 0.001, 0.999);
        vec3 color = texture2D(u_image, finalUv).rgb;

        float skyOnly = texture2D(u_skyMask, clamp(imgUv, 0.001, 0.999)).r;
        float upperSkyTone = smoothstep(0.65, 0.14, imgUv.y);
        color = mix(
          color,
          color * vec3(0.74, 0.80, 0.88),
          skyOnly * (0.26 + 0.22 * upperSkyTone)
        );

        float crest = smoothstep(0.40, 0.95, wave1 * 0.5 + wave2 * 0.5 + wave3) * waveWeight;
        color += vec3(0.025, 0.036, 0.048) * crest;
        color += vec3(cloudLight);

        float topScrim = (1.0 - smoothstep(0.0, 0.20, v_uv.y)) * 0.28;
        float leftHeroScrim =
          (1.0 - smoothstep(0.0, 0.52, v_uv.x)) *
          smoothstep(0.28, 0.55, v_uv.y) *
          0.42;
        color *= (1.0 - max(topScrim, leftHeroScrim));

        if (u_showTitle > 0.5) {
          float smoothScroll = smoothstep(0.0, 1.0, u_scroll);
          vec2 textAnchorUv = imgUv - parallax * 0.35 - swell * 0.25;
          float visibleHalfW = (coverScale.x / zoom) * 0.43;
          float textHalfW = min(0.365, visibleHalfW);
          float textH = textHalfW * 0.54;
          float scrollSinkY = smoothScroll * 0.32;
          vec2 textCenter = vec2(0.52, 0.265 + scrollSinkY);

          vec2 textUv = vec2(
            (textAnchorUv.x - (textCenter.x - textHalfW)) / max(textHalfW * 2.0, 0.001),
            (textAnchorUv.y - (textCenter.y - textH * 0.5)) / max(textH, 0.001)
          );

          if (textUv.x >= 0.0 && textUv.x <= 1.0 && textUv.y >= 0.0 && textUv.y <= 1.0) {
            vec4 textSample = texture2D(u_textTex, textUv);
            float scrollOpacity = 1.0 - smoothstep(0.08, 0.88, smoothScroll);
            float sinkLineFade =
              1.0 - smoothstep(0.35, 0.54, textAnchorUv.y) * smoothstep(0.0, 0.22, smoothScroll);
            float behindRigAlpha = textSample.a * skyOnly * scrollOpacity * sinkLineFade;
            color = mix(color, textSample.rgb, behindRigAlpha * 0.96);
          }
        }

        float mistBand = exp(-pow((imgUv.y - 0.675) * 14.0, 2.0));
        float mistDrift = noise(vec2(imgUv.x * 5.0 - t * 0.05, t * 0.035));
        color = mix(color, color + vec3(0.04, 0.05, 0.065), mistBand * mistDrift * 0.30);

        gl_FragColor = vec4(color, 1.0);
      }
    `;

    function compileShader(gl, type, source) {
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

    function buildSkyMaskCanvas(image) {
        const maskW = 640;
        const maskH = Math.max(
            1,
            Math.round(((image.naturalHeight || 1280) / Math.max(image.naturalWidth || 1920, 1)) * maskW)
        );
        const canvas = document.createElement('canvas');
        canvas.width = maskW;
        canvas.height = maskH;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return canvas;

        ctx.drawImage(image, 0, 0, maskW, maskH);
        const imgData = ctx.getImageData(0, 0, maskW, maskH);
        const data = imgData.data;
        const total = maskW * maskH;
        const horizonY = Math.floor(maskH * 0.662);

        const isSkyPixel = (idx) => {
            const o = idx * 4;
            const r = data[o];
            const g = data[o + 1];
            const b = data[o + 2];
            const luma = 0.299 * r + 0.587 * g + 0.114 * b;
            const maxC = Math.max(r, g, b);
            const minC = Math.min(r, g, b);
            const sat = maxC - minC;

            if (r - b > 10) return false;
            if (b >= 115 && g >= 105 && r >= 90 && b - r >= 12 && sat < 95) return true;
            if (b >= 172 && g >= 166 && r >= 156 && b - r >= -4 && sat < 85) return true;
            if (luma > 202 && sat < 34 && b >= r - 6) return true;
            return false;
        };

        const visited = new Uint8Array(total);
        let mask = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const enqueue = (x, y) => {
            if (x < 0 || x >= maskW || y < 0 || y >= horizonY) return;
            const idx = y * maskW + x;
            if (visited[idx]) return;
            visited[idx] = 1;
            if (isSkyPixel(idx)) {
                mask[idx] = 255;
                queue[tail++] = idx;
            }
        };

        for (let x = 0; x < maskW; x++) enqueue(x, 0);
        for (let y = 0; y < horizonY; y++) {
            enqueue(0, y);
            enqueue(maskW - 1, y);
        }

        while (head < tail) {
            const idx = queue[head++];
            const x = idx % maskW;
            const y = (idx - x) / maskW;
            enqueue(x + 1, y);
            enqueue(x - 1, y);
            enqueue(x, y + 1);
            enqueue(x, y - 1);
        }

        const upperTowerY = Math.floor(maskH * 0.42);
        for (let y = 0; y < upperTowerY; y++) {
            for (let x = 0; x < maskW; x++) {
                const idx = y * maskW + x;
                if (mask[idx]) continue;
                const o = idx * 4;
                const r = data[o];
                const g = data[o + 1];
                const b = data[o + 2];
                if (b > 175 && g > 165 && r > 150 && b - r >= 11) {
                    mask[idx] = 255;
                }
            }
        }

        for (let pass = 0; pass < 2; pass++) {
            const next = new Uint8Array(total);
            for (let y = 0; y < maskH; y++) {
                for (let x = 0; x < maskW; x++) {
                    let sum = 0;
                    let count = 0;
                    for (let dy = -1; dy <= 1; dy++) {
                        const ny = y + dy;
                        if (ny < 0 || ny >= maskH) continue;
                        for (let dx = -1; dx <= 1; dx++) {
                            const nx = x + dx;
                            if (nx < 0 || nx >= maskW) continue;
                            sum += mask[ny * maskW + nx];
                            count++;
                        }
                    }
                    next[y * maskW + x] = Math.round(sum / count);
                }
            }
            mask = next;
        }

        const out = ctx.createImageData(maskW, maskH);
        const outData = out.data;
        for (let i = 0; i < total; i++) {
            const val = mask[i];
            const o = i * 4;
            outData[o] = val;
            outData[o + 1] = val;
            outData[o + 2] = val;
            outData[o + 3] = 255;
        }

        ctx.putImageData(out, 0, 0);
        return canvas;
    }

    function easeOutQuart(x) {
        return 1 - Math.pow(1 - x, 4);
    }

    function drawTitleCanvas(canvas, elapsedSec, instant) {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        const fontSize = 348;
        ctx.font = "700 " + fontSize + "px 'HelveticaNowDisplay-Medium', 'Helvetica Neue', Arial, sans-serif";
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'center';

        const chars = Array.from(HERO_TITLE);
        const tracking = 12;
        const widths = chars.map((ch) => (ch === ' ' ? fontSize * 0.28 : ctx.measureText(ch).width));
        const totalWidth = widths.reduce((acc, cw) => acc + cw, 0) + tracking * (chars.length - 1);

        let cursorX = (w - totalWidth) * 0.5;
        const baseY = h * 0.52;

        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, w, baseY + fontSize * 0.42);
        ctx.clip();

        const grad = ctx.createLinearGradient(0, baseY - fontSize * 0.45, 0, baseY + fontSize * 0.45);
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.72, '#F4F8FC');
        grad.addColorStop(1, '#DFE8F4');

        const startDelay = 0.22;
        const stagger = 0.045;
        const duration = 1.05;

        chars.forEach((ch, idx) => {
            const cw = widths[idx];
            const cx = cursorX + cw * 0.5;
            cursorX += cw + tracking;
            if (ch === ' ') return;

            const rawProgress = instant
                ? 1
                : Math.max(0, Math.min(1, (elapsedSec - (startDelay + idx * stagger)) / duration));
            if (rawProgress <= 0) return;

            const eased = easeOutQuart(rawProgress);
            const alpha = easeOutQuart(Math.min(1, rawProgress * 1.6));
            const offsetY = (1 - eased) * 240;
            const scale = 0.96 + 0.04 * eased;

            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.translate(cx, baseY + offsetY);
            ctx.scale(scale, scale);

            ctx.shadowColor = 'rgba(8, 18, 34, 0.24)';
            ctx.shadowBlur = 24;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 8;
            ctx.fillStyle = grad;
            ctx.fillText(ch, 0, 0);
            ctx.restore();
        });

        ctx.restore();
    }

    function initOgipWebGL() {
        const canvas = document.getElementById('ogip-webgl-canvas');
        if (!canvas) return;

        const showSkyTitle = canvas.getAttribute('data-show-sky-title') === 'true';

        let gl = null;
        try {
            gl =
                canvas.getContext('webgl', {
                    alpha: false,
                    antialias: true,
                    powerPreference: 'high-performance',
                }) || canvas.getContext('experimental-webgl');
        } catch (_) {
            gl = null;
        }
        if (!gl) return;

        const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
        const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
        if (!vertexShader || !fragmentShader) return;

        const program = gl.createProgram();
        if (!program) return;
        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            gl.deleteProgram(program);
            return;
        }

        const positionBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
        gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
        );

        const positionLocation = gl.getAttribLocation(program, 'a_position');
        const resolutionLocation = gl.getUniformLocation(program, 'u_resolution');
        const imageResolutionLocation = gl.getUniformLocation(program, 'u_imageResolution');
        const timeLocation = gl.getUniformLocation(program, 'u_time');
        const mouseLocation = gl.getUniformLocation(program, 'u_mouse');
        const scrollLocation = gl.getUniformLocation(program, 'u_scroll');
        const showTitleLocation = gl.getUniformLocation(program, 'u_showTitle');
        const imageLocation = gl.getUniformLocation(program, 'u_image');
        const skyMaskLocation = gl.getUniformLocation(program, 'u_skyMask');
        const textTexLocation = gl.getUniformLocation(program, 'u_textTex');

        const createLinearTexture = () => {
            const tex = gl.createTexture();
            gl.bindTexture(gl.TEXTURE_2D, tex);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            return tex;
        };

        const imageTexture = createLinearTexture();
        const skyMaskTexture = createLinearTexture();
        const textTexture = createLinearTexture();

        const textCanvas = document.createElement('canvas');
        textCanvas.width = 2048;
        textCanvas.height = 576;

        let imageWidth = 1920;
        let imageHeight = 1280;
        let titleSettled = false;

        const targetMouse = { x: 0, y: 0 };
        const currentMouse = { x: 0, y: 0 };
        let targetScroll = 0;
        let currentScroll = 0;

        const updateTargetScroll = () => {
            const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
            const scrollRange = Math.max(Math.min(window.innerHeight * 0.55, maxScroll * 0.9), 1);
            targetScroll = Math.max(0, Math.min(1, window.scrollY / scrollRange));
        };

        const handlePointerMove = (clientX, clientY) => {
            if (window.innerWidth <= 0 || window.innerHeight <= 0) return;
            targetMouse.x = (clientX / window.innerWidth) * 2 - 1;
            targetMouse.y = (clientY / window.innerHeight) * 2 - 1;
        };

        const onMouseMove = (e) => handlePointerMove(e.clientX, e.clientY);
        const onTouchMove = (e) => {
            if (e.touches && e.touches.length > 0) {
                handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
            }
        };

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const width = Math.max(1, Math.floor(window.innerWidth * dpr));
            const height = Math.max(1, Math.floor(window.innerHeight * dpr));
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
            }
            gl.viewport(0, 0, canvas.width, canvas.height);
            updateTargetScroll();
        };

        updateTargetScroll();
        window.addEventListener('mousemove', onMouseMove, { passive: true });
        window.addEventListener('touchmove', onTouchMove, { passive: true });
        window.addEventListener('scroll', updateTargetScroll, { passive: true });
        window.addEventListener('resize', resize, { passive: true });

        const uploadTextTexture = (elapsedSec, instant) => {
            if (!showSkyTitle) return;
            drawTitleCanvas(textCanvas, elapsedSec, instant);
            gl.bindTexture(gl.TEXTURE_2D, textTexture);
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textCanvas);
        };

        const image = new Image();
        image.decoding = 'async';
        image.src = PHOTO_SRC;

        image.onload = () => {
            try {
                imageWidth = image.naturalWidth || 1920;
                imageHeight = image.naturalHeight || 1280;

                gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
                gl.bindTexture(gl.TEXTURE_2D, imageTexture);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);

                const maskCanvas = buildSkyMaskCanvas(image);
                gl.bindTexture(gl.TEXTURE_2D, skyMaskTexture);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, maskCanvas);

                const prefersReducedMotion =
                    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

                if (showSkyTitle) {
                    uploadTextTexture(prefersReducedMotion ? 10 : 0, prefersReducedMotion);
                    if (document.fonts && document.fonts.ready) {
                        document.fonts.ready.then(() => {
                            if (titleSettled) uploadTextTexture(10, true);
                        });
                    }
                } else {
                    gl.bindTexture(gl.TEXTURE_2D, textTexture);
                    gl.texImage2D(
                        gl.TEXTURE_2D,
                        0,
                        gl.RGBA,
                        1,
                        1,
                        0,
                        gl.RGBA,
                        gl.UNSIGNED_BYTE,
                        new Uint8Array([0, 0, 0, 0])
                    );
                    titleSettled = true;
                }

                resize();
                canvas.classList.remove('opacity-0');
                canvas.classList.add('opacity-100');

                const startTime = performance.now();
                let lastTime = startTime;

                const render = (now) => {
                    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
                    lastTime = now;
                    const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;

                    if (showSkyTitle && !prefersReducedMotion && !titleSettled) {
                        uploadTextTexture(elapsed, false);
                        if (elapsed > 2.0) {
                            uploadTextTexture(10, true);
                            titleSettled = true;
                        }
                    } else if (!titleSettled) {
                        titleSettled = true;
                    }

                    const mouseEase = 1 - Math.exp(-3.2 * dt);
                    const scrollEase = 1 - Math.exp(-5.5 * dt);

                    currentMouse.x += (targetMouse.x - currentMouse.x) * mouseEase;
                    currentMouse.y += (targetMouse.y - currentMouse.y) * mouseEase;
                    currentScroll += (targetScroll - currentScroll) * scrollEase;

                    gl.useProgram(program);
                    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
                    gl.enableVertexAttribArray(positionLocation);
                    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

                    gl.activeTexture(gl.TEXTURE0);
                    gl.bindTexture(gl.TEXTURE_2D, imageTexture);
                    gl.uniform1i(imageLocation, 0);

                    gl.activeTexture(gl.TEXTURE1);
                    gl.bindTexture(gl.TEXTURE_2D, skyMaskTexture);
                    gl.uniform1i(skyMaskLocation, 1);

                    gl.activeTexture(gl.TEXTURE2);
                    gl.bindTexture(gl.TEXTURE_2D, textTexture);
                    gl.uniform1i(textTexLocation, 2);

                    gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
                    gl.uniform2f(imageResolutionLocation, imageWidth, imageHeight);
                    gl.uniform1f(timeLocation, elapsed);
                    gl.uniform2f(
                        mouseLocation,
                        prefersReducedMotion ? 0 : currentMouse.x,
                        prefersReducedMotion ? 0 : currentMouse.y
                    );
                    gl.uniform1f(scrollLocation, prefersReducedMotion ? targetScroll : currentScroll);
                    gl.uniform1f(showTitleLocation, showSkyTitle ? 1.0 : 0.0);

                    gl.drawArrays(gl.TRIANGLES, 0, 6);
                    window.requestAnimationFrame(render);
                };

                window.requestAnimationFrame(render);
            } catch (_) {
                // Fallback photo drift remains visible if WebGL fails
            }
        };
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initOgipWebGL);
    } else {
        initOgipWebGL();
    }
})();
