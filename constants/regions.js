/**
 * src/constants/regions.js
 * Configuration for operating cities. 
 * This drives the "Region-specific" logic in Screen 1 & Screen 10.
 */

const REGIONS = {
    INDORE: {
        code: 'IDR',
        displayName: 'Indore',
        hasShowroom: true,
        allowHomeMeasurement: true,
        allowFabricPickup: true,
        currency: 'INR'
    },
    BHOPAL: {
        code: 'BHO',
        displayName: 'Bhopal',
        hasShowroom: false, // E.g., maybe only home delivery here initially
        allowHomeMeasurement: true,
        allowFabricPickup: true,
        currency: 'INR'
    },
    MUMBAI: {
        code: 'BOM',
        displayName: 'Mumbai',
        hasShowroom: true,
        allowHomeMeasurement: false, // Maybe too much traffic for home visits currently
        allowFabricPickup: false,
        currency: 'INR'
    }
};

// List of active city names for dropdowns
const SUPPORTED_CITIES = Object.values(REGIONS).map(region => region.displayName);

module.exports = {
    REGIONS,
    SUPPORTED_CITIES
};