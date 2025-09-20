import React, { useState } from 'react';
import Button from './ui/Button.jsx';
import Card from './ui/Card.jsx';

const VehicleListItem = ({ vehicle, onBook }) => {
  const [isBooking, setIsBooking] = useState(false);

  const handleBookClick = async () => {
    setIsBooking(true);
    await onBook(vehicle.id, vehicle.name);
    // Fix: Re-enable button after booking attempt. If booking was successful,
    // this component will be unmounted. If it failed, it remains mounted
    // and the button should be usable again.
    setIsBooking(false);
  };

  return (
    <Card className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 transition-shadow hover:shadow-md">
      <div className="flex-grow">
        <h4 className="font-bold text-lg text-indigo-700">{vehicle.name}</h4>
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-600 mt-1">
          <p><span className="font-medium">Capacity:</span> {vehicle.capacityKg.toLocaleString()} kg</p>
          <p><span className="font-medium">Tyres:</span> {vehicle.tyres}</p>
          <p><span className="font-medium">Est. Duration:</span> {vehicle.estimatedRideDurationHours} hours</p>
        </div>
      </div>
      <div className="w-full sm:w-auto flex-shrink-0">
        <Button onClick={handleBookClick} disabled={isBooking} fullWidth smFullWidth={false}>
          {isBooking ? 'Booking...' : 'Book Now'}
        </Button>
      </div>
    </Card>
  );
};

const VehicleList = ({ vehicles, onBook }) => {
  return (
    <div className="space-y-4">
      {vehicles.map(vehicle => (
        <VehicleListItem key={vehicle.id} vehicle={vehicle} onBook={onBook} />
      ))}
    </div>
  );
};

export default VehicleList;