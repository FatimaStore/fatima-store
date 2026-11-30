// Shop settings. Edit only this file to change price, delivery text or the orders link.
const SHOP = {
  // Google Apps Script web app that saves orders in the Google Sheet
  ENDPOINT: "https://script.google.com/macros/s/AKfycbxKlyUPXAgM9v3kxq05uy_jhoD1pNMqCrYr2DwSr0vjPXDj4j5AFQc7JbQ7uSHlfTGbYA/exec",
  // Price in EGP (shown to the customer and saved with the order). 180 is only a placeholder until you decide.
  PRICE_EGP: 180,
  PRICE_IS_PLACEHOLDER: true,   // true shows "demo price"; set false when the price is final
  // Delivery line shown under the price. Leave "" to hide it.
  DELIVERY_AR: "+ التوصيل",
  DELIVERY_EN: "+ delivery"
};
