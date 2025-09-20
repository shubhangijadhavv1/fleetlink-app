import React, { useState } from 'react';
import { findAvailableVehicles, bookVehicle } from '../../services/api.js';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';
import Input from '../ui/Input.jsx';
import VehicleList from '../VehicleList.jsx';
import SearchFormSkeleton from '../skeletons/SearchFormSkeleton.jsx';
import { useOutletContext } from 'react-router-dom';

const SearchAndBookPage = () => {
  const { showNotification } = useOutletContext();
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  now.setSeconds(0);
  now.setMilliseconds(0);

  const [searchParams, setSearchParams] = useState({
    capacityRequired: '500',
    fromPincode: '400001',
    toPincode: '400010',
    startTime: now.toISOString().slice(0, 16),
  });
  
  const [availableVehicles, setAvailableVehicles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({ ...prev, [name]: value }));
  };

  const runSearch = async () => {
    setIsLoading(true);
    setAvailableVehicles([]);
    try {
      const params = {
        ...searchParams,
        capacityRequired: parseInt(searchParams.capacityRequired, 10),
        startTime: new Date(searchParams.startTime).toISOString(),
      };
      const results = await findAvailableVehicles(params);
      setAvailableVehicles(results);
    } catch (error) {
      showNotification('Failed to search for vehicles.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setHasSearched(true);
    runSearch();
  };

  const handleBooking = async (vehicleId, vehicleName) => {
    try {
      await bookVehicle(
        vehicleId,
        vehicleName,
        searchParams.fromPincode,
        searchParams.toPincode,
        new Date(searchParams.startTime).toISOString()
      );
      showNotification('Vehicle booked successfully!', 'success');
      // Refresh search results
      runSearch();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      showNotification(`Booking failed: ${errorMessage}`, 'error');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2 text-slate-800">Find an Available Vehicle</h2>
        <p className="text-slate-600">Enter your requirements below to find the perfect vehicle for your logistics needs.</p>
      </div>

      <Card>
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          <Input label="Capacity Required (KG)" id="capacityRequired" name="capacityRequired" type="number" value={searchParams.capacityRequired} onChange={handleInputChange} />
          <Input label="From Pincode" id="fromPincode" name="fromPincode" value={searchParams.fromPincode} onChange={handleInputChange} />
          <Input label="To Pincode" id="toPincode" name="toPincode" value={searchParams.toPincode} onChange={handleInputChange} />
          <Input label="Start Date & Time" id="startTime" name="startTime" type="datetime-local" value={searchParams.startTime} onChange={handleInputChange} />
          <div className="lg:mt-6">
            <Button id="search-button" type="submit" disabled={isLoading} fullWidth>
              {isLoading ? 'Searching...' : 'Search Availability'}
            </Button>
          </div>
        </form>
      </Card>

      <div>
        <h3 className="text-2xl font-bold mb-4 text-slate-800">Search Results</h3>
        {isLoading && <SearchFormSkeleton />}
        {!isLoading && hasSearched && availableVehicles.length === 0 && (
           <Card>
            <div className="text-center py-12">
              <p className="text-slate-500 font-semibold">No available vehicles found for the selected criteria.</p>
              <p className="text-sm text-slate-400 mt-2">Try adjusting your search parameters, like capacity or start time.</p>
            </div>
           </Card>
        )}
        {!isLoading && availableVehicles.length > 0 && (
          <VehicleList vehicles={availableVehicles} onBook={handleBooking} />
        )}
      </div>
    </div>
  );
};

export default SearchAndBookPage;