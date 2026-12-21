import { useRef, useEffect } from 'react';
import * as THREE from 'three';
// Original textures
import texture1 from '../images/3d-marble-granite-1000x1000.webp';
import texture2 from '../images/pexels-girl-from-antares-11949659.jpg';
import texture3 from '../images/pexels-nikita-grishin-128711293-10488865.jpg';
import texture4 from '../images/pexels-turgay-koca-405356598-15309363.jpg';
// Additional textures from 02 folder
import texture5 from '../images/02/150A93-1.jpg';
import texture6 from '../images/02/Prestige_Traditional-1024x1024-1.jpg';
import texture7 from '../images/02/TOP-SHINGLE-TRADITIONAL-060-NERO-BLACK-1024x989.jpg';
import texture8 from '../images/02/TOP-SHINGLE-RECTANGULAR-061-ARDESIA-SLATE-GREY-1024x960.jpg';
import logo from '../images/images.jfif.jpeg';
import './Hero.css';

// width, height, x, y, tilt - MORE SLABS for bhara bhara look
const SLABS = [
  { src: texture1, w: 2.6, h: 3.5, x: -0.8, y: 0.3, tilt: -0.08 },
  { src: texture2, w: 1.7, h: 2.3, x: 2.0, y: 1.4, tilt: 0.1 },
  { src: texture3, w: 1.4, h: 1.8, x: 1.8, y: -1.6, tilt: -0.12 },
  { src: texture4, w: 1.1, h: 1.4, x: -2.7, y: -1.7, tilt: 0.14 },
  // New slabs from 02 folder
  { src: texture5, w: 1.8, h: 2.4, x: -3.2, y: 1.8, tilt: 0.09 },
  { src: texture6, w: 1.5, h: 2.0, x: 3.5, y: -0.5, tilt: -0.15 },
  { src: texture7, w: 1.3, h: 1.7, x: 0.2, y: 2.2, tilt: 0.11 },
  { src: texture8, w: 1.0, h: 1.3, x: -1.5, y: -2.5, tilt: -0.1 },
];

// Crop the photo like CSS object-fit: cover, so it never stretches
function cover(tex, ratio) {
  const img = tex.image.width / tex.image.height;
  tex.repeat.set(Math.min(ratio / img, 1), Math.min(img / ratio, 1));
  tex.offset.set((1 - tex.repeat.x) / 2, (1 - tex.repeat.y) / 2);
}

function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (err) {
      console.error('WebGL not available:', err);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.8; // Increased brightness

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    
    // Enhanced lighting for better marble visibility
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.0); // Brighter ambient
    const key = new THREE.DirectionalLight(0xffffff, 2.0); // Stronger key light
    key.position.set(-3, 4, 6);
    const fillLight = new THREE.DirectionalLight(0xffffff, 1.2); // Fill light
    fillLight.position.set(3, -2, 5);
    const topLight = new THREE.DirectionalLight(0xffffff, 0.8); // Top light
    topLight.position.set(0, 5, 0);
    
    scene.add(ambientLight, key, fillLight, topLight);

    const loader = new THREE.TextureLoader();
    const slabs = SLABS.map((d) => {
      const material = new THREE.MeshPhongMaterial({ color: 0xd9d6cf, specular: 0x444444, shininess: 90 });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(d.w, d.h, 0.18), material);
      mesh.userData = { ...d, dx: 0, dy: 0 };
      loader.load(d.src, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        cover(tex, d.w / d.h);
        material.map = tex;
        material.color.set(0xffffff);
        material.needsUpdate = true;
      });
      scene.add(mesh);
      return mesh;
    });

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Move the camera back on narrow screens so every slab stays visible
      const t = Math.tan(THREE.MathUtils.degToRad(20));
      camera.position.z = Math.max(4 / t, 3.9 / (t * camera.aspect));
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const pointer = new THREE.Vector2();
    const aim = new THREE.Vector3();
    const ray = new THREE.Raycaster();
    let looking = false;
    let held = null;
    let last = { x: 0, y: 0 };

    const locate = (e) => {
      const q = canvas.getBoundingClientRect();
      pointer.set(((e.clientX - q.left) / q.width) * 2 - 1, 1 - ((e.clientY - q.top) / q.height) * 2);
    };
    const move = (e) => {
      if (held) {
        held.userData.dy += (e.clientX - last.x) * 0.012;
        held.userData.dx += (e.clientY - last.y) * 0.012;
        last = { x: e.clientX, y: e.clientY };
        return;
      }
      locate(e);
      const half = Math.tan(THREE.MathUtils.degToRad(20)) * camera.position.z;
      aim.set(pointer.x * half * camera.aspect, pointer.y * half, 5);
      looking = true;
    };
    const down = (e) => {
      locate(e);
      ray.setFromCamera(pointer, camera);
      const hit = ray.intersectObjects(slabs)[0];
      if (!hit) return;
      held = hit.object;
      last = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = 'grabbing';
    };
    const up = () => {
      held = null;
      canvas.style.cursor = 'grab';
    };

    window.addEventListener('pointermove', move);
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const goal = new THREE.Object3D();
    let frame;
    const draw = (time = 0) => {
      const k = still ? 0 : time / 1000;
      slabs.forEach((m, i) => {
        const d = m.userData;
        m.position.set(d.x, d.y + Math.sin(k + i * 2) * 0.15, 0);
        goal.position.copy(m.position);
        if (looking && !still) goal.lookAt(aim);
        else goal.rotation.set(0.08, Math.sin(k * 0.4 + i) * 0.4, 0);
        goal.rotateZ(d.tilt);
        goal.rotateX(d.dx);
        goal.rotateY(d.dy);
        // Ease towards the target for a smooth turn
        m.quaternion.slerp(goal.quaternion, still || held === m ? 1 : 0.08);
      });
      renderer.render(scene, camera);
      frame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      slabs.forEach((m) => {
        m.geometry.dispose();
        m.material.map?.dispose();
        m.material.dispose();
      });
      renderer.dispose();
    };
  }, []);

  return (
    <header className="hero">
      <div className="hero__text">
        <div className="hero__logo">
          <img src={logo} alt="Trust Traders Logo" />
        </div>
        <h1>Trust Traders</h1>
        <p className="hero__tagline">Marble and stone for your home.</p>
        <p className="hero__description">Floor and ceiling marble, slabs and tiles. Our full website is coming soon.</p>
        
        <div className="hero__highlights">
          <div className="hero__highlight-item">
            <span className="highlight__icon">✓</span>
            <span>Premium Quality Marble</span>
          </div>
          <div className="hero__highlight-item">
            <span className="highlight__icon">✓</span>
            <span>Expert Installation</span>
          </div>
          <div className="hero__highlight-item">
            <span className="highlight__icon">✓</span>
            <span>Competitive Prices</span>
          </div>
          <div className="hero__highlight-item">
            <span className="highlight__icon">✓</span>
            <span>Wide Range of Designs</span>
          </div>
          <div className="hero__highlight-item">
            <span className="highlight__icon">✓</span>
            <span>Professional Service</span>
          </div>
        </div>
        
        <div className="hero__cta-section">
          <a href="#contact" className="hero__button">Enquire now</a>
          <a href="#products" className="hero__button hero__button--secondary">View Products</a>
        </div>
        
        <div className="hero__contact-box">
          <p className="hero__contact-label">Get in touch:</p>
          <p className="hero__contact-info">
            📞 <a href="tel:+97336271000">+973 3627 1000</a>
          </p>
          <p className="hero__contact-info">
            ✉️ <a href="mailto:info@trusttraders.com">info@trusttraders.com</a>
          </p>
        </div>
        
        <p className="hero__location">
         Serving Bahrain with quality marble and stone since years
        </p>
      </div>
      <div className="hero__stage">
        <canvas ref={canvasRef} aria-hidden="true" />
      </div>
    </header>
  );
}

export default Hero;