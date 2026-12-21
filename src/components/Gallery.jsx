import img1 from '../images/pexels-girl-from-antares-11949659.jpg';
import img2 from '../images/pexels-nikita-grishin-128711293-10488865.jpg';
import img3 from '../images/pexels-turgay-koca-405356598-15309363.jpg';
import img4 from '../images/3d-marble-granite-1000x1000.webp';
import './Gallery.css';

function Gallery() {
  // All 4 unique marble images in sequence (bari bari se)
  const galleryImages = [
    { id: 1, src: img1, alt: 'White marble with elegant gold veining' },
    { id: 2, src: img2, alt: 'Modern marble floor design' },
    { id: 3, src: img3, alt: 'Premium marble slab pattern' },
    { id: 4, src: img4, alt: 'Classic 3D marble granite texture' },
    { id: 5, src: img1, alt: 'Luxury white marble interior' },
    { id: 6, src: img2, alt: 'Contemporary marble installation' }
  ];

  return (
    <section className="gallery-section">
      <h2>Sample designs</h2>
      <div className="gallery-grid">
        {galleryImages.map((image) => (
          <figure key={image.id}>
            <img 
              src={image.src} 
              alt={image.alt} 
              loading="lazy"
              onError={(e) => {
                console.error(`Failed to load image: ${image.alt}`);
                e.target.style.backgroundColor = '#f0f0f0';
              }}
            />
          </figure>
        ))}
      </div>
      <p className="gallery-note">Sample photos, not our actual stock.</p>
    </section>
  );
}

export default Gallery;
