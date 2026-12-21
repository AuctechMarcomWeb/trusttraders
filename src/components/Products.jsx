import './Products.css';

function Products() {
  const products = [
    { title: 'Floor marble', description: 'For halls, rooms and stairs' },
    { title: 'Ceiling marble', description: 'Panels and designs for ceilings' },
    { title: 'Marble slabs', description: 'Large pieces for floors and walls' },
    { title: 'Granite', description: 'Kitchen counters and stairs' },
    { title: 'Marble and floor tiles', description: 'For floors, walls and bathrooms' },
    { title: 'Marble temples', description: 'Mandir and murti for home' },
    { title: 'Handicrafts', description: 'Table tops and décor pieces' }
  ];

  return (
    <section className="products-section">
      <h2>What we sell</h2>
      <ul className="products-list">
        {products.map((product, index) => (
          <li key={index}>
            <b>{product.title}</b>
            <span>{product.description}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Products;
