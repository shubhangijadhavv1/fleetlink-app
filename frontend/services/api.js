const API_BASE_URL = 'http://localhost:4000/api'; // The backend runs on port 5000

const handleResponse = async (response) => {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: response.statusText }));
        throw new Error(errorData.message || 'An API error occurred');
    }
    return response.json();
};

export const addVehicle = (vehicleData) => {
    return fetch(`${API_BASE_URL}/vehicles`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(vehicleData),
    }).then(response => handleResponse(response));
};

export const findAvailableVehicles = (params) => {
    const queryParams = new URLSearchParams({
        capacityRequired: params.capacityRequired.toString(),
        fromPincode: params.fromPincode,
        toPincode: params.toPincode,
        startTime: params.startTime,
    }).toString();

    return fetch(`${API_BASE_URL}/vehicles/available?${queryParams}`).then(response => handleResponse(response));
};

export const bookVehicle = (
  vehicleId,
  vehicleName, 
  fromPincode, 
  toPincode, 
  startTime
) => {
    const bookingData = {
        vehicleId,
        vehicleName,
        fromPincode,
        toPincode,
        startTime,
        customerId: 'CUST-007', // Hardcoded for simplicity as per spec
    };

    return fetch(`${API_BASE_URL}/bookings`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
    }).then(response => handleResponse(response));
};