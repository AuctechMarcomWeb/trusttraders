import img1 from '../images/pexels-girl-from-antares-11949659.jpg';
import img2 from '../images/pexels-nikita-grishin-128711293-10488865.jpg';
import img3 from '../images/pexels-turgay-koca-405356598-15309363.jpg';
import './Gallery.css';

function Gallery() {
  // Using actual marble images
  const sampleImages = [img1, img2, img3, img1, img2, img3];

  return (
    <section className="gallery-section">
      <h2>Sample designs</h2>
      <div className="gallery-grid">
        {sampleImages.map((src, index) => (
          <figure key={index}>
            <img src={src} alt={`Marble design ${index + 1}`} loading="lazy" />
          </figure>
        ))}
      </div>
      <p className="gallery-note">Sample photos, not our actual stock.</p>
    </section>
  );
}

export default Gallery;
