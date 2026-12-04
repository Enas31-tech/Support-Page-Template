/*
 * Shared payment methods for every project using this template.
 * The interface displays the provider/bank name and the original QR image.
 * Recipient names and account numbers are intentionally not displayed.
 * Keep QR image files byte-for-byte identical to the supplied originals.
 */
window.SUPPORT_PAYMENTS = [
  {
    enabled: true,
    type: "online",
    name: "PayPal",
    image: "assets/請我喝咖啡-pay pla qrcode.png",
    paymentUrl: "https://www.paypal.com/ncp/payment/TGQYT6FMRA7J4"
  },
  {
    enabled: true,
    type: "bank",
    name: "中國信託商業銀行",
    image: "assets/中信QR.png"
  },
  {
    enabled: true,
    type: "bank",
    name: "臺灣銀行",
    image: "assets/台銀QR.png"
  },
  {
    enabled: true,
    type: "bank",
    name: "中華郵政",
    image: "assets/郵局QR.png"
  }
];
