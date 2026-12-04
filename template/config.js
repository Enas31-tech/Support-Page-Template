/*
 * Project-specific settings.
 * Copy this file with the template into your project's /support/ directory.
 * Never add passwords, private tokens, or non-public account details here.
 *
 * QR image paths must point to real, owner-verified image files stored locally
 * inside this support directory (for example: "assets/qr/bank-transfer.png").
 */
window.SUPPORT_CONFIG = {
  projectName: "你的專案名稱",
  homeUrl: "../",
  intro: "如果這個專案對你有幫助，歡迎自由支持後續開發與維護。",
  footerText: "感謝你的支持。",
  methods: [
    /*
    {
      id: "paypal",
      name: "PayPal",
      description: "海外支持方式",
      type: "link",
      enabled: true,
      recipient: "公開顯示的收款名稱",
      url: "https://www.paypal.com/your-payment-link",
      image: "assets/qr/paypal.png" // optional, local image only
    },
    {
      id: "bank-transfer",
      name: "銀行轉帳",
      description: "使用銀行 App 掃描 QR Code",
      type: "qr",
      enabled: true,
      recipient: "公開顯示的收款名稱",
      image: "assets/qr/bank-transfer.png"
    }
    */
  ]
};
