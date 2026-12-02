# Kenwood December 3D landing page (Shopify)

A full-screen 3D landing page for the December offer. It uses its own layout, so the theme's regular header and footer are not shown on this page. Products, prices, cart and newsletter come from the store itself.

## Files

| File | Goes in theme folder |
|---|---|
| `layout/kenwood-landing.liquid` | `layout/` |
| `sections/kenwood-december.liquid` | `sections/` |
| `templates/page.dhjetor.json` | `templates/` |
| `assets/kenwood-december.css` | `assets/` |
| `assets/kenwood-december.js` | `assets/` |

## Install

1. **Duplicate the live theme first.** In Online Store → Themes → ⋯ → Duplicate. Work on the copy.
2. On the copy, open ⋯ → **Edit code**. For each file in the table, use "Add a new file" in the matching folder, name it exactly as above, and paste the contents.
3. **Products:** create a collection, e.g. "Ofertat e Dhjetorit", and add the offer products. For each product, set **Price** to the December price and **Compare-at price** to the old price. That is what shows the strikethrough price, the −% badge, the savings bars and the "Kurseni" amount.
4. **Page:** Online Store → Pages → Add page. Title e.g. "Ofertat e Dhjetorit". Under **Theme template** choose `dhjetor`. Save.
5. **Customize:** open the page in the theme editor. In the "Kenwood Dhjetor 3D" section:
   - choose the collection under **Koleksioni i ofertave**
   - choose **Robot Chef XL** under **Produkti kryesor**
   - check the end date (**Data e mbarimit**, format `2026-12-31T23:59:59+01:00`); the countdown hides itself after this time
   - edit any heading or text; the six categories are blocks you can edit, link or reorder
6. Preview the duplicated theme, then publish it (or copy the same files into the live theme).
7. Link to the page from the main menu, banners or ads: `/pages/<page-handle>`.

## What works

- **Add to cart** uses Shopify's cart API and updates the cart count and total in the header. The header button opens `/cart`.
- **Sold-out** variants show a disabled "Mbaroi" button.
- **Product images** come from each product's featured image. Products without an image get a drawn appliance icon.
- **Newsletter** is Shopify's customer form. Sign-ups appear under Customers with the tags `newsletter, dhjetor` (email marketing consent on).
- **Wishlist hearts** are remembered in the visitor's browser only.
- The 3D scene loads three.js from cdnjs and jsdelivr.

## Before going live

- Test on a phone; the 3D scene is heavier than a normal page.
- Check that collection prices match the offer, and that the hero line "Deri në −42%" still matches the biggest discount.
- Have someone review the Albanian copy.
