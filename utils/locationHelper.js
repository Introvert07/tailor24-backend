/**
 * Helper to manage regional context and service availability
 */
const locationHelper = {
  // Screen 1: Detect city from IP or GPS coordinates
  detectCity: async (coords) => {
    // Logic to map lat/long to supported regions (from regions.js constants)
    // Returns { city: "Bangalore", regionCode: "KA_01", isServiceable: true }
  },

  // Logic for Screen 2: Filter banners and showrooms based on region
  getRegionalContent: (regionId, allBanners) => {
    return allBanners.filter(banner => banner.regionId === regionId);
  },

  // Validates if a specific service (e.g., "Home Measurement") is available in a city
  isServiceAvailable: (city, serviceType) => {
    const serviceableCities = ['Mumbai', 'Delhi', 'Bangalore'];
    return serviceableCities.includes(city);
  }
};

module.exports = locationHelper;