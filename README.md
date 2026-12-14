# Threadwork

The AU Baby hand-embroidery studio as a drop-in script.

**v157 review branch** · [Changes, examples, checks and release notes](REVIEW.md). The examples below use a local copy of this branch with its bundled assets. Keep the existing storefront script in place during review.

## Lab page (inline)

```html
<div id="threadwork" data-mode="lab"></div>
<script src="./threadwork-157.js" defer></script>
```

## Product page (modal)

In the AU Baby theme every product template renders `{% render 'threadwork-mount', product: product %}` from a liquid block placed before the buy buttons. The snippet (`theme/snippets/threadwork-mount.liquid`) holds the title table (Sawa 20 letters, Popcorn baby + Adult Popcorn 3, Little Love + Cashmere Cloud gift sets 20, Kid + Adult beanies 20), renders the trigger button, `<div id="threadwork-summary">`, the mount and the script tag. Elsewhere, the mount looks like:

```html
<button data-threadwork-open hidden>🧵 Add Hand Embroidery</button>
<div id="threadwork-summary"></div>
<div id="threadwork" data-mode="product" data-line="beanie" data-max="20" data-product="{{ product.handle }}" data-blanket="{{ product.title | split: ' - ' | last }}" data-variant="{{ product.selected_or_first_available_variant.id }}" data-title="{{ product.title | escape }}" data-url="{{ product.url | absolute_url }}"></div>
<script src="./threadwork-157.js" defer></script>
```

In product mode the studio is a modal over a dimmed page. Any element with `data-threadwork-open` opens it; the X, Escape, or a click on the dim area closes it. Add `data-open` to the div to start open. `window.Threadwork` exposes `{mode, product, root, open(), close()}`.

The default **Save embroidery** flow captures the preview and starts an upload. The summary card lets a shopper modify or remove the design. Add to cart confirms the image upload, submits the product and embroidery fee together and checks the refreshed cart before offering checkout. A plain item has no fee. See [the review notes](REVIEW.md) for recovery behavior and test cases.

- `data-mode` says who is looking: `lab` (default) or `product`. A third value, `studio`, is the design view with the Advanced switch; the store never uses it.
- `data-product` is the product handle in product mode.
- `data-variant`, `data-title`, `data-url` provide the merchandise variant, title and canonical URL. When present, the current product form selection takes priority.
- `data-flow` picks how the modal ends: `save` (default: Save embroidery → summary card → one Add to cart), `direct` (Add to Cart inside the modal, no card), or `ab` (each browser is assigned one at random and keeps it). The bucket is written to the embroidery line as a hidden `_flow` property, so orders can be counted per flow in Shopify. `?threadwork_flow=save|direct` on any product URL overrides it for testing. The script also fires `threadwork:open`, `threadwork:saved` and `threadwork:added` window events (and `dataLayer` pushes when a dataLayer exists) with the flow and product.
- `data-line` names the product line (`sawa`, `popcorn`, `cashmere` or `beanie`) and picks that line's knit backgrounds; fabrics in the studio are tagged with their line so same-named colours never cross over. A line with no fabrics of its own falls back to the same-named fabric of another line.
- `data-max` is the letter cap (default 20; Popcorn is 3). Below 4 the field is labelled "Embroidery initials".
- `data-blanket` is the product's blanket colour in product mode: Pink Quartz, Henna, Moon Stone, Sky Blue or Citron (case and spacing don't matter). The blanket row is hidden there; without the flag the default blanket is used.

The studio renders inside a shadow root, so the store's CSS and the studio's never touch. Built from the studio source by `node build-embed.mjs`; keep the build source and versioned output together.
