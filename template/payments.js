/*
 * Shared payment methods for every project using this template.
 * The page shows the provider/bank name and owner-supplied QR image only.
 * Recipient names and account numbers are intentionally not displayed.
 * Keep QR image files byte-for-byte identical to the supplied originals.
 */
window.SUPPORT_PAYMENTS = [
  {
    enabled: true,
    name: "PayPal",
    image: "assets/payment/paypal.png"
  },
  {
    enabled: true,
    name: "中國信託商業銀行",
    image: "assets/payment/ctbc-822.png"
  },
  {
    enabled: true,
    name: "臺灣銀行",
    image: "assets/payment/bot-004.png"
  },
  {
    enabled: true,
    name: "中華郵政",
    image: "assets/payment/post-700.png"
  }
];
