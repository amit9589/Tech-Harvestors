import React, { useState } from 'react';
import "./CropGuide.css"
import LiveLocationMap from './LiveLocationMap';
// Comprehensive crop data for All India and Kerala
const cropData = [
  // Kerala Specific Crops
  {
    name: 'Coconut',
    icon: '🥥',
    type: 'Plantation',
    sowing: 'Year-round',
    watering: 'High, especially in summer.',
    diseases: 'Bud rot, Leaf blight',
    regions: ['Kerala', 'Coastal India'],
    image: 'https://images.pexels.com/photos/599995/pexels-photo-599995.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Rubber',
    icon: '🌳',
    type: 'Plantation',
    sowing: 'June - July',
    watering: 'High rainfall required.',
    diseases: 'Abnormal leaf fall',
    regions: ['Kerala', 'North-East India'],
    image: 'https://images.pexels.com/photos/2676082/pexels-photo-2676082.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Black Pepper',
    icon: '⚫',
    type: 'Spice',
    sowing: 'May - June',
    watering: 'Moderate, well-drained soil.',
    diseases: 'Quick wilt, Anthracnose',
    regions: ['Kerala'],
    image: 'https://images.pexels.com/photos/6207297/pexels-photo-6207297.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Cardamom',
    icon: '🌿',
    type: 'Spice',
    sowing: 'June - July',
    watering: 'High, requires humid conditions.',
    diseases: 'Azhukal disease, clump rot',
    regions: ['Kerala'],
    image: 'https://images.pexels.com/photos/760281/pexels-photo-760281.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Tapioca',
    icon: '🥔',
    type: 'Tuber',
    sowing: 'April - May',
    watering: 'Low, drought-resistant.',
    diseases: 'Cassava Mosaic Disease',
    regions: ['Kerala'],
    image: 'https://images.pexels.com/photos/8134766/pexels-photo-8134766.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  // All India Crops (some are also in Kerala)
  {
    name: 'Rice (Paddy)',
    icon: '🌾',
    type: 'Kharif',
    sowing: 'June - July',
    watering: 'High, requires flooded fields.',
    diseases: 'Blast, Bacterial Blight',
    regions: ['All India', 'Kerala'],
    image: 'https://images.pexels.com/photos/255556/pexels-photo-255556.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Wheat',
    icon: '🍞',
    type: 'Rabi',
    sowing: 'October - December',
    watering: 'Moderate, 4-6 irrigations.',
    diseases: 'Rust, Smut',
    regions: ['All India', 'North India'],
    image: 'https://images.pexels.com/photos/176939/pexels-photo-176939.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Soybean',
    icon: '🌱',
    type: 'Kharif',
    sowing: 'June - July',
    watering: 'Moderate, good drainage.',
    diseases: 'Yellow Mosaic Virus, Rust',
    regions: ['All India'],
    image: 'https://images.pexels.com/photos/593324/pexels-photo-593324.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Maize (Corn)',
    icon: '🌽',
    type: 'Kharif',
    sowing: 'June - July',
    watering: 'Moderate, critical during tasseling.',
    diseases: 'Stalk Rot, Leaf Blight',
    regions: ['All India'],
    image: 'https://images.pexels.com/photos/1400172/pexels-photo-1400172.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Cotton',
    icon: '⚪',
    type: 'Kharif',
    sowing: 'April - June',
    watering: 'Moderate, sensitive to waterlogging.',
    diseases: 'Bollworm, Leaf Curl Virus',
    regions: ['All India', 'West India'],
    image: 'https://images.pexels.com/photos/4198231/pexels-photo-4198231.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Sugarcane',
    icon: '🎋',
    type: 'Annual',
    sowing: 'October - March',
    watering: 'High, requires frequent irrigation.',
    diseases: 'Red Rot, Smut',
    regions: ['All India'],
    image: 'https://images.pexels.com/photos/678783/pexels-photo-678783.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Chickpea (Gram)',
    icon: '🧆',
    type: 'Rabi',
    sowing: 'October - November',
    watering: 'Low, drought-tolerant.',
    diseases: 'Wilt, Rust',
    regions: ['All India'],
    image: 'https://images.pexels.com/photos/96616/pexels-photo-96616.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Mustard',
    icon: '🌻',
    type: 'Rabi',
    sowing: 'September - October',
    watering: 'Low, 1-2 irrigations.',
    diseases: 'Alternaria Blight, White Rust',
    regions: ['All India'],
    image: 'https://images.pexels.com/photos/132897/pexels-photo-132897.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Tea',
    icon: '☕',
    type: 'Plantation',
    sowing: 'Year-round',
    watering: 'High rainfall, well-drained soil.',
    diseases: 'Blister blight, Red rust',
    regions: ['All India', 'North-East India', 'Kerala'],
    image: 'https://images.pexels.com/photos/227908/pexels-photo-227908.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Coffee',
    icon: '🟤',
    type: 'Plantation',
    sowing: 'Year-round',
    watering: 'Moderate rainfall, specific altitude.',
    diseases: 'Leaf rust, White stem borer',
    regions: ['All India', 'South India', 'Kerala'],
    image: 'https://images.pexels.com/photos/379963/pexels-photo-379963.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
];


const CropGuide = ({ onCropSelect }) => {
  const [filter, setFilter] = useState('All India');

  const filteredCrops = cropData.filter(crop => crop.regions.includes(filter));

  return (
    <>
    <LiveLocationMap/>
    <section className="section">
      <div className="section-header">
        <h2>🌾 Crop Information Guide</h2>
        <div className="filter-buttons">
          <button 
            className={ ` filter-btn ${filter === 'All India' ? 'active' : ''}` }
            onClick={() => setFilter('All India')}
          >
            All India
          </button>
          <button
            className={` filter-btn ${filter === 'Kerala' ? 'active' : ''} ` }
            onClick={() => setFilter('Kerala')}
          >
            Kerala
          </button>
        </div>
      </div>
      <div className="crop-cards-container">
        {filteredCrops.map((crop) => (
          <div key={crop.name} className="crop-card" onClick={() => onCropSelect(crop)}>
            <div className="crop-card-icon">{crop.icon}</div>
            <h3>{crop.name}</h3>
            <p>{crop.type} Crop</p>
          </div>
        ))}
      </div>
    </section>
    </>
  );
};

export default CropGuide;