# Fusion Taste Cloud Kitchen (Veg Only)
ಕನ್ನಡದ ಸ್ಥಳೀಯ ಗ್ರಾಹಕರಿಗಾಗಿ ಕನ್ನಡ-ಪ್ರಥಮ ವೆಬ್‌ಸೈಟ್.
Kannada-first vegetarian morning tiffin website with a client-side cart, editable prices and WhatsApp order requests.

## Run
Serve the directory using `python3 -m http.server 8000`, then open http://localhost:8000.
Opening index.html directly also works using the built-in default menu, but the separate published menu.json requires HTTP.
No build step or backend is required for the static preview.

## Menu
Puri, Idli, Pohe (Avalakki), Uppittu, Shira, Rice Bath — ₹50 per full plate initially.
The earlier Upwas dishes have been replaced by this requested morning menu. The original poster image remains in the source assets for reference only.

## Admin menu editor
1. Open **ನಿರ್ವಾಹಕರ ತಿಂಡಿ ನಿರ್ವಹಣೆ** in the footer.
2. Add a new vegetarian item with its price and optional description.
3. Choose **ತಿದ್ದುಪಡಿ** beside an item to update its name, price or description.
4. The customer menu and cart subtotal update immediately in this browser.
5. Select **menu.json ರಫ್ತು ಮಾಡಿ** and replace menu.json in the website repository, then publish the new commit for customers.

This is a browser-local preview editor, **not a secure admin login or a shared database**. A visitor's local changes never change the published menu; all published prices are controlled by the repository owner. Clear local changes with **ಪ್ರಕಟಿತ ಪಟ್ಟಿಯನ್ನು ಬಳಸಿ**. A production admin login with real-time shared changes requires authenticated backend storage.

## Orders
The menu shows full-plate prices and calculated food subtotals. Customers choose quantities and send a pre-filled WhatsApp order request to +91 88672 56096 (existing number retained). The kitchen confirms availability, price, delivery charges and fulfilment separately.

## Deploy
GitHub Pages: place the files at the root of the repository, select main branch and root folder under Pages settings. All paths are relative. When modifying menu.json, republish via a commit.

## Test
Run `node test.js` for the menu, price editing, cart and WhatsApp message tests. No order is sent.

## Before public launch
Confirm the phone number, service area, business details, opening hours, and published prices.

## Version archives
- `cloud-kitchen-management.zip`: development backend starter.
- `fusion-taste-cloud-kitchen-preview.zip`: original website preview.
- `fusion-taste-cloud-kitchen-v2.zip`: exact Version 2 release archive.

The active website source is at repository root. The reference poster is stored alongside it to simplify deployment.

## Kannada / English
Kannada is the default. Customers can switch to English (and back to ಕನ್ನಡ) in the header; their preference and cart are preserved in browser storage. Menu, checkout, WhatsApp order text and menu administration are translated. Add Kannada and English item names and descriptions in the admin preview; the same price applies to both languages. Missing English item translations fall back to the Kannada entry. Export the bilingual menu.json and publish to make admin changes visible to all customers.

## Menu photographs
The six original menu items have local optimized JPEG assets. These are AI-generated illustrative food photos, not photographs of the kitchen's actual portions. New items have no photo until an asset and its association are added. The website displays a bilingual illustrative-photo notice.

## Full-day menu
The 23 entries are six breakfasts, three lunch meals, six evening snacks, five explicit combo choices and three dinner meals. Lunch and dinner share photos but have distinct order IDs; price and serving unit are shown in both languages and in the WhatsApp cart. Category accent colors distinguish each section. Monthly breakfast, lunch and dinner subscriptions are advertised with free home delivery. The subscription panel includes a WhatsApp enquiry and click-to-call number; pricing, schedule and service area remain to be confirmed. All new dish photos are illustrative AI-generated images, not exact portions or photographs of actual kitchen products. The admin preview now supports category/serving unit selection. Existing preview edits migrate with newly added menu items.



## Premium redesign
Deep chilli red, mustard, cream and white: original Fusion Taste brand mark, mobile-first bilingual menu, local licensed Poppins Bold/Inter and Noto Sans Kannada, search in both languages, category filters and featured dishes. Kitchen Picks become Best Sellers only when the owner explicitly marks verified items in the browser-local admin editor and publishes the exported menu. Today's Special is an editorial selection of existing items; no discounts or popularity claims have been created. Price display uses the locally available Poppins Bold font in place of a separate Semibold weight. Checkout includes a required validated mobile number, unchanged delivery handling and calculated food subtotal; availability, delivery costs and final payable amount remain subject to kitchen confirmation. All 23 published menu items, prices, images, business contact and monthly subscription terms were retained. Run `node test.js` for regression checks.
