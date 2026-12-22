# Changelog

## 1.1.1

- Add a root entry that leads to the existing support page preview and a larger README preview button.
- Improve navigation, payment selector touch targets, text contrast and mobile wrapping; remove duplicate return navigation.
- Use the approved `銀行／掃碼轉帳` label. Keep payment configuration, original QR images, and PayPal checkout unchanged.

## 1.1.0

- Remove project names and project-specific copy from the shared support-page content and browser title.
- Standardize the support-page heading, introduction, and footer across projects.
- Limit project-specific configuration to the return-home URL.
- Define project-specific visual styling and artwork as the only differentiation between support pages.
- Keep payment methods, original QR images, PayPal checkout URL, and payment behavior unchanged.

## 1.0.9

- Remove bank/postal logos from payment selector labels and the selected payment panel to improve text clarity.
- Keep PayPal presentation, all payment names, supplied QR images, and payment links unchanged.

## 1.0.8

- Fix an invalid JavaScript line-break escape in the payment-panel renderer that prevented the payment selector from initializing.
- Restore payment method visibility and switching on mobile and desktop.

## 1.0.7

- Add locally rendered bank/postal brand marks to the payment selector and selected payment panel.
- Standardize the page heading and browser title to 「請我喝咖啡」 across projects.
- Keep PayPal copy, original checkout URL, and QR behavior unchanged.
- Keep the original QR image files and local-only asset architecture unchanged.

## 1.0.6

- Clarify that the three bank/postal QR codes can be scanned with any supported banking or payment app.
- Explain that visitors can switch the selector above to view another payment method.
- Refine the payment reminder to ask users to verify transaction details and recipient in their app.
- Keep all PayPal wording and checkout behavior unchanged.

## 1.0.5

- Replace the four-card grid with an interactive payment-method selector and one focused payment panel.
- Add keyboard-operable tabs and responsive QR presentation.
- Restore the original PayPal checkout button and exact payment URL alongside its supplied QR image.
- Keep the original QR images for the three bank/postal methods.
- Retain local assets, recipient-data minimization, and the no-backend/no-tracking architecture.

## 1.0.4

- Remove the visible loading placeholder from the initial page markup.
- Simplify the payment notice and remove the unwanted free-use statement.
- Redesign the responsive layout with a four-column desktop payment grid and consistent QR display frames.

## 1.0.3

- Validate project home navigation URLs separately from local QR image paths.
- Allow safe HTTP(S) project-home links while rejecting unsafe or protocol-relative URLs.

## 1.0.2

- Use the four uploaded original QR image filenames and paths under `template/assets/`.
- Verify all four image files are readable from the feature branch.
- Align the integration guide's directory tree with the actual uploaded filenames.
- Keep the support page independent of a `payment/` subdirectory.

## 1.0.1

- Display PayPal and the full names of the three confirmed banks/postal provider.
- Keep recipient names and account numbers off the support page.
- Hide a payment method if its local QR image fails to load.
- Keep QR image paths local to each project's support-page copy.

## 1.0.0

- Separate project identity settings from the shared payment configuration.
- Define one shared payment source for PayPal and the three confirmed bank QR methods.
- Keep complete, self-contained support-page copies in each project.
- Preserve responsive layout, keyboard focus styles, and reduced-motion support.
- Do not collect recipient names, account numbers, or payment data.
