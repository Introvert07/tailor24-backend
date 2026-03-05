/**
 * src/utils/smsHelper.js
 * Integration point for services like Twilio, MSG91, or Gupshup
 */

exports.sendOrderUpdateSMS = async (phone, orderId, status) => {
    let message = '';

    switch (status) {
        case 'ORDER_CREATED':
            message = `Hi! Your Tailor24 order #${orderId} has been created. A consultant will call you shortly for verification.`;
            break;
        case 'ORDER_VERIFIED':
            message = `Great news! Your design for order #${orderId} is verified and sent to our master tailors.`;
            break;
        case 'READY_FOR_PICKUP':
            message = `Your garment is ready! Please visit the showroom for pickup and trial.`;
            break;
        default:
            message = `Your Tailor24 order #${orderId} status is now: ${status}`;
    }

    console.log(`[SMS Simulation to ${phone}]: ${message}`);
    // Logic for actual API call goes here:
    // await axios.post('sms-gateway-url', { to: phone, body: message });
    return true;
};