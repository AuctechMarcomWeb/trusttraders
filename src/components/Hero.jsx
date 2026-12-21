import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import img1 from '../images/pexels-girl-from-antares-11949659.jpg';
import img2 from '../images/pexels-nikita-grishin-128711293-10488865.jpg';
import img3 from '../images/pexels-turgay-koca-405356598-15309363.jpg';
import './Hero.css';

function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;

    // Check if THREE is available
    if (!window.THREE) {
      window.THREE = THREE;
    }

    try {
      // Initialize renderer - exact same as HTML
      const r = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true });
      r.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Scene and camera setup
      const s = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      cam.position.z = 12;

      // Lighting
      s.add(new THREE.AmbientLight(0xffffff, 0.65));
      const l = new THREE.DirectionalLight(0xffffff, 0.7);
      l.position.set(-3, 4, 6);
      s.add(l);

      // Photo loader
      let n = 0;
      const images = [img1, img2, img3];
      const photo = () => new THREE.TextureLoader().load(images[n++ % 3]);

      // Create marble balls/slabs
      const balls = [
        ['#f4f2ee', '#77807d', 1.7],
        ['#17493c', '#cfe0d8', 1.1],
        ['#222222', '#c9a45c', 0.8],
        ['#d9b8a4', '#8a5a48', 0.6]
      ].map(([a, b, z]) => {
        const m = new THREE.Mesh(
          new THREE.BoxGeometry(z * 1.5, z * 2, 0.18),
          new THREE.MeshPhongMaterial({
            map: photo(),
            shininess: 90,
            specular: 0x555555
          })
        );
        m.userData = { x: 0, y: 0 }; // Initialize userData for rotation tracking
        s.add(m);
        return m;
      });

      let pos = [];

      // Resize function
      function size() {
        const w = c.clientWidth;
        const h = c.clientHeight;
        r.setSize(w, h, false);
        cam.aspect = w / h;
        cam.updateProjectionMatrix();

        const v = 4.37;
        const u = v * cam.aspect;

        pos = w > 700
          ? [[0.55, 0.1], [0.2, -0.5], [0.8, 0.6], [0.82, -0.55]]
          : [[0.35, -0.55], [-0.55, -0.45], [0.65, -0.2], [-0.1, -0.82]];

        pos = pos.map(p => [p[0] * u, p[1] * v]);
        balls.forEach(b => b.scale.setScalar(w > 700 ? 1 : 0.65));
      }

      size();
      window.addEventListener('resize', size);

      // Raycasting and interaction - EXACT HTML CODE
      const ray = new THREE.Raycaster();
      let held = null;
      let px = 0;
      let py = 0;

      c.addEventListener('pointerdown', e => {
        const q = c.getBoundingClientRect();
        ray.setFromCamera({
          x: (e.clientX - q.left) / q.width * 2 - 1,
          y: 1 - (e.clientY - q.top) / q.height * 2
        }, cam);
        const hit = ray.intersectObjects(balls)[0];
        if (!hit) return;
        held = hit.object;
        px = e.clientX;
        py = e.clientY;
        c.setPointerCapture(e.pointerId);
        c.style.cursor = 'grabbing';
      });

      // EXACT HTML CODE for pointermove
      c.addEventListener('pointermove', e => {
        if (!held) return;
        const d = held.userData;
        d.y = (d.y || 0) + (e.clientX - px) * 0.012;
        d.x = (d.x || 0) + (e.clientY - py) * 0.012;
        px = e.clientX;
        py = e.clientY;
      });

      // Handle pointerup and pointercancel
      ['pointerup', 'pointercancel'].forEach(n => 
        c.addEventListener(n, () => {
          held = null;
          c.style.cursor = 'grab';
        })
      );

      // Mouse tracking for aim
      let mx = 0, my = 0;
      c.parentElement.addEventListener('pointermove', e => {
        if (held || e.pointerType !== 'mouse') return;
        mx = e.clientX / window.innerWidth - 0.5;
        my = e.clientY / window.innerHeight - 0.5;
      });

      let aim = null;
      window.addEventListener('pointermove', e => {
        if (held) return;
        const q = c.getBoundingClientRect();
        const v = 4.37;
        aim = new THREE.Vector3(
          ((e.clientX - q.left) / q.width * 2 - 1) * v * cam.aspect,
          (1 - (e.clientY - q.top) / q.height * 2) * v,
          3
        );
      });

      // Check for reduced motion preference
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Animation loop - EXACT HTML CODE
      function draw(t) {
        balls.forEach((b, i) => {
          const k = still ? 0 : (t || 0) / 1000;
          b.position.set(
            pos[i][0],
            pos[i][1] + Math.sin(k + i * 2) * 0.25 + (still ? 0 : window.scrollY * 0.004 * (i % 2 ? 1 : -0.5)),
            0
          );
          
          if (aim) {
            b.lookAt(aim);
            b.rotateX(b.userData.x || 0);
            b.rotateY(b.userData.y || 0);
          } else {
            b.rotation.set(
              0.15 + (b.userData.x || 0),
              Math.sin(k * 0.4 + i) * 0.6 + (b.userData.y || 0),
              (i - 1.5) * 0.12
            );
          }
        });
        
        r.render(s, cam);
        requestAnimationFrame(draw);
      }

      draw();

      // Cleanup
      return () => {
        window.removeEventListener('resize', size);
        balls.forEach(b => {
          if (b.geometry) b.geometry.dispose();
          if (b.material) {
            if (b.material.map) b.material.map.dispose();
            b.material.dispose();
          }
          s.remove(b);
        });
        r.dispose();
      };
    } catch (err) {
      console.error('Three.js error:', err);
    }
  }, []);

  return (
    <header className="hero-section">
      <canvas ref={canvasRef} id="m" className="slab-canvas" aria-hidden="true" />
      <h1>Trust Trader</h1>
      <p className="tagline">Marble and stone for your home.</p>
      <p className="subtitle">
        Floor and ceiling marble, slabs and tiles. Our full website is coming soon.
      </p>
      <a href="#contact" className="enquire-btn">
        Enquire now
      </a>
      <p className="slab-hint">Click or touch a slab and drag to turn it.</p>
    </header>
  );
}

export default Hero;
