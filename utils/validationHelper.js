/**
 * src/utils/validationHelper.js
 */

exports.validateOrderInput = (data) => {
    const errors = [];

    if (!data.garmentType) errors.push('Garment type is required.');
    if (!data.city) errors.push('Operating city must be selected.');
    
    // Ensure customization object has the minimum required structure
    if (!data.customization || typeof data.customization !== 'object') {
        errors.push('Customization details are missing.');
    } else {
        if (!data.customization.frontDesign) errors.push('Front design selection is required.');
        if (!data.customization.backDesign) errors.push('Back design selection is required.');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
};

exports.isValidPhone = (phone) => {
    const phoneRegex = /^[6-9]\d{9}$/; // Standard Indian 10-digit mobile check
    return phoneRegex.test(phone);
};