import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../../styles/showcase.css';

const Showcase = () => {
  // Layer 1: Always initialize with an empty array so .map never hits 'undefined'
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Calling /db.json from the public folder
    axios.get('/db.json')
      .then(response => {
        console.log("Full Data:", response.data); // Debugging: Check your console!
        
        // Layer 2: Safety check to ensure showcase exists in your JSON
        if (response.data && response.data.showcase) {
          setModels(response.data.showcase);
        } else {
          console.warn("JSON loaded but 'showcase' array not found. Check db.json structure.");
          setModels([]); 
        }
      })
      .catch(error => {
        console.error("Axios Error:", error.message);
        setModels([]); // Fallback to empty array on error
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center py-5">Loading Collection...</div>;

  return (
    <section className="showcase-container">
      <div className="showcase-wrapper">
        {/* Layer 3: Optional Chaining (?.) handles cases where models might be null */}
        {models?.map((model) => (
          <div key={model.id} className="model-item">
            <img src={model.img} alt={model.label} className="model-img" />
            <div className="hotspot" title={model.label}>
              <span className="tooltip-text">
                {model.label} - {model.price}
              </span>
            </div>
          </div>
        ))}

        {/* Show a message if the array is empty */}
        {!loading && models.length === 0 && (
          <div className="text-muted">No products found in showcase.</div>
        )}
      </div>
    </section>
  );
};

export default Showcase;