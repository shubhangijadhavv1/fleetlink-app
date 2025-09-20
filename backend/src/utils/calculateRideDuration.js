exports.calculateRideDuration = (fromPincode, toPincode) => {
    const from = parseInt(fromPincode, 10);
    const to = parseInt(toPincode, 10);
    if (isNaN(from) || isNaN(to)) return 2; // Default duration
    return (Math.abs(to - from) % 24) || 1; // Ensure duration is at least 1 hour
};
