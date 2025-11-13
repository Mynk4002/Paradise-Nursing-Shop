import React from 'react';
import PlantCard from '../components/PlantCard';

// Hardcoded plant inventory (replace with API calls if needed)
const plantData = [
  // Aromatic Plants
  {
    id: 1,
    name: 'Jasmine',
    price: 299,
    category: 'Aromatic Plants',
    image: 'https://images.unsplash.com/photo-1465101162946-4377e57745c3?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 2,
    name: 'Lavender',
    price: 349,
    category: 'Aromatic Plants',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=300&q=80',
  },
  // Medicinal Plants
  {
    id: 3,
    name: 'Aloe Vera',
    price: 259,
    category: 'Medicinal Plants',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 4,
    name: 'Tulsi',
    price: 199,
    category: 'Medicinal Plants',
    image: 'https://images.unsplash.com/photo-1524594154908-edd74d229084?auto=format&fit=crop&w=300&q=80',
  },
  // Indoor Plants
  {
    id: 5,
    name: 'Snake Plant',
    price: 299,
    category: 'Indoor Plants',
    image: 'https://images.unsplash.com/photo-1454023492550-5696b31f0cde?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 6,
    name: 'Money Plant',
    price: 179,
    category: 'Indoor Plants',
    image: 'https://images.unsplash.com/photo-1523413363574-c30aa1c2a516?auto=format&fit=crop&w=300&q=80',
  }
];

// Product listing grouped by category
const categories = ['Aromatic Plants', 'Medicinal Plants', 'Indoor Plants'];

const ProductListingPage = () => (
  <div className="products-page">
    <h2>Our Houseplants</h2>
    {categories.map(category => (
      <div key={category}>
        <h3>{category}</h3>
        <div className="plants-row">
          {plantData.filter(p => p.category === category).map(plant => (
            <PlantCard plant={plant} key={plant.id} />
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default ProductListingPage;
