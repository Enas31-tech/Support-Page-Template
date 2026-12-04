# 將共用模板整合到專案

## 原則

- 每個專案保留自己的 `/support/` 完整副本。
- 不從模板 Repository 載入 runtime 資源；專案頁面不依賴模板 Repository 在線。
- 每個專案可有不同的專案名稱、付款方式、QR 圖片及文案。
- 更新時由維護者將指定版本複製到專案分支，保留專案自己的 `config.js` 與付款素材。

## 專案目錄

將 `template/` 內的內容複製到專案的 `support/`：

```text
support/
├── index.html
├── config.js
└── assets/
    ├── support.css
    └── support.js
```

專案可在 `support/assets/` 另外建立 `qr/` 放置已核實的 QR 圖片。

## 設定付款方式

編輯 `support/config.js` 的 `methods`：

- `enabled` 必須明確設為 `true`。
- 必須提供 `name` 與可公開顯示的 `recipient`。
- `type: "link"` 必須提供 HTTPS `url`。
- `type: "qr"` 必須提供位於 support 目錄內的真實圖片路徑。
- 不完整、停用、非 HTTPS 外部連結或無效圖片路徑不會顯示。
- 不可製作、替換或推測 QR 圖片、收款人或付款網址。

## 更新共用模板

1. 記錄目前專案使用的模板 Tag。
2. 比較新版本與專案內的 `support/assets/support.css`、`support/assets/support.js`、`support/index.html`。
3. 只更新共用模板管理的檔案；不要覆蓋專案專屬的 `config.js`、QR 圖片、收款人及付款 URL。
4. 在專案的 `support/TEMPLATE-VERSION` 記錄使用的版本 Tag。
5. 以開發分支提交並建立 PR；不得未經審查直接發布。

## 驗收

- 桌面與手機版版面正常。
- 鍵盤可操作，焦點樣式清楚。
- 停用或未填完整資料的方式不顯示。
- QR 圖片能開啟原圖；圖片載入失敗時不留下破圖。
- 外部付款連結只允許 HTTPS，並使用安全的新分頁屬性。
- 不含追蹤、分析、第三方字型、付款 API 或伺服器端功能。
- 確認付款資訊與 QR 的正確性由專案擁有者實際驗證。
