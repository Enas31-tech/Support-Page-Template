<div align="center">

# 共用打賞頁模板
### Support Page Template

可複製到 Enas31-tech 各專案使用的靜態支持頁模板。

<a href="https://enas31-tech.github.io/Support-Page-Template/template/"><img src="docs/images/preview-button.svg" alt="開啟支持頁預覽" width="280" height="64"></a>

[整合指南](docs/INTEGRATION.md) · [更新紀錄](CHANGELOG.md)

</div>

## 目前版本

- Template version：**1.1.1**
- 正式來源分支：`main`

## 功能

- 共用四種付款方式：PayPal、中國信託商業銀行、臺灣銀行、中華郵政。
- 使用付款方式選擇器，一次顯示目前選中的付款資訊及 QR 圖片。
- PayPal 提供固定收款頁連結及原始 QR 圖片。
- 支援鍵盤操作、手機版排版及減少動態效果設定。
- QR 圖片使用 Repository 內的原始素材，不依賴外部圖片服務。

## 專案整合

將 `template/` 內的完整內容複製到各專案的 `support/` 目錄。

- `config.js`：只設定各專案自己的返回首頁連結。
- `payments.js`：共用付款方式及付款圖片路徑。
- `assets/support.css` 與視覺素材：各專案可自行調整，作為頁面之間唯一的識別差異。
- `TEMPLATE-VERSION`：記錄該專案使用的模板版本。

各專案的支持頁標題、說明及頁尾文案保持一致，不顯示專案名稱；專案之間只透過視覺設計區分。各專案應保留自己的完整 `/support/` 副本，不在執行時向本 Repository 載入資源。


## 安全與設計原則

- 自願支持，不將付款設為使用專案功能的條件。
- 不顯示收款人名稱或帳號。
- 不包含後端、資料庫、付款 API、分析、追蹤或第三方字型。
- PayPal 收款網址維持已確認的固定 HTTPS 網址。
- 不重繪、不裁切、不重新生成原始 QR 圖片。
- 停用或資料不完整的付款方式不得顯示。

