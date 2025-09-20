import React, { useState } from 'react';
import { addVehicle } from '../../services/api.js';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';
import Input from '../ui/Input.jsx';
import { useOutletContext } from 'react-router-dom';

const AddVehiclePage = () => {
  const { showNotification } = useOutletContext();
  const [name, setName] = useState('');
  const [capacityKg, setCapacityKg] = useState('');
  const [tyres, setTyres] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !capacityKg || !tyres) {
      showNotification('All fields are required.', 'error');
      return;
    }
    
    setIsLoading(true);
    try {
      const newVehicle = await addVehicle({
        name,
        capacityKg: parseInt(capacityKg, 10),
        tyres: parseInt(tyres, 10),
      });
      showNotification(`Vehicle "${newVehicle.name}" added successfully!`, 'success');
      setName('');
      setCapacityKg('');
      setTyres('');
    } catch (error) {
      showNotification('Failed to add vehicle. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-slate-800">Add a New Vehicle</h2>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Vehicle Name"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Tata Ace"
            required
          />
          <Input
            label="Capacity (KG)"
            id="capacity"
            type="number"
            value={capacityKg}
            onChange={(e) => setCapacityKg(e.target.value)}
            placeholder="e.g., 750"
            required
          />
          <Input
            label="Number of Tyres"
            id="tyres"
            type="number"
            value={tyres}
            onChange={(e) => setTyres(e.target.value)}
            placeholder="e.g., 4"
            required
          />
          <div className="pt-2">
            <Button type="submit" disabled={isLoading} fullWidth>
              {isLoading ? 'Adding Vehicle...' : 'Add Vehicle'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default AddVehiclePage;