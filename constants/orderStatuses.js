/**
 * src/constants/orderStatuses.js
 * Defines the state machine for a Tailor24 order.
 */

const ORDER_STATUS = {
    // Stage 1: Order Initiation (Screens 12-15)
    CREATED: 'ORDER_CREATED', // Customer submitted, waiting for consultant review

    // Stage 2: Verification (Screen 16)
    VERIFIED: 'ORDER_VERIFIED', // Consultant called and confirmed details
    CANCELLED: 'CANCELLED',     // Order rejected or cancelled by user/consultant

    // Stage 3: Execution (Screen 17)
    FABRIC_PICKUP_SCHEDULED: 'FABRIC_PICKUP_SCHEDULED', // If user chose pickup
    FABRIC_RECEIVED: 'FABRIC_RECEIVED', // Fabric has reached the workshop
    STITCHING: 'STITCHING_IN_PROGRESS', // Masterji is working on it
    
    // Stage 4: Quality & Trial (Screen 18)
    TRIAL_READY: 'TRIAL_READY', // (Optional) For premium orders needing trial
    QC_PASSED: 'QC_PASSED',     // Passed internal quality check
    
    // Stage 5: Fulfillment (Screen 19)
    READY_FOR_PICKUP: 'READY_FOR_PICKUP', // For "Showroom Pickup" choice
    OUT_FOR_DELIVERY: 'OUT_FOR_DELIVERY', // For "Home Delivery" choice
    
    // Stage 6: Completion (Screen 20)
    COMPLETED: 'COMPLETED' // Delivered and closed
};

// Helper list for validation if needed
const VALID_STATUSES = Object.values(ORDER_STATUS);

module.exports = {
    ORDER_STATUS,
    VALID_STATUSES
};