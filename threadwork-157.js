/* Threadwork embroidery studio — built from dist/index.html by build-embed.mjs. Do not edit by hand. */
(()=>{'use strict';
const SCRIPT=document.currentScript;
const ASSETS=new URL('./assets/',SCRIPT&&SCRIPT.src||location.href).href;
const FONTS="@font-face{font-family:'Sofia Pro';src:url('./assets/Sofia-Pro-Regular.woff2') format('woff2');font-display:swap}\n    @font-face{font-family:'Gopher Bold';src:url('./assets/Gopher-Bold.woff2') format('woff2');font-display:swap}\n    @font-face{font-family:Pacifico;src:url('./assets/Pacifico-Regular.ttf') format('truetype');font-display:block}\n    @font-face{font-family:Damion;src:url('./assets/Damion-Regular.ttf') format('truetype');font-display:block}\n    @font-face{font-family:'Petit Formal Script';src:url('./assets/PetitFormalScript-Regular.ttf') format('truetype');font-display:block}\n    @font-face{font-family:Sacramento;src:url('./assets/Sacramento-Regular.ttf') format('truetype');font-display:block}\n    @font-face{font-family:'Boucherie Cursive';src:url('./assets/Boucherie-Cursive.ttf') format('truetype');font-display:block}\n    @font-face{font-family:'Espiritu Script';src:url('./assets/Espiritu-Script.otf') format('opentype');font-display:block}";
const CSS="\n    /* The AU Baby store's own UI faces (Sofia Pro, Gopher), copied from its theme; licensed to the store, not open source. */\n    :host{--ink:#293d35;--muted:#80877d;--paper:#f5f3ed;--border:#dddcd3;--accent:#395c4b}\n    *{box-sizing:border-box}:host{display:block;margin:0;background:var(--paper);color:var(--ink);font:14px/1.5 'Sofia Pro',Helvetica,Arial,sans-serif}button,input{font:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible,a:focus-visible{outline:2px solid #476a55;outline-offset:5px}button{color:inherit}svg{display:block}button svg{pointer-events:none}\n    .shell{max-width:1500px;margin:auto;padding:28px 52px 20px}.shell:not([data-mode=studio]) .corner{display:none}.card{position:relative}.close-modal{display:none;position:absolute;top:-11px;right:-11px;width:34px;height:34px;border-radius:50%;border:1px solid #8f8c82;background:#fffdf8;box-shadow:0 3px 10px #1b1a1830;color:var(--ink);font-size:0;line-height:0;place-items:center;padding:0;transition:transform .18s ease}.close-modal svg{display:block}.close-modal:hover{transform:scale(1.08)}.shell[data-mode=product]{position:fixed;inset:0;z-index:2147483647;max-width:none;margin:0;padding:24px 52px;background:#2b2a289e;display:flex;align-items:flex-start;overflow:auto}.shell[data-mode=product][hidden]{display:none}.shell[data-mode=product][popover]{width:auto;height:auto;max-width:none;max-height:none;margin:0;border:0;color:inherit;inset:0}.shell[data-mode=product] .card{width:min(1396px,100%);margin:0 auto}.shell[data-mode=product] .studio{border-color:#8f8c82;box-shadow:0 24px 60px #1b1a1840}.shell[data-mode=product] .close-modal{display:grid}.shell[data-mode=product] #productGroup{display:none}.corner{display:flex;justify-content:flex-end;align-items:center;gap:9px;padding:14px 2px 0;color:#8d9584}header{height:102px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border)}.brand{display:flex;align-items:center;gap:10px;font-family:Georgia,serif;font-size:27px;letter-spacing:-1.1px}.brand svg{width:33px;height:33px}.topnote{font-size:10px;letter-spacing:2px;color:#657367;display:flex;align-items:center;gap:10px}.dot{display:inline-block;width:6px;height:6px;background:#69846b;border-radius:50%}\n    .intro{display:flex;align-items:flex-end;justify-content:space-between;padding:43px 0 30px}.eyebrow{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#788374}.intro h1{font:normal 44px/1.15 Georgia,serif;letter-spacing:-1.7px;margin:10px 0 10px}.intro p{color:#7b8178;margin:0;font-size:13px}.intro-right{text-align:right;font-size:11px;color:#8b8f85;padding-bottom:4px}.intro-right span{display:block;margin-top:5px;letter-spacing:1.3px;font-size:9px;text-transform:uppercase}\n    .studio{display:grid;grid-template-columns:minmax(0,1fr) 306px;border:1px solid var(--border);border-radius:9px;overflow:hidden;background:#faf9f5;box-shadow:0 12px 32px #24332605}.workspace{position:relative;background:#c8b0b1;min-width:0;overflow:hidden;display:flex;flex-direction:column}.canvaswrap{position:relative;aspect-ratio:1.38;overflow:hidden;touch-action:none;cursor:grab;flex:1;min-height:420px}.canvaswrap:active{cursor:grabbing}#scene{display:block;width:100%;height:100%;object-fit:cover}.scene-top{position:absolute;top:24px;left:25px;right:25px;display:flex;justify-content:space-between;align-items:center;pointer-events:none}.scene-tag{border:1px solid #ffffff60;border-radius:4px;background:#f7f2ec9c;backdrop-filter:blur(8px);padding:6px 10px;font-size:9px;letter-spacing:1.5px;color:#4c554b}.material-label{font:italic 14px Georgia,serif;color:#4b3d3e99}.preview-bottom{position:absolute;left:24px;bottom:22px;display:flex}.light{display:flex;gap:6px;font-size:10px;align-items:center;color:#473f4199}.light svg{width:14px;height:14px}.zoom{display:flex;align-items:center;border-radius:5px;background:#faf6f0db;border:1px solid #ffffff60;box-shadow:0 2px 8px #3325280b;overflow:hidden}.zoom button{width:31px;height:31px;border:0;background:none;font-size:18px;display:grid;place-items:center}.zoom output{font-size:10px;min-width:45px;text-align:center}.zoom .reset{border-left:1px solid #c6bcb350;margin-left:3px;font-size:14px}.zoom .reset:disabled{opacity:.3}.zoom button:hover{background:#fff9}.loading{position:absolute;inset:0;display:grid;place-items:center;background:#e6d7d3;z-index:5;color:#5e6a5e;font:italic 21px Georgia,serif;transition:opacity .3s}.loading.done{opacity:0;pointer-events:none}.caption{background:#f9f8f3;padding:17px 25px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--border);font-size:11px;color:#7c8378}.caption strong{color:#495a4b;font-weight:500}.caption svg{display:inline-block;width:12px;height:12px;vertical-align:-2px;margin-right:4px}.caption .small{font-size:9px;letter-spacing:1px}\n    aside{padding:26px 25px 23px;border-left:1px solid var(--border);display:flex;flex-direction:column}.panel-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:22px}.panel-head h2{font:normal 21px 'Gopher Bold',Georgia,serif;margin:0;white-space:nowrap;line-height:1.1}.panel-head span{font-size:9px;color:#8c9386;letter-spacing:1.1px}.label-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:9px}label,.control-title,.label-row label{font-size:13px;font-weight:500}.value{font-size:12px;color:#5a6358}.picked{justify-content:flex-start;gap:4px}.picked .control-title:after{content:':'}.text-field{background:#fffefa;border:1px solid #d5d8cc;border-radius:5px;display:flex;align-items:center;padding-right:12px}.text-field:focus-within{border-color:#637a62;box-shadow:0 0 0 2px #637a6210}.text-field input{width:100%;min-width:0;padding:10px 12px;color:var(--ink);background:none;border:0;font-size:16px;outline:none}.text-field span{font-size:9px;color:#9b9f94}.font-note{display:flex;justify-content:space-between;align-items:center;margin:10px 0 21px;font-size:10px;color:#8a9184}.font-note .script{font:16px Pacifico;color:#68735e}.group{margin-top:19px}.swatches{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}#threads{display:grid;width:100%;box-sizing:border-box;padding:0 5px;grid-template-columns:repeat(6,32px);justify-content:space-between;column-gap:0;row-gap:12px}#threads .swatch{width:32px;height:32px}.swatch{width:28px;height:28px;border-radius:50%;background:var(--swatch);border:1px solid #00000012;position:relative;padding:0;box-shadow:inset 0 1px 2px #ffffff50}.swatch[aria-pressed=true]:after{content:'';position:absolute;inset:-4px;border:1px solid #64715d;border-radius:50%}.swatch.pale{border-color:#00000030}.swatch{transition:transform .18s ease}.swatch:hover{transform:scale(1.1)}.fabric-swatch{border-radius:5px}.fabric-swatch[aria-pressed=true]:after{border-radius:8px}.section-note{margin:11px 0 0;color:#969b8e;font-size:10px}.range-block{margin-top:15px}input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:3px;margin:10px 0 8px;background:#dfe2d7;border-radius:3px;cursor:pointer;accent-color:#536d51}input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:11px;height:11px;background:#52694f;border-radius:50%;box-shadow:0 0 0 3px #faf9f5}.range-ends{display:flex;justify-content:space-between;font-size:9px;color:#a0a497}.toggle-row{display:flex;justify-content:space-between;align-items:center;margin-top:17px}.switch{width:29px;height:17px;border:0;border-radius:15px;padding:3px;background:#c3c9bc;display:flex;align-items:center}.switch[aria-checked=true]{background:#526b50}.switch:before{content:'';width:11px;height:11px;border-radius:50%;background:#fff;box-shadow:0 1px 2px #0002;transition:transform .15s}.switch[aria-checked=true]:before{transform:translateX(12px)}.price-note{order:99;margin:14px 0 0;font-size:11.5px;color:#222;white-space:nowrap;text-align:center}.price-note strong{font-weight:700}.download{margin-top:24px;width:100%;border:0;background:#aa7a73;color:#fff;border-radius:5px;height:62px;padding:0 20px;font:17px 'Gopher Bold',Georgia,serif;letter-spacing:1px;text-transform:uppercase;cursor:pointer}.download:hover{background:#a06f68}.under-button{text-align:center;font-size:9px;color:#999f91;margin:9px 0 0}\n    .presets{padding:24px 0;display:flex;align-items:center;justify-content:space-between;gap:20px}.preset-label{font-size:9px;letter-spacing:1.4px;white-space:nowrap;color:#8c9385}.preset-list{display:flex;gap:9px;flex:1}.preset{display:flex;align-items:center;gap:8px;font-size:11px;border:1px solid #dedfd5;border-radius:30px;background:transparent;padding:7px 13px}.preset:hover{background:#eceee4;border-color:#acb7a1}.mini{width:13px;height:13px;border-radius:50%;background:var(--fabric);position:relative}.mini:after{content:'';width:7px;height:2px;background:var(--thread);position:absolute;left:3px;top:5px;transform:rotate(-25deg)}.source{border:0;background:none;color:#8d9584;font-size:10px;padding:7px 0;text-decoration:underline;text-underline-offset:3px}.bottomline{padding:0 0 25px;display:flex;justify-content:space-between;font-size:9px;color:#a2a798;letter-spacing:.4px}.bottomline span:first-child{display:flex;gap:7px;align-items:center}.bottomline .dot{width:4px;height:4px;background:#a0ac94}.toast{position:fixed;bottom:24px;left:50%;transform:translate(-50%,20px);opacity:0;pointer-events:none;background:#293f30;color:#fff;padding:11px 18px;border-radius:6px;font-size:12px;transition:all .2s;z-index:9}.toast.show{opacity:1;transform:translate(-50%,0)}\n    .guide-button{border:0;background:none;padding:2px 0;color:#89927e;font-size:9px;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.guide-button[aria-pressed=true]{color:#344c39;font-weight:600}\n    .fontstyles{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:12px}.fontstyle{border:1px solid #d5d8cc;border-radius:7px;background:#fffefa;padding:9px 6px 8px;font-size:21px;line-height:1.1;color:#4c554b}.fontstyle:hover{border-color:#acb7a1}.fontstyle:disabled{opacity:.4;font:500 13px 'Sofia Pro',Helvetica,Arial,sans-serif;cursor:default}.fontstyle[aria-pressed=true]{border-color:#344c39;background:#eceee4;box-shadow:0 0 0 1px #344c39}\n    @media(min-width:1400px){.canvaswrap{aspect-ratio:1.48}}\n    @media(max-width:1000px){.shell{padding:22px 28px 16px}.studio{grid-template-columns:minmax(0,1fr) 280px}aside{padding:23px 21px}.intro h1{font-size:39px}.canvaswrap{min-height:500px}.preset-list{gap:6px}.preset{padding:7px 10px}.presets{gap:12px}}\n    @media(max-width:919px){.shell{padding:16px 18px 12px}header{height:77px}.topnote{font-size:8px;letter-spacing:1px}.brand{font-size:24px}.intro{padding:29px 0 23px}.intro h1{font-size:36px}.intro-right{display:none}.intro p{font-size:12px}.studio{grid-template-columns:1fr}.canvaswrap{min-height:0;aspect-ratio:1.72}#scene{object-position:50% 18%}.panel-head{display:none}.scene-top{left:17px;right:17px;top:17px}.material-label{font-size:12px}.preview-bottom{left:15px;bottom:auto;top:15px}.shell[data-mode=product]{padding:24px 20px}.close-modal{top:-13px;right:-13px}.caption{padding:13px 17px}.caption .small{font-size:8px}aside{border-left:0;border-top:1px solid var(--border);padding:24px}.price-note{font-size:12px}.panel-head{margin-bottom:18px}.font-note{margin-bottom:15px}.group{margin-top:18px}.swatches{gap:19px}.swatch{width:28px;height:28px}.presets{flex-wrap:wrap;padding:20px 0}.preset-label{width:100%}.preset-list{flex-wrap:wrap}.source{margin-left:auto}.bottomline{font-size:8px;gap:15px}.light{font-size:9px}.scene-tag{font-size:8px}}\n    /* Side by side, the panel sets the height of the card and the preview fills what is left. */\n    @media(min-width:920px){.canvaswrap{position:absolute;inset:0;aspect-ratio:auto;min-height:0}.shell[data-mode=product] #scene{object-position:50% 0}}\n    .tw-spin{display:inline-block;width:15px;height:15px;margin-left:5px;vertical-align:-2px;border-radius:50%;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;animation:tw-spin .8s linear infinite}@keyframes tw-spin{to{transform:rotate(360deg)}}\n    .price-note{display:grid;grid-template-rows:0fr;opacity:0;margin-top:0;transition:grid-template-rows .35s ease,opacity .3s ease,margin-top .35s ease}.price-note.show{grid-template-rows:1fr;opacity:1;margin-top:14px}.price-inner{overflow:hidden;min-height:0}.has-tip{position:relative;cursor:help;outline:none}.has-tip:focus-visible>:first-child{text-decoration:underline dotted;text-underline-offset:3px}.price-note:not(.show) .tip{display:none}.tip{position:absolute;left:50%;bottom:calc(100% + 10px);transform:translate(-50%,6px);width:max-content;max-width:min(250px,calc(100vw - 40px));padding:10px 13px;border-radius:7px;background:#9eae9c;border:1px solid #8a9a88;box-shadow:0 8px 24px #1b1a1826;color:#fffdf8;font-size:12.5px;line-height:1.45;text-align:left;white-space:normal;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .22s ease,transform .22s ease,visibility 0s linear .22s}.tip{z-index:3}.tip:after,.tip:before{content:\"\";position:absolute;top:100%;left:50%;border:7px solid transparent;transform:translateX(-50%)}.tip:before{border-top-color:#8a9a88}.tip:after{border-top-color:#9eae9c;margin-top:-1px}.tip.tip-below{bottom:auto;top:calc(100% + 8px);transform:translate(-50%,-6px);padding-top:12px;padding-bottom:12px}.tip.tip-below:after,.tip.tip-below:before{top:auto;bottom:100%;border-top-color:transparent}.tip.tip-below:before{border-bottom-color:#8a9a88}.tip.tip-below:after{border-bottom-color:#9eae9c;margin-top:0;margin-bottom:-1px}@media(min-width:920px){.tip{width:calc(100% + 16px);max-width:none;padding:12px 16px}.tip.tip-below{padding-top:13px;padding-bottom:13px}}.has-tip.tipped .tip{opacity:1;visibility:visible;transform:translate(-50%,0);transition:opacity .22s ease,transform .22s ease,visibility 0s}\n    /* The item picker, first in the panel (a product page already knows its item, and hides this).\n       The item's photo and name are one button that opens the menu of items; its colours follow, the size of the thread swatches. */\n    /* On the store's lab page the page itself carries the title (with the three steps), so the panel's own is left out there. */\n    .shell[data-mode=lab] .panel-head{display:none}\n    .pick{position:relative;margin:0 0 22px;line-height:1.45}\n    .pick-head{position:relative}\n    .pick-top{display:flex;align-items:center;gap:15px;width:100%;background:none;border:0;padding:0;font:inherit;line-height:inherit;color:inherit;text-align:left;cursor:pointer}\n    .pick-top:focus-visible{outline:2px solid #9eae9c;outline-offset:3px;border-radius:4px}\n    .pick-photo{flex:none;display:block;width:74px;height:92px;background:#f0ede5;border:1px solid #ddd8cb;border-radius:3px;padding:7px}\n    .pick-photo img{display:block;width:100%;height:100%;object-fit:contain}\n    .pick-id{display:block;min-width:0;padding-bottom:20px}\n    /* \"View Product Details\" sits in the room kept under the name (the padding above). It is a link of its own beside the menu button,\n       not inside it (a link cannot live in a button), so the script places it under the name. It opens the product page in a new tab,\n       with what has been typed, the font and the thread in the address, so the page shows the same embroidery (d). */\n    .pick-link{position:absolute;font-size:12px;line-height:16px;color:#5a6358;text-decoration:underline;text-underline-offset:2px;text-decoration-color:#b9beb4;cursor:pointer;white-space:nowrap}\n    .pick-link:hover,.pick-link:focus-visible{color:var(--ink,#293d35);text-decoration-color:currentColor;outline:none}\n    .pick-eyebrow{display:block;font-size:9.5px;letter-spacing:.17em;text-transform:uppercase;color:var(--muted)}\n    /* The caret takes no room of its own (its right margin cancels it) and sits in room the name keeps clear for it, so it always stays beside the name's last word. */\n    .pick-title{display:block;margin:4px 0;padding-right:17px;font:normal 17px/1.18 'Gopher Bold',Georgia,serif}\n    .pick-title svg{display:inline-block;width:10px;height:6px;margin:0 -17px 0 7px;vertical-align:.16em;color:#5a6358}\n    .pick-menu{position:absolute;z-index:6;top:calc(100% + 6px);left:-14px;right:-14px;background:#fffefb;border:1px solid var(--border);border-radius:9px;box-shadow:0 18px 40px #293d3521,0 2px 6px #293d350d;padding:6px;text-align:left}\n    /* Each row keeps its height, but its highlight stops 1px short top and bottom, so two highlighted rows next to each other show a 2px gap (d). */\n    .pick-row{display:flex;align-items:center;gap:12px;width:100%;padding:6px 9px;border:0;border-block:1px solid transparent;background:none;background-clip:padding-box;border-radius:6px;text-align:left;font:inherit;line-height:inherit;color:inherit;cursor:pointer}\n    /* The highlight is the photo tile's own colour, so the tile sits flush in a highlighted row (d). */\n    .pick-row:hover,.pick-row:focus-visible{background-color:#f0ede5;outline:none}\n    .pick-row[aria-checked=true]{background-color:#f0ede5}\n    .pick-row img{flex:none;width:38px;height:44px;background:#f0ede5;border-radius:4px;padding:3px;object-fit:contain}\n    .pick-row b{display:block;font-weight:400;font-size:14px}\n    .pick-row small{display:block;font-size:11.5px;color:var(--muted)}\n    .pick-row svg{margin-left:auto;flex:none;width:12px;height:9px;color:var(--accent);visibility:hidden}\n    .pick-row[aria-checked=true] svg{visibility:visible}\n    .pick-col{margin-top:16px;font-size:13px}\n    .pick-what{font-size:13px;font-weight:500}\n    .pick-what:after{content:':'}\n    .pick-cname{font-size:12px;color:#5a6358}\n    .pick-sw{display:flex;gap:10.4px;margin-top:9px}\n    .pick-sw .swatch{width:32px;height:32px;flex:none;border-radius:50%;box-shadow:none}\n    .pick-sw .swatch:not(.pale){border-color:#00000014}\n    .pick-sw .swatch[aria-pressed=true]{box-shadow:0 0 0 2px #faf9f5,0 0 0 3.2px var(--ink)}\n    .pick-sw .swatch[aria-pressed=true]:after{content:none}\n    /* \"Where did my name go?\": shown under the text box when choosing an initials-only item has shortened a longer name. */\n    .text-field{position:relative}\n    .gone{cursor:default}\n    .gone b{display:block;margin-bottom:3px;font:normal 14px/1.25 'Gopher Bold',Georgia,serif}\n    .gone em{font-style:normal}\n    .gone b:empty{display:none}\n    /* In the one-column layout the column may never be wider than the card. A plain 1fr grows to fit its widest content, which made\n       the studio load wider than a phone's screen and then jump to size. */\n    @media(max-width:919px){.studio{grid-template-columns:minmax(0,1fr)}.studio>*{min-width:0}}\n    /* The price line under the button keeps one height at every width (d): its type size still changes to fill the width, the line box does not. */\n    .shell:not([data-mode=product]) .price-inner{line-height:19px}\n    /* The nudge when Add to cart is pressed with nothing typed: the same small wiggle as the product pages' embroidery button, once. */\n    @keyframes tw-nudge{0%,100%{transform:none}20%{transform:rotate(-1.5deg) scale(1.015)}40%{transform:rotate(1.5deg) scale(1.015)}60%{transform:rotate(-.9deg) scale(1.008)}80%{transform:rotate(.45deg)}}\n    .text-field.nudge{animation:tw-nudge .6s ease-in-out}\n    @media(prefers-reduced-motion:reduce){.text-field.nudge{animation:none}}\n    /* On a phone the preview stays in view: it sticks to the top of the screen while the options scroll under it (not in the\n       product-page popup). The card clips instead of hiding its overflow, because a hidden overflow would trap the sticking inside the card.\n       --tw-sticky-top is for a page with its own bar pinned at the top; --tw-preview-h (set by script) keeps a box that is scrolled to from landing under the preview. */\n    @media(max-width:919px){\n      /* The card's outline is drawn by its two halves here, not by the card: the preview carries the rounded top and the sides,\n         the panel the sides and the rounded bottom. So when the preview is pinned it still shows the card's own top outline,\n         and nothing of the card is left above it. (The card's own border could not be hidden there: it showed above the corners.) */\n      .shell:not([data-mode=product]) .studio{overflow:visible;border:0;border-radius:0;background:none;box-shadow:none}\n      /* A rounded card of its own on all four corners, always (so nothing changes shape when it pins). The panel starts a little\n         behind it, so the panel's paper and side lines show around the card's bottom corners. */\n      .shell:not([data-mode=product]) .workspace{position:sticky;top:calc(var(--tw-sticky-top,0px) + 12px);z-index:7;overflow:hidden;background:#faf9f5;padding:0;border:1px solid var(--border);border-radius:9px}\n      .shell:not([data-mode=product]) .canvaswrap{border-radius:0}\n      .shell:not([data-mode=product]) aside{border:1px solid var(--border);border-top:0;border-radius:0 0 9px 9px;background:#faf9f5;margin-top:-10px;padding-top:30px}\n      /* Pinned (script adds .pinned once the panel has scrolled up behind the preview): no shadow, a hairline along the lower edge,\n         and two bands in the page's own colour above it, so the panel passing behind never shows in the gap or around the corners. */\n      /* Pinned, the bottom corners round off as well, and the panel carries on behind them (d). */\n      .shell:not([data-mode=product]) .preview-bottom{transition:opacity .25s ease}\n      .shell:not([data-mode=product]) .workspace.cropped .preview-bottom{opacity:0;pointer-events:none}\n      .shell:not([data-mode=product]) .workspace.pinned{border-bottom-color:var(--border);border-radius:9px;box-shadow:0 -13px 0 var(--tw-page-bg,var(--paper)),0 -26px 0 var(--tw-page-bg,var(--paper))}\n      .shell:not([data-mode=product]) aside :is(.pick,.text-field,.group,.label-row){scroll-margin-top:calc(var(--tw-preview-h,260px) + var(--tw-sticky-top,0px) + 26px)}\n    }\n    .text-field.told .gone{opacity:1;visibility:visible;transform:translate(-50%,0);transition:opacity .22s ease,transform .22s ease,visibility 0s}\n    /* One tip at a time: while it shows, the label row above keeps its own tip (which says much the same) to itself. */\n    .label-row.has-tip.hush .tip{opacity:0;visibility:hidden}\n  ";
const HTML="<div class=\"shell\">\n    <div class=\"card\"><main class=\"studio\">\n      <section class=\"workspace\" aria-label=\"Live embroidery preview\">\n        <div class=\"canvaswrap\" id=\"canvaswrap\">\n          <canvas id=\"scene\" width=\"1600\" height=\"1150\" role=\"img\" aria-label=\"Your text embroidered in chain stitches on knit\"></canvas>\n          <div class=\"preview-bottom\"><div class=\"zoom\" aria-label=\"Preview zoom\"><button id=\"zoomOut\" title=\"Zoom out\" aria-label=\"Zoom out\">−</button><output id=\"zoomReadout\">100%</output><button id=\"zoomIn\" title=\"Zoom in\" aria-label=\"Zoom in\">+</button><button id=\"resetView\" class=\"reset\" title=\"Reset view\" aria-label=\"Reset view\">↺</button></div></div>\n          <div class=\"loading\" id=\"loading\">Threading the needle…</div>\n        </div>\n      </section>\n      <aside aria-label=\"Embroidery settings\">\n        <div class=\"panel-head\"><h2>Add Hand Embroidery</h2></div>\n        <div class=\"pick\" id=\"productGroup\">\n          <div class=\"pick-head\"><button class=\"pick-top\" id=\"productButton\" type=\"button\" aria-haspopup=\"menu\" aria-expanded=\"false\" aria-controls=\"productMenu\"><span class=\"pick-photo\"><img id=\"productPhoto\" alt=\"\"></span><span class=\"pick-id\"><span class=\"pick-eyebrow\">Embroidering</span><span class=\"pick-title\"><span id=\"productName\">The Sawa Blanket</span><svg viewBox=\"0 0 10 6\" aria-hidden=\"true\"><path d=\"M1 1l4 4 4-4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/></svg></span></span></button><a class=\"pick-link\" id=\"productLink\" target=\"_blank\" rel=\"noopener\" hidden>View Product Details</a><div class=\"pick-menu\" id=\"productMenu\" role=\"menu\" aria-label=\"Item to embroider\" hidden></div></div>\n          <div class=\"pick-col\"><span class=\"pick-what\" id=\"fabricLabel\">Blanket color</span> <span class=\"pick-cname\" id=\"fabricName\">Pink Quartz</span></div>\n          <div class=\"pick-sw\" id=\"fabrics\" role=\"group\" aria-labelledby=\"fabricLabel\"></div>\n        </div>\n        <div class=\"label-row has-tip\" tabindex=\"0\" aria-describedby=\"lengthTip\"><label for=\"name\">Embroidery text</label><span class=\"value\">Up to 20 characters</span><span class=\"tip tip-below\" id=\"lengthTip\" role=\"tooltip\">Each letter will add <strong class=\"per-letter\">$10</strong> to your order. Embroidery is lovingly done by hand at our headquarters in Portland, Oregon.</span></div>\n        <div class=\"text-field\"><input id=\"name\" value=\"\" autocomplete=\"off\" spellcheck=\"false\"><span id=\"charCount\">0/20</span><div class=\"tip tip-below gone\" id=\"goneTip\" role=\"status\"><b>Where did my name go?</b><em id=\"goneWhy\"></em></div></div>\n        <div class=\"group\" style=\"margin-top:18px\"><div class=\"label-row picked\"><span class=\"control-title\" id=\"fontLabel\">Font style</span><span class=\"value\" id=\"fontName\">Petit</span></div><div class=\"fontstyles\" id=\"fontstyles\" role=\"group\" aria-labelledby=\"fontLabel\"></div></div>\n        <div class=\"group\"><div class=\"label-row picked\"><span class=\"control-title\" id=\"threadLabel\">Thread color</span><span class=\"value\" id=\"threadName\">Pearl</span></div><div class=\"swatches\" id=\"threads\" role=\"group\" aria-labelledby=\"threadLabel\"></div></div>\n        <!-- Tuning controls for testing; hidden until Advanced is switched on. -->\n        <div class=\"group\" id=\"advancedPanel\" hidden>\n          <div class=\"font-note\" style=\"margin:0\"><span>Lettering</span><button id=\"fontGuide\" class=\"guide-button\" aria-pressed=\"false\" aria-label=\"Show font guide\">Font guide</button><span class=\"script\" id=\"fontScript\">Petit</span></div>\n          <div class=\"range-block\"><div class=\"label-row\"><label for=\"weight\">Thread weight</label><output class=\"value\" id=\"weightValue\">Delicate</output></div><input id=\"weight\" type=\"range\" min=\"2.5\" max=\"7.5\" step=\".25\" value=\"5\"><div class=\"range-ends\"><span>Fine</span><span>Full</span></div></div>\n          <div class=\"range-block\"><div class=\"label-row\"><label for=\"length\">Stitch length</label><output class=\"value\" id=\"lengthValue\">2.5 mm</output></div><input id=\"length\" type=\"range\" min=\"7\" max=\"18\" step=\".5\" value=\"10\"><div class=\"range-ends\"><span>Close-knit</span><span>Relaxed</span></div></div>\n        </div>\n        <p class=\"price-note has-tip\" tabindex=\"0\" aria-describedby=\"priceTip\"><span class=\"price-inner\">This embroidery will add <strong id=\"price\">$0.00</strong> to your order.</span><span class=\"tip\" id=\"priceTip\" role=\"tooltip\">Each letter will add <strong class=\"per-letter\">$10</strong> to your order. Embroidery is lovingly done by hand at our headquarters in Portland, Oregon.</span></p>\n        <button class=\"download\" id=\"download\">Add to Cart</button>\n      </aside>\n    </main><button class=\"close-modal\" id=\"closeModal\" title=\"Close\" aria-label=\"Close\"><svg width=\"14\" height=\"14\" viewBox=\"0 0 14 14\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M2 2L12 12M12 2L2 12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg></button></div>\n    <div class=\"corner\"><button class=\"guide-button\" id=\"previewModal\" style=\"margin-right:auto\">Preview modal</button><span class=\"control-title\" id=\"advancedLabel\">Advanced</span><button class=\"switch\" id=\"advanced\" role=\"switch\" aria-checked=\"false\" aria-labelledby=\"advancedLabel\"></button></div>\n    <div class=\"toast\" id=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n  </div>";
const start=()=>{
const MOUNT=document.getElementById('threadwork')||document.querySelector('[data-threadwork]');
if(!MOUNT||MOUNT.shadowRoot)return;
// A modal must escape the theme's wrappers: a transformed or filtered ancestor would trap position:fixed inside it.
if(MOUNT.dataset.mode==='product'&&MOUNT.parentElement!==document.body)document.body.append(MOUNT);
if(!document.getElementById('threadwork-fonts')){const s=document.createElement('style');s.id='threadwork-fonts';s.textContent=FONTS.replaceAll('./assets/',ASSETS);document.head.append(s);}
const SHADOW=MOUNT.attachShadow({mode:'open'});
SHADOW.innerHTML='<style>'+CSS+'</style>'+HTML;
// All cloth, stitches, strand twists and fibers are drawn at runtime.
    // The original fixed-size stitch renderer is unchanged. Explicit Pacifico
    // pen paths resolve overlapping lowercase strokes; native ink guides the
    // joins. Every pen path is then recentered on the word's rasterized ink.
    // Stitch width and loop dimensions stay independent of letter width.
    // Who is looking at the page. `embed.mode` is one of:
    //   studio  — this standalone page and the Claude artifact (design work; shows the Advanced switch)
    //   lab     — the store's embroidery lab page
    //   product — a store product page; `embed.product` is then the product handle, `embed.line` the product
    //             line ('sawa', 'popcorn', 'cashmere', 'beanie'; a line with no fabric of that name borrows the same-named fabric of another line) and `embed.blanket` the colour name ("Moon Stone", "moon-stone"…);
    //             the blanket row is hidden there. Which products get the button is decided in the Liquid block.
    // Standalone it is studio, overridable with ?mode=&product= for testing; the embed build replaces
    // these lines with the mount element's data-mode / data-product and its shadow root (default lab).
    const MODES=['studio','lab','product'];
    const embed={mode:MODES.includes(MOUNT.dataset.mode)?MOUNT.dataset.mode:'lab',product:MOUNT.dataset.product||'',blanket:MOUNT.dataset.blanket||'',line:MOUNT.dataset.line||'',price:MOUNT.dataset.price||'',flow:MOUNT.dataset.flow||'',variant:MOUNT.dataset.variant||'',title:MOUNT.dataset.title||'',url:MOUNT.dataset.url||'',max:MOUNT.dataset.max||'',open:MOUNT.hasAttribute('data-open')};
    const root=SHADOW;
    const $ = id => root.getElementById(id);
    root.querySelector('.shell').dataset.mode=embed.mode;
    // Which flow this shopper gets: 'save' (Save embroidery → card → Add to cart) or 'direct' (Add to Cart in the modal).
    // 'ab' assigns one at random per browser and remembers it; ?threadwork_flow=save|direct overrides for testing.
    // The choice is stamped on the embroidery line as _flow so orders can be counted per bucket.
    const FLOW=(()=>{let f=new URLSearchParams(location.search).get('threadwork_flow')||embed.flow||'save';if(f==='ab'){try{f=localStorage.getItem('threadwork-flow');if(f!=='save'&&f!=='direct'){f=Math.random()<.5?'save':'direct';localStorage.setItem('threadwork-flow',f);}}catch(e){f='save';}}f=f==='direct'?'direct':'save';if(f==='save'&&embed.mode==='product'&&!document.getElementById('threadwork-summary'))f='direct';return f;})();
    const announce=(name,detail)=>{try{window.dispatchEvent(new CustomEvent('threadwork:'+name,{detail:Object.assign({flow:FLOW,product:embed.product},detail||{})}));if(Array.isArray(window.dataLayer))window.dataLayer.push(Object.assign({event:'threadwork_'+name,threadwork_flow:FLOW,threadwork_product:embed.product},detail||{}));}catch(e){}};
    const money=n=>'$'+n.toFixed(2);
    let saved=null,saving=false,added=null,submitting=false,reviewRequired=false;
    function submissionBusy(){return submitting;}
    const urlRestore={cancelled:false,openWhenReady:false};
  const syncQuiet=async()=>{const t=document.querySelector('[data-threadwork-open]');if(!t||!canSell())return;try{const c=await (await fetch('/cart.js',{credentials:'same-origin'})).json();const has=(c.items||[]).some(i=>/(Sawa|Popcorn) Blanket|Little Love Blanket|Cashmere Cloud (Baby Blanket )?Gift Set|Kid Beanie|Adult Beanie/i.test(i.product_title||'')||/Custom Hand Embroidery/i.test(i.product_title||''));if(has)t.dataset.quiet='1';else delete t.dataset.quiet;}catch(e){}};
  document.addEventListener('theme:cart:updated',()=>syncQuiet());
    // The drawer can close before (or after) a cart update event. Only the
    // most recent read for the same confirmed design may change the card.
    let cartRead=0;
    async function checkAdded(){
      if(!added||submitting)return;
      const item=added,read=++cartRead;
      const status=await cartStatus(item).catch(()=>'unknown');
      if(read!==cartRead||item!==added||submitting)return;
      if(status==='removed'){added=null;saved=item.restore;renderSummary();}
      else if(status!=='paired')requireReview('Please check that your item and embroidery details are together before checkout.');
    }
  window.addEventListener('theme:cart:updated',checkAdded);
  document.addEventListener('click',e=>{if(added&&e.target&&e.target.closest&&e.target.closest('.drawer--instance'))[700,1800,3500].forEach(ms=>setTimeout(checkAdded,ms));},true);
    // The twelve thread colours offered on the store.
    const threads = [
      // Rainbow order (D, 2026-11-03): white, cream, then pink → red → ochre → yellow → jade → teal → ice → navy → purple, grey last.
      { name:'White', hex:'#ffffff' }, { name:'Cream', hex:'#fafaeb', yarn:'#e9dfc0' },
      { name:'Baby Pink', hex:'#edbbd3' }, { name:'Red', hex:'#c11c1c', yarn:'#9c2a2c' },
      { name:'Ochre', hex:'#b06800' }, { name:'Yellow', hex:'#e9e194' },
      { name:'Jade', hex:'#a7d9b2', yarn:'#a7cca9' }, { name:'Teal', hex:'#40b0d0' },
      { name:'Ice', hex:'#c9e5f5', yarn:'#b2d0dd' }, { name:'Navy', hex:'#27497e' },
      { name:'Purple', hex:'#c0baec' }, { name:'Grey', hex:'#acbbba' }
    ];
    // The store's own swatch colour for each dye: one flat colour per dye name, shared across the product lines
    // (the same table as the theme's snippets/custom-styles.liquid, ".swatch-image[data-value=…]"; change both
    // together). The studio's item colour buttons show these, so a shopper sees the same swatch for a colour on the
    // product page and here. A fabric's own `hex` is the knit's measured colour and still drives the cloth itself.
    const STORE_SWATCH = { 'Pink Quartz':'#f5aab9', 'Henna':'#d1a180', 'Moon Stone':'#aba8a7', 'Sky Blue':'#8da6c7', 'Citron':'#ddd78f',
      'Cream':'#dad1c1', 'Butter Cream':'#edd7c6', 'Cloud':'#e0d8cf', 'Hydrangea':'#b9cfdf', 'Lavande':'#d7bada', 'Peony':'#ecc2c4',
      'Charcoal':'#4b4b54', 'Chocolate':'#552b20', 'Cobalt':'#263074', 'Pink Haze':'#ce7980' };
    const fabrics = [
      // Every blanket is a cleaned-up knit image: `hex` is the average colour of the original photo. (The swatch buttons use STORE_SWATCH above.)
      // `scale` sets the stitch size on the cloth; Pink Quartz (1254px, ~28 stitches across) is the reference look.
      // With `texture` the cloth is that cleaned-up knit image (optionally `crop:[x,y,w,h]` as fractions of the photo first), shadows lifted (`lift`, default .28; negative deepens them), colour-matched
      // to `hex` (greyed first when `neutral`) and repeated at `scale`;
      // without one the cloth is drawn as seed stitch.
      { name:'Pink Quartz', hex:'#f5aab9', texture:ASSETS+'fabrics/pink-quartz.webp', scale:.425, line:'sawa' }, { name:'Henna', hex:'#d1a180', texture:ASSETS+'fabrics/henna.webp', scale:.425, line:'sawa' },
      { name:'Moon Stone', hex:'#aba8a7', texture:ASSETS+'fabrics/pink-quartz.webp', neutral:true, lift:-.35, marl:.2, scale:.425, line:'sawa' }, { name:'Sky Blue', hex:'#8da6c7', texture:ASSETS+'fabrics/sky-blue.webp', scale:.425, line:'sawa' },
      { name:'Citron', hex:'#ded693', texture:ASSETS+'fabrics/citron.webp', scale:.425, line:'sawa' },
      // Popcorn (baby + adult). Moon Stone has no photo yet and falls back to the Sawa knit by name.
      { name:'Pink Quartz', hex:'#e9a8b2', texture:ASSETS+'fabrics/popcorn-pink-quartz.webp', lift:0, pure:true, scale:.55, line:'popcorn' }, { name:'Henna', hex:'#c69778', texture:ASSETS+'fabrics/popcorn-henna.webp', lift:0, pure:true, scale:.55, line:'popcorn' },
      { name:'Sky Blue', hex:'#90a2bb', texture:ASSETS+'fabrics/popcorn-sky-blue.webp', lift:0, pure:true, scale:.55, line:'popcorn' }, { name:'Citron', hex:'#e7df96', texture:ASSETS+'fabrics/popcorn-citron.webp', lift:0, pure:true, scale:.55, line:'popcorn' },
      { name:'Cream', hex:'#cec7b5', texture:ASSETS+'fabrics/popcorn-cream.webp', lift:0, pure:true, scale:.55, line:'popcorn' }, { name:'Moon Stone', hex:'#aba8a7', aka:['Moonstone'], texture:ASSETS+'fabrics/popcorn-knit.webp', neutral:true, lift:-.35, marl:.2, scale:.45, line:'popcorn' },
      // Little Love cashmere + the Cashmere Cloud gift sets (same knit). 'Peony Pink' is the gift set's name for Peony.
      { name:'Butter Cream', hex:'#c1aea3', texture:ASSETS+'fabrics/littlelove-butter-cream.webp', pure:true, lift:0, sharpen:.7, lane:{pitch:208.333,centre:104.167}, scale:1, line:'cashmere' }, { name:'Cloud', hex:'#c9c0b6', texture:ASSETS+'fabrics/littlelove-cloud.webp', pure:true, lift:0, sharpen:.7, lane:{pitch:208.333,centre:104.167}, scale:1, line:'cashmere' },
      { name:'Hydrangea', hex:'#aebcc7', texture:ASSETS+'fabrics/littlelove-hydrangea.webp', pure:true, lift:0, sharpen:.7, lane:{pitch:208.333,centre:104.167}, scale:1, line:'cashmere' }, { name:'Lavande', hex:'#d5b9d9', texture:ASSETS+'fabrics/littlelove-lavande.webp', pure:true, lift:0, sharpen:.7, lane:{pitch:208.333,centre:104.167}, scale:1, line:'cashmere' },
      { name:'Peony', aka:['Peony Pink'], hex:'#d1b6b2', texture:ASSETS+'fabrics/littlelove-peony.webp', pure:true, lift:0, sharpen:.7, lane:{pitch:208.333,centre:104.167}, scale:1, line:'cashmere' },
      // Kid + Adult beanies (rib photos, placeholder). `turn` draws the photo rotated 180 degrees: as shot, the rib knit read upside down.
            { name:'Charcoal', hex:'#29282e', texture:ASSETS+'fabrics/beanie-charcoal-knit.webp', whole:true, turn:true, wash:false, lift:.05, marl:.34, fleck:{density:.008,len:18,width:4,gain:50,lean:4,soft:2,rib:1.3}, scale:.5, line:'beanie' },
      { name:'Cobalt', hex:'#1c2f8a', texture:ASSETS+'fabrics/beanie-cobalt-knit.webp', whole:true, turn:true, wash:false, lift:0, deep:1.3, veil:0, fibre:.4, scale:.5, line:'beanie' }, { name:'Lavande', hex:'#b9a2cf', texture:ASSETS+'fabrics/beanie-lavande-knit.webp', whole:true, turn:true, scale:.5, line:'beanie' },
      { name:'Pink Haze', hex:'#d0787b', texture:ASSETS+'fabrics/beanie-pink-haze-knit.webp', whole:true, turn:true, wash:false, veil:0, lift:0, deep:.87, marl:.1, scale:.5, line:'beanie' },
      // Added last, not beside the other beanies, so every earlier fabric keeps its place in the list.
      { name:'Chocolate', hex:'#53271a', texture:ASSETS+'fabrics/beanie-chocolate-knit.webp', whole:true, turn:true, wash:false, lift:0, deep:1.3, veil:0, fibre:.4, scale:.5, line:'beanie' }
    ];
    const fonts = [
      // Petit is a non-connecting script: each letter carries its own entry
      // and exit flicks, so letters are stitched whole and never joined.
      { name:'Petit', family:'Petit Formal Script', file:'PetitFormalScript-Regular.ttf', tracking:-8, pairs:{rt:11,ix:10}, connected:false, tile:{bold:true,size:19,down:1} },
      { name:'Damion', family:'Damion', file:'Damion-Regular.ttf' },
      { name:'Sacramento', family:'Sacramento', file:'Sacramento-Regular.ttf', tile:{bold:true,down:2} },
      { name:'Pacifico', family:'Pacifico', file:'Pacifico-Regular.ttf', tile:{size:19} },
      { name:'Boucherie', family:'Boucherie Cursive', file:'Boucherie-Cursive.ttf', extendEnds:true, tile:{size:22} },
      // A font may instead carry `kit` (an Adobe Fonts stylesheet URL; works on the store's own domain,
      // not in the artifact or the single file) or `pending:true` to show a greyed, unpickable tile.
      { name:'Espiritu', family:'Espiritu Script', file:'Espiritu-Script.otf', extendEnds:true, tile:{down:2,stroke:.25,size:23} }
    ];
    const state = { text:'', font:0, thread:0, fabric:0, weight:5, length:10, guide:false, advanced:false, zoom:1, panX:0, panY:0 };
    // A named blanket (from the product page) wins over the default; unknown names fall back to it.
    {const norm=t=>t.toLowerCase().replace(/[^a-z]/g,''),want=norm(embed.blanket);const match=f=>norm(f.name)===want||(f.aka||[]).some(a=>norm(a)===want);let i=embed.line?fabrics.findIndex(f=>f.line===embed.line&&match(f)):-1;if(i<0&&want)i=fabrics.findIndex(match);if(i<0&&embed.line)i=fabrics.findIndex(f=>f.line===embed.line);if(i>=0)state.fabric=i;}
    // Every measurement, raster and guide uses the chosen face at 180 px,
    // with the face's own tracking (a non-connecting script sits tighter).
    const fontSpec = () => `180px "${fonts[state.font].family}","Threadwork Han"`;
    // Chinese names (d, 2026-11-27). None of the lettering faces holds Chinese, so the browser used to fall back to
    // the device's own font (YaHei on Windows, PingFang on iPhone) and the same name was stitched differently on
    // each. Every Han character is now drawn in one shared face (HAN_FAMILIES below, first that has it), fetched one
    // slice at a time the first time such a character is typed. Each face is limited to the single
    // character it was fetched for, so Latin text never touches it. A character whose font has not arrived within
    // four seconds is drawn in the device font, as before.
    // The face d chose (2026-11-27) is LXGW WenKai Regular: a handwriting (Kai) style with mainland stroke forms, so
    // the small strokes are long enough to stitch (the drop of 厶) and 凌 has its separate dash. It is open source
    // (OFL, licence beside it) and its slices sit with the studio's own files in assets/han/. The two Noto faces from
    // Google Fonts only stand in for a character WenKai does not have.
    const HAN_WEIGHT=400;
    const HAN=/\p{Script=Han}/u,HAN_FAMILIES=[ASSETS+'han/lxgwwenkai-regular.css','Noto Sans SC','Noto Sans TC'],hanDone=new Set(),hanPending=new Map(),hanCss={};let hanVersion=0,hanRetry=false;
    // A family is a Google Fonts name, or the full address of a stylesheet sliced the same way (its font files may be relative to it).
    const hanSheet=family=>family.includes('/')?new URL(family,location.href).href:'https://fonts.googleapis.com/css2?family='+family.replace(/ /g,'+')+':wght@'+HAN_WEIGHT+'&display=block';
    const hanSlices=family=>hanCss[family]||(hanCss[family]=fetch(hanSheet(family)).then(r=>r.ok?r.text():'').then(css=>[...css.matchAll(/src:\s*url\(([^)]+)\)[^}]*?unicode-range:\s*([^;}]+)/g)].map(m=>({url:new URL(m[1].replace(/^['"]|['"]$/g,''),hanSheet(family)).href,ranges:m[2].split(',').map(s=>s.trim().replace(/^U\+/i,'').split('-').map(h=>parseInt(h,16)))}))).catch(()=>[]));
    function hanChar(ch){
      if(!hanPending.has(ch)){
        const cp=ch.codePointAt(0);
        const work=(async()=>{
          for(const family of HAN_FAMILIES){
            const slice=(await hanSlices(family)).find(s=>s.ranges.some(r=>cp>=r[0]&&cp<=(r.length>1?r[1]:r[0])));
            if(!slice)continue;
            const face=new FontFace('Threadwork Han','url('+slice.url+')',{unicodeRange:'U+'+cp.toString(16),weight:String(HAN_WEIGHT)});
            await face.load();document.fonts.add(face);hanVersion++;return;
          }
        })().catch(()=>{});
        hanPending.set(ch,Promise.race([work,new Promise(r=>setTimeout(r,4000))]).then(()=>{hanDone.add(ch);}));
      }
      return hanPending.get(ch);
    }
    // null when every Chinese character in the text is ready (or there is none); otherwise a promise that always resolves.
    function hanLoad(text){const need=[...new Set([...text])].filter(ch=>HAN.test(ch)&&!hanDone.has(ch));return need.length?Promise.all(need.map(hanChar)):null;}
    // Initials (two to five capitals and nothing else) are a monogram: in every face they are spaced
    // apart and stitched as separate letters, since capitals otherwise run into one another.
    // Centreline to centreline, since the chain has its own width (d, 2026-11-01: ink-to-ink left Pacifico
    // a little far apart and Petit's T and P touching).
    // Bump when any knit tile changes: the file name stays, the cache key does not.
    const TEXTURE_VERSION='7';
    const INITIALS_GAP = 32;
    // The chain's own width in font units (measured on the canvas at the default weight) and the gap the
    // stitched strokes should keep in two dimensions: a hairline face needs more ink clearance than a fat one.
    const CHAIN_WIDTH = 8, STITCH_GAP = 22;
    const initials = () => { if(usesBidi(state.text))return false;const t = state.text.replace(/[^\p{L}]/gu,''); return /^\p{Lu}{2,5}$/u.test(t); };
    const connected = () => fonts[state.font].connected !== false && !initials();
    const applyFont = ctx => { ctx.font = fontSpec(); ctx.letterSpacing = (fonts[state.font].tracking || 0) + 'px'; return ctx; };
    const W=1600, H=1150;
    const canvas=$('scene'), ctx=canvas.getContext('2d');
    const cloth=document.createElement('canvas'); cloth.width=W; cloth.height=H;
    const clothCtx=cloth.getContext('2d');
    const artwork=document.createElement('canvas'); artwork.width=W; artwork.height=H;
    const art=artwork.getContext('2d');
    let paths=[], geometry=null, ready=false, raf=0, debounce=0, stitches=0, strokeWidth=24;
    const rgb = hex => hex.match(/[a-f\d]{2}/gi).map(x=>parseInt(x,16));
    // The swatch is the catalogue colour; the thread is dyed cotton. Pull it
    // off pure white and full saturation and warm it slightly, the way
    // spun yarn reads under daylight, so the swatch stays true on screen
    // while the stitches look sewn rather than painted.
    const yarn = hex => {
      let [r,g,b]=rgb(hex).map(v=>v/255);const max=Math.max(r,g,b),min=Math.min(r,g,b);let h=0,s=0,l=(max+min)/2;
      if(max!==min){const d=max-min;s=l>.5?d/(2-max-min):d/(max+min);h=max===r?((g-b)/d+(g<b?6:0))/6:max===g?((b-r)/d+2)/6:((r-g)/d+4)/6;}
      s*=.7;l=.1+l*.82;
      const k=(n,v)=>{const t=(n+h*12)%12,a=s*Math.min(l,1-l);return v?l-a*Math.max(-1,Math.min(t-3,9-t,1)):0;};
      // Pale threads carry the most of the ivory cast; dark ones barely any.
      let [R,G,B]=[k(0,1),k(8,1),k(4,1)];const warm=[.95,.91,.8],w=.05+.13*l;R=R*(1-w)+warm[0]*w;G=G*(1-w)+warm[1]*w;B=B*(1-w)+warm[2]*w;
      return '#'+[R,G,B].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('');
    };
    const color = (hex, offset=0, alpha=1) => {const c=rgb(hex).map(v=>Math.max(0,Math.min(255,v+offset)));return `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;};
    function random(seed) {let v=seed|0;return ()=>{v=(Math.imul(v,1664525)+1013904223)|0;return (v>>>0)/4294967296;};}
    function toast(text){$('toast').textContent=text;$('toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').classList.remove('show'),2200);}
    // Near-white swatches vanish into the panel without a firmer edge.
    const pale=hex=>[1,3,5].every(i=>parseInt(hex.slice(i,i+2),16)>228);
    function swatches(items,container,key){items.forEach((item,i)=>{const b=document.createElement('button');b.className='swatch'+(key==='fabric'?' fabric-swatch':'');const colour=key==='fabric'&&STORE_SWATCH[item.name]||item.hex;b.style.setProperty('--swatch',colour);if(pale(colour))b.classList.add('pale');b.title=item.name;b.setAttribute('aria-label',item.name);b.setAttribute('aria-pressed',String(i===state[key]));b.addEventListener('click',()=>{state[key]=i;updateControls();if(key==='fabric'){updatePick();ensureTexture(fabrics[i]).then(()=>{drawCloth();requestRender();});}else requestRender();});$(container).append(b);});}
    swatches(threads,'threads','thread');swatches(fabrics,'fabrics','fabric');
    // When a swatch row has to wrap, split it evenly rather than leaving a short last line.
    function balanceRows(){for(const row of root.querySelectorAll('.swatches')){const items=[...row.children];if(!items.length)continue;row.style.maxWidth='';if(getComputedStyle(row).display==='grid'){const cs=getComputedStyle(row),sw=items[0].offsetWidth,inner=row.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),minGap=10;if(inner<=0||!sw)continue;const fit=Math.max(1,Math.floor((inner+minGap)/(sw+minGap)));let per=items.length;if(fit<items.length){const rows=Math.ceil(items.length/fit);per=Math.ceil(items.length/rows);}row.style.gridTemplateColumns='repeat('+per+','+sw+'px)';continue;}const gap=parseFloat(getComputedStyle(row).gap)||0,w=items[0].offsetWidth,fit=Math.max(1,Math.floor((row.clientWidth+gap)/(w+gap)));if(fit>=items.length)continue;const rows=Math.ceil(items.length/fit),per=Math.ceil(items.length/rows);row.style.maxWidth=(per*w+(per-1)*gap)+'px';}}
    // The price line must never wrap: on desktop shrink its type until it fits the panel; on a phone it sits under the button at its natural size.
    function fitPrice(){const n=root.querySelector('.price-note');if(!n)return;if(innerWidth<=919){n.style.fontSize='';return;}const width=()=>{const r=document.createRange();r.selectNodeContents(n.querySelector('.price-inner')||n);return r.getBoundingClientRect().width;};let size=12;n.style.fontSize=size+'px';while(width()>n.clientWidth*.94&&size>9){size-=.25;n.style.fontSize=size+'px';}}
    function fitHeading(){const h=root.querySelector('.panel-head h2');if(!h)return;if(innerWidth<=919){h.style.fontSize='';return;}h.style.fontSize='21px';const r=document.createRange();r.selectNodeContents(h);const w=r.getBoundingClientRect().width;if(w>0)h.style.fontSize=Math.min(48,21*h.parentElement.clientWidth/w).toFixed(2)+'px';}
    root.querySelectorAll('.has-tip').forEach(host=>{const tip=on=>host.classList.toggle('tipped',on);host.addEventListener('mouseenter',()=>tip(true));host.addEventListener('mouseleave',()=>tip(false));host.addEventListener('focus',()=>tip(true));host.addEventListener('blur',()=>tip(false));host.addEventListener('pointerdown',()=>{host._wasTipped=host.classList.contains('tipped');});
      // A tap shows the tip through emulated mouseenter + focus before its click arrives; toggling on the click
      // then hid it again (one flash, sustained only on the second tap). Toggle against the state before the tap.
      host.addEventListener('click',e=>{if(e.target.closest('label'))return;tip(!host._wasTipped);});});
    const relayout=()=>{balanceRows();fitPrice();fitHeading();};relayout();addEventListener('resize',relayout);addEventListener('resize',()=>requestRender());root.querySelector('.price-note').addEventListener('transitionend',e=>{if(e.propertyName==='grid-template-rows')requestRender();});document.fonts.ready.then(relayout);
    // The mode is read live so the studio can preview the product modal in place ("Preview modal" in the corner row).
    const shell=root.querySelector('.shell'),isModal=()=>shell.dataset.mode==='product';let previewing=false;
    const card=root.querySelector('.card');
    const centerCard=()=>{if(!isModal()||shell.hidden)return;const pad=parseFloat(getComputedStyle(shell).paddingTop);card.style.marginTop=Math.max(0,(shell.clientHeight-2*pad-card.offsetHeight)/2)+'px';};
    const openModal=()=>{if(submitting||reviewRequired||!isModal())return;announce('open');const host=root.host;if(host&&host.parentElement===document.body)document.body.append(host);shell.hidden=false;if(shell.showPopover){shell.setAttribute('popover','manual');try{shell.showPopover();}catch(e){}}document.body.style.overflow='hidden';relayout();centerCard();if(ready)renderArtwork();if(innerWidth>=920)setTimeout(()=>$('name').focus({preventScroll:true}),0);};
    const closeModal=()=>{if(submitting||!isModal())return;document.body.style.overflow='';card.style.marginTop='';if(saved&&!saving)restoreSaved();if(shell.hasAttribute('popover')){try{shell.hidePopover();}catch(e){}shell.removeAttribute('popover');}if(previewing){previewing=false;shell.dataset.mode=embed.mode;relayout();}else shell.hidden=true;};
    addEventListener('resize',centerCard);document.fonts.ready.then(centerCard);
    if(isModal()){shell.hidden=true;if(embed.open)openModal();}
    $('closeModal').addEventListener('click',closeModal);let downOnShell=false;shell.addEventListener('pointerdown',e=>{downOnShell=e.target===shell;});shell.addEventListener('click',e=>{if(e.target===shell&&downOnShell)closeModal();downOnShell=false;});addEventListener('keydown',e=>{if(e.key==='Escape'&&isModal()&&!shell.hidden)closeModal();});document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-threadwork-open]');if(t){e.preventDefault();openModal();}});
    $('previewModal').addEventListener('click',()=>{previewing=true;shell.dataset.mode='product';openModal();});
    function updateControls(){
      $('threadName').textContent=threads[state.thread].name;$('fabricName').textContent=fabrics[state.fabric].name;
      $('fontName').textContent=fonts[state.font].name;$('fontScript').textContent=fonts[state.font].name;$('fontScript').style.fontFamily=`"${fonts[state.font].family}"`;
      $('fontstyles').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===state.font)));
      $('threads').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===state.thread)));
      $('fabrics').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===state.fabric)));
      $('charCount').textContent=letters(state.text)+'/'+MAX_LETTERS;$('price').innerHTML=wasNow(letters(state.text));root.querySelector('.price-note').classList.toggle('show',letters(state.text)>0);fitPrice();paintTotal();$('weightValue').textContent=state.weight<3.5?'Extra fine':state.weight<4.25?'Delicate':state.weight<5.75?'Classic':'Chunky';
      $('lengthValue').textContent=(state.length/2.2).toFixed(1)+' mm';$('advanced').setAttribute('aria-checked',String(state.advanced));$('advancedPanel').hidden=!state.advanced;$('zoomReadout').textContent=Math.round(state.zoom*100)+'%';$('resetView').disabled=state.zoom===1;
      canvas.setAttribute('aria-label',`${state.text||'Blank fabric'} embroidered in ${threads[state.thread].name.toLowerCase()} chain stitches on ${fabrics[state.fabric].name.toLowerCase()} knit fabric`);
    }
    // Tileable knit, lit from the upper left, drawn as seed stitch when a blanket has no texture.
    function drawCloth(){
      const fabric=fabrics[state.fabric];
      const base=fabric.hex;
      // No procedural stand-in: a blanket shows its real tile or, until that has loaded (or if it failed), a plain
      // flat of its colour. Nothing else is ever drawn under the thread.
      clothCtx.fillStyle=base;clothCtx.fillRect(0,0,W,H);
      if(fabric.photoCanvas){const p=fabric.photoCanvas,k=Math.max(W/p.width,H/p.height)*1.04,dw=p.width*k,dh=p.height*k;clothCtx.save();clothCtx.imageSmoothingEnabled=true;clothCtx.imageSmoothingQuality="high";clothCtx.filter="blur("+Math.max(1.5,W/700).toFixed(1)+"px)";clothCtx.drawImage(p,(W-dw)/2,(H-dh)/2,dw,dh);clothCtx.restore();}
      else if(fabric.pattern&&fabric.lane){const box=letterBox(),s=Math.max(.5,Math.min(2.5,box.h*2.3/fabric.lane.pitch)),target=box.y-box.h*.2,ty=target-fabric.lane.centre*s;clothCtx.save();clothCtx.imageSmoothingQuality='high';clothCtx.translate(0,ty);clothCtx.scale(s,s);clothCtx.fillStyle=fabric.pattern;clothCtx.fillRect(0,-ty/s-fabric.lane.pitch,W/s,H/s+fabric.lane.pitch*2);clothCtx.restore();}
      else if(fabric.pattern){clothCtx.save();clothCtx.scale(fabric.scale,fabric.scale);clothCtx.fillStyle=fabric.pattern;clothCtx.fillRect(0,0,W/fabric.scale,H/fabric.scale);clothCtx.restore();if(!fabric.pure&&fabric.wash!==false){clothCtx.fillStyle=color(base,0,typeof fabric.wash==='number'?fabric.wash:.12);clothCtx.fillRect(0,0,W,H);}}

      let g=null;if(!fabric.pure){g=clothCtx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#fffcdf28');g.addColorStop(.35,'#ffffff10');g.addColorStop(.72,'#1d17200b');g.addColorStop(1,'#2716221f');clothCtx.fillStyle=g;clothCtx.globalAlpha=fabric.veil??1;clothCtx.fillRect(0,0,W,H);clothCtx.globalAlpha=1;}
      if(!fabric.pure){g=clothCtx.createRadialGradient(W*.37,H*.36,50,W*.5,H*.5,W*.7);g.addColorStop(0,'#fffae810');g.addColorStop(1,'#20182518');clothCtx.fillStyle=g;clothCtx.globalAlpha=fabric.veil??1;clothCtx.fillRect(0,0,W,H);clothCtx.globalAlpha=1;}
      // Fine irregular fibers remove the mechanically perfect tile surface.
      const r=random(8313);clothCtx.lineWidth=.42;
      if(!fabric.pure)for(let i=0;i<14000;i++){const x=r()*W,y=r()*H;clothCtx.strokeStyle=color(base,r()>.45?62:-48,r()*.2*(fabric.fibre??1));clothCtx.beginPath();clothCtx.moveTo(x,y);clothCtx.lineTo(x+(r()-.4)*7,y+(r()-.5)*4);clothCtx.stroke();}
    }
    // Single-stroke masters traced through the actual Pacifico glyphs at
    // 180 px. Explicit pen paths resolve overlapping brush strokes that a
    // medial-axis skeleton incorrectly turns into T-shaped branches.
    const strokeMasters={
      A:{d:['M133 -137 C100 -150 20 -125 10 -70 C2 -25 28 -6 52 -14 C68 -20 88 -28 101 -40','M118 -118 C114 -95 108 -65 100 -40 C95 -22 104 -9 120 -10 C136 -11 148 -22 157 -35'],entry:[10,-70],exit:[157,-35]},
      U:{d:['M7 -117 C10 -132 30 -148 42 -142 C58 -134 56 -100 50 -75 C46 -55 42 -30 46 -16 C50 -4 72 -6 90 -20 C97 -33 108 -48 124.3 -61.7','M137 -150 C134 -120 124 -88 124 -50 C120 -30 122 -12 136 -8 C150 -5 165 -14 177 -37'],entry:[7,-117],exit:[177,-37]},
      W:{native:true,entry:[40,-139],exit:[232,-70]},
      M:{native:true,entry:[6,-116],exit:[239,-33]},
      N:{native:true,entry:[6,-116],exit:[175,-31]},
      a:{d:['M62 -69 C35 -94 3 -30 23 -13 C35 -3 51 -18 60 -35','M65 -73 C63 -53 59 -29 60 -10'],entry:[18,-25],exit:[60,-10],tail:[60,-6]},
      b:{native:true,entry:[24,-25],exit:[62,-26]},
      c:{d:['M56 -55 C73 -88 17 -95 16 -41 C12 -1 48 0 69 -26'],entry:[17,-40],exit:[69,-26]},
      d:{native:true,entry:[18,-25],exit:[62,-14],tail:[70,-5]},
      e:{d:['M16 -31 C13 -45 23 -77 44 -76 C70 -75 68 -43 16 -31','M16 -31 C11 -20 20 -10 34 -10 C46 -6.5 62 -11 66 -18.5 C69 -21 72 -24 75 -25.5'],entry:[12,-18],exit:[75,-25.5]},
      f:{native:true,entry:[25,-70],exit:[73,-41]},
      g:{native:true,entry:[18,-25],exit:[55,7]},
      h:{d:['M29 -77 C31 -116 43 -160 55 -160 C87 -160 70 -108 29 -77 C24 -58 22 -35 23 -24 C22 -9 27 -7 32 -25 C43 -52 55 -76 67 -75 C77 -74 65 -30 66 -12'],entry:[26,-65],exit:[66,-12],tail:[66,-6]},
      i:{d:['M26 -72 C22 -52 18 -28 17 -12'],dot:[34,-110],entry:[24,-60],exit:[17,-12],tail:[17,-6]},
      j:{d:['M28 -72 C24 -40 20 -8 11 30 C-7 80 -34 85 -30 59 C-27 39 -5 19 17 12'],dot:[34,-110],entry:[26,-60],exit:[17,12]},
      k:{d:['M29 -77 C31 -116 43 -160 55 -160 C87 -160 70 -108 29 -77 C22 -55 20 -27 22 -12','M23 -13 C37 -50 62 -81 78 -67 C92 -45 52 -38 62 -24 C66 -15 74 -12 83 -12'],entry:[26,-65],exit:[83,-12]},
      l:{d:['M22 -30 C32 -46 52 -76 62 -112 C70 -140 70 -162 56 -158 C40 -152 22 -115 20 -60 C19 -40 20 -30 25 -20 C30 -10 38 -4 45 -4 C52 -4 58 -10 63 -22'],entry:[22,-30],exit:[63,-22]},
      // The first stem of m and n runs its full height as one line. A join
      // lands on its side, and the next hump rises from that same point;
      // below it the ink is one merged blob.
      m:{d:['M28 -80 C24 -62 20 -42 20 -28 C20 -20 21 -14 22 -10','M20 -28 C30 -46 54 -76 67 -76 C78 -76 66 -42 66 -24 C64 -8 66 -4 72 -25 C85 -51 100 -76 112 -76 C123 -76 110 -27 110 -12'],entry:[20,-28],exit:[110,-12],tail:[110,-6]},
      n:{d:['M28 -80 C24 -62 20 -42 20 -28 C20 -20 21 -14 22 -10','M20 -28 C30 -46 54 -76 67 -76 C78 -76 66 -29 66 -12'],entry:[20,-28],exit:[66,-12],tail:[66,-6]},
      o:{d:['M64 -49 C64 -89 13 -90 14 -39 C14 4 66 -1 64 -49 Z'],entry:[16,-34],exit:[64,-46]},
      p:{native:true,entry:[24,-50],exit:[62,-32]},
      q:{d:['M62 -69 C35 -94 3 -30 23 -13 C35 -3 51 -18 60 -35','M69 -82 C63 -55 55 3 51 40'],entry:[18,-25],exit:[59,-12]},
      r:{d:['M28 -76 C25 -60 22 -36 23 -24 C22 -9 27 -7 32 -25 C43 -53 52 -75 62 -75 C70 -75 70 -64 72 -60 C75 -55 79 -50 78 -44'],entry:[26,-65],exit:[78,-44]},
      s:{d:['M8 -20 C18 -36 30 -50 39 -54 C45 -60 47 -70 46 -78','M39 -54 C46 -45 48 -28 45 -18 C43 -11 40 -8 34 -10'],entry:[8,-20],exit:[34,-10]},
      t:{d:['M35 -82 C36 -114 43 -150 56 -151 C84 -153 70 -110 35 -82 C18 -58 19 -10 45 -10 C56 -10 63 -16 68 -23','M10 -76 Q38 -75 66 -78'],entry:[26,-60],exit:[68,-23]},
      u:{d:['M26 -73 C22 -54 13 -29 20 -16 C29 0 49 -24 61 -47','M65 -73 C61 -52 57 -28 57 -12'],entry:[24,-63],exit:[57,-12]},
      v:{d:['M20 -73 C19 -42 18 -15 29 -12 C43 -7 68 -52 79 -75'],entry:[20,-63],exit:[79,-75]},
      // Down the left stem, up the arch onto the middle stem, then back down it and up to the flick.
      w:{d:['M19 -72 C19 -50 20 -28 23 -18 C26 -10 33 -11 39 -18 C45 -27 50 -40 57 -48 C61 -53 64 -62 66 -74','M66 -74 C65 -60 66 -40 69 -22 C71 -12 78 -12 84 -17 C92 -26 104 -52 118 -75'],entry:[20,-63],exit:[118,-75]},
      x:{d:['M24 -74 C34 -85 49 -78 49 -55 L42 -22 C33 0 7 -10 14 -27','M84 -74 C74 -85 58 -70 50 -51 L44 -22 C49 2 86 4 101 -24'],entry:[17,-28],exit:[101,-24]},
      y:{native:true,entry:[25,-65],exit:[54,11]},
      z:{d:['M23 -75 C37 -75 55 -75 66 -75 C50 -61 24 -33 18 -16 Q15 -9 28 -12 L66 -12'],entry:[23,-75],exit:[66,-12]}
    };
    // A dot is sewn as a small knot: a tight spiral out from the centre, so
    // two or three links overlap and fill it. Never smaller than a couple
    // of links, however tiny the dot.
    function knot(x,y,radius){
      const r=Math.max(4.5,radius),spiral=[];
      for(let k=0;k<=56;k++){const t=k/56,a=-Math.PI*.6+t*Math.PI*2*2.6,rr=r*(.15+.85*t);spiral.push({x:x+Math.cos(a)*rr,y:y+Math.sin(a)*rr});}
      return spiral;
    }
    // Masters for the other faces, where thinning misreads a glyph. Damion's
    // s is one stroke: over its rounded top, down the diagonal, round the
    // belly and up into the tail; thinning starts mid-terminal and reads it
    // as a hook.
    const fontMasters={
      'Espiritu Script':{
        // The traced s is fine alone, but in a word its entry snapped to the top-left hook (nearest the
        // previous exit) and the connector crossed the gap below it. The hand enters at the bottom tail.
        s:{d:['M40 -71 C38 -64 35 -56 35 -52 C36 -44 40 -34 40 -26 C40 -20 36 -12 31 -3','M35 -52 C32 -50 26 -45 22 -38 C20 -35 18 -32 17 -31','M11 -9 C14 -6 22 -3 31 -3 C40 -3 48 -7 54 -14 C60 -21 66 -30 72 -37'],entry:[11,-9],exit:[72,-37]}
      },
      'Boucherie Cursive':{
        // Thinning stops a stroke width short of each end of the stem; the hand takes it top to foot.
        // The arch leaves the stem where a connector actually lands (y -17), so the three meet at one point.
        n:{d:['M7 -59 C7 -41 6 -22 4 -4','M5 -17 C12 -23 22 -35 30 -46 C36 -52 42 -55 46 -54 C52 -52 51 -42 49 -32 C47 -22 45 -12 48 -7 C51 -2 58 -3 65 -6 C70 -8 75 -14 79 -19'],entry:[5,-17],exit:[79,-19]}
      },
      Damion:{
        s:{d:['M37 -55 C36 -61 24 -62 17 -52 C14 -44 34 -40 48 -32 C58 -26 56 -14 44 -6 C34 0 14 -2 6 -8 C1 -12 3 -18 5 -20'],entry:[14,-50],exit:[5,-10]},
        // Straight up the stem to its very top, then the arch leaves by dipping back down the stem a
        // hair first: that makes the join a hairpin, which the smoothing keeps, where a plain corner
        // would be rounded off and the stem would lose its height. The stem is pinned (`fixed`) because
        // the font's own stem bows slightly and centring would follow it; d wants a straight line.
        n:{d:['M8 -4 C16 -22 23 -40 31 -58','M31 -58 C30 -54 31 -51 36 -50 C44 -51 55 -57 62 -56 C70 -55 69 -45 65 -37 C60 -28 52 -16 54 -6 C56 -1 64 -5 75 -11 C84 -16 95 -24 102 -32'],fixed:[0,1],entry:[8,-4],exit:[102,-32]},
        // The font's g has an open tail; a hand sews it as a loop that
        // comes back up and crosses the stem at the baseline, so the
        // return leg runs deliberately outside the outline.
        g:{d:['M70 -56 C45 -66 22 -56 18 -40 C12 -22 14 -6 28 -6 C40 -6 48 -14 52 -20','M70 -56 C66 -44 58 -28 50 -4 C44 12 32 28 22 46 C12 58 0 44 10 28 C22 6 44 -6 62 -12 C74 -16 90 -26 97 -30'],entry:[72,-56],exit:[97,-30]}
      }
    };
    function sampleStroke(d){
      const tokens=d.match(/[MLCQZ]|-?\d+(?:\.\d+)?/g);let i=0,p={x:0,y:0},first=null;const line=[];
      const point=()=>({x:+tokens[i++],y:+tokens[i++]});
      while(i<tokens.length){const command=tokens[i++];
        if(command==='M'){p=point();first={...p};line.push({...p});}
        else if(command==='L'){p=point();line.push({...p});}
        else if(command==='Z'){p={...first};line.push({...p});}
        else if(command==='C'){
          const a={...p},b=point(),c=point(),e=point(),steps=Math.max(8,Math.ceil((Math.hypot(b.x-a.x,b.y-a.y)+Math.hypot(c.x-b.x,c.y-b.y)+Math.hypot(e.x-c.x,e.y-c.y))/2));
          for(let k=1;k<=steps;k++){const t=k/steps,u=1-t;line.push({x:u*u*u*a.x+3*u*u*t*b.x+3*u*t*t*c.x+t*t*t*e.x,y:u*u*u*a.y+3*u*u*t*b.y+3*u*t*t*c.y+t*t*t*e.y});}p=e;
        }else if(command==='Q'){
          const a={...p},b=point(),e=point(),steps=Math.max(8,Math.ceil((Math.hypot(b.x-a.x,b.y-a.y)+Math.hypot(e.x-b.x,e.y-b.y))/2));
          for(let k=1;k<=steps;k++){const t=k/steps,u=1-t;line.push({x:u*u*a.x+2*u*t*b.x+t*t*e.x,y:u*u*a.y+2*u*t*b.y+t*t*e.y});}p=e;
        }
      }
      return line;
    }
    function makeFontField(text,metrics,layout){
      const pad=32,left=Math.ceil(Math.max(0,metrics.actualBoundingBoxLeft)),ascent=Math.ceil(metrics.actualBoundingBoxAscent),c=document.createElement('canvas');
      c.width=Math.ceil(metrics.actualBoundingBoxRight)+left+pad*2;c.height=ascent+Math.ceil(metrics.actualBoundingBoxDescent)+pad*2;
      const t=applyFont(c.getContext('2d',{willReadFrequently:true}));
      if(layout)layout.forEach(([ch,x])=>t.fillText(ch,pad+left+x,pad+ascent));else t.fillText(text,pad+left,pad+ascent);
      const w=c.width,h=c.height,raw=t.getImageData(0,0,w,h).data,ink=new Uint8Array(w*h),distance=new Float32Array(w*h);
      for(let p=0;p<ink.length;p++){ink[p]=raw[p*4+3]>60?1:0;distance[p]=ink[p]?10000:0;}
      for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const p=y*w+x;if(ink[p])distance[p]=Math.min(distance[p],distance[p-1]+1,distance[p-w]+1,distance[p-w-1]+1.414,distance[p-w+1]+1.414);}
      for(let y=h-2;y>0;y--)for(let x=w-2;x>0;x--){const p=y*w+x;if(ink[p])distance[p]=Math.min(distance[p],distance[p+1]+1,distance[p+w]+1,distance[p+w-1]+1.414,distance[p+w+1]+1.414);}
      return{w,h,ink,distance,ox:pad+left,oy:pad+ascent};
    }
    function connectStrokes(start,end,field,bounds=null){
      const {w,h,ink,distance,ox,oy}=field;
      const nearest=p=>{const x=Math.round(p.x+ox),y=Math.round(p.y+oy);let best=null,cost=Infinity;
        for(let dy=-8;dy<=8;dy++)for(let dx=-8;dx<=8;dx++){const xx=x+dx,yy=y+dy;if(xx<1||xx>=w-1||yy<1||yy>=h-1||!ink[yy*w+xx])continue;const v=dx*dx+dy*dy;if(v<cost){cost=v;best={x:xx,y:yy};}}return best;
      };
      const a=nearest(start),b=nearest(end);if(!a||!b)return[];
      const x0=Math.max(1,bounds?Math.floor(bounds.x0+ox)-24:Math.min(a.x,b.x)-20),x1=Math.min(w-2,bounds?Math.ceil(bounds.x1+ox)+24:Math.max(a.x,b.x)+20),y0=Math.max(1,bounds?Math.floor(bounds.y0+oy)-24:Math.min(a.y,b.y)-45),y1=Math.min(h-2,bounds?Math.ceil(bounds.y1+oy)+24:Math.max(a.y,b.y)+45),cw=x1-x0+1,ch=y1-y0+1;
      const local=(x,y)=>(y-y0)*cw+x-x0,source=local(a.x,a.y),goal=local(b.x,b.y),cost=new Float64Array(cw*ch).fill(Infinity),parent=new Int32Array(cw*ch).fill(-1),closed=new Uint8Array(cw*ch),heap=[];
      const push=(id,f)=>{let i=heap.length;heap.push({id,f});while(i){const j=(i-1)>>1;if(heap[j].f<=f)break;heap[i]=heap[j];i=j;}heap[i]={id,f};};
      const pop=()=>{const top=heap[0],last=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let j=i*2+1;if(j+1<heap.length&&heap[j+1].f<heap[j].f)j++;if(heap[j].f>=last.f)break;heap[i]=heap[j];i=j;}heap[i]=last;}return top;};
      cost[source]=0;push(source,0);
      while(heap.length){
        const {id}=pop();if(closed[id])continue;closed[id]=1;if(id===goal)break;const x=id%cw+x0,y=Math.floor(id/cw)+y0;
        for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
          const xx=x+dx,yy=y+dy;if(xx<x0||xx>x1||yy<y0||yy>y1)continue;const p=yy*w+xx;
          let allowed=ink[p];if(!allowed)for(const d of [-w-1,-w,-w+1,-1,1,w-1,w,w+1])if(ink[p+d]){allowed=1;break;}
          if(!allowed)continue;const next=local(xx,yy);if(closed[next])continue;const step=dx&&dy?1.414:1,v=cost[id]+step*(ink[p]?1+6/(distance[p]+1):25);
          if(v<cost[next]){cost[next]=v;parent[next]=id;push(next,v+Math.hypot(xx-b.x,yy-b.y));}
        }
      }
      if(parent[goal]<0)return[];
      const route=[];let id=goal;for(let guard=0;guard<cw*ch;guard++){route.push({x:id%cw+x0-ox,y:Math.floor(id/cw)+y0-oy});if(id===source)break;id=parent[id];if(id<0)return[];}
      route.reverse();route[0]={...start};route[route.length-1]={...end};
      for(let pass=0;pass<8;pass++){const old=route.map(p=>({...p}));for(let i=1;i<route.length-1;i++)route[i]={x:(old[i-1].x+old[i].x*2+old[i+1].x)/4,y:(old[i-1].y+old[i].y*2+old[i+1].y)/4};}
      return route;
    }
    // Ink the word has that no stitch covers: a contextual alternate's own stroke (Espiritu's s after a
    // capital enters through a long hairline the isolated glyph lacks, and the E never touches it, so no
    // join can reach it). The word's skeleton is compared with the pen paths, and any skeleton run
    // farther from every path than the stroke's half-width is stitched on its own. A cheap pre-check on
    // the raw ink gates the thinning, so ordinary words only pay for one distance grid.
    function bareInkPaths(lines,field){
      const {w,h,ink,ox,oy}=field,G=w*h,half=Math.max(2.5,strokeWidth/2),tol=half+2;
      const dt=new Float32Array(G).fill(1e9);
      for(const line of lines)for(const p of line){const x=Math.round(p.x+ox),y=Math.round(p.y+oy);if(x>=0&&x<w&&y>=0&&y<h)dt[y*w+x]=0;}
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;let v=dt[i];if(x)v=Math.min(v,dt[i-1]+1);if(y){v=Math.min(v,dt[i-w]+1);if(x)v=Math.min(v,dt[i-w-1]+1.414);if(x<w-1)v=Math.min(v,dt[i-w+1]+1.414);}dt[i]=v;}
      for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const i=y*w+x;let v=dt[i];if(x<w-1)v=Math.min(v,dt[i+1]+1);if(y<h-1){v=Math.min(v,dt[i+w]+1);if(x<w-1)v=Math.min(v,dt[i+w+1]+1.414);if(x)v=Math.min(v,dt[i+w-1]+1.414);}dt[i]=v;}
      let far=0;for(let i=0;i<G;i++)if(ink[i]&&dt[i]>2*half+2)far++;
      if(far<12)return[];
      const a=Uint8Array.from(ink),offsets=[-w,-w+1,1,w+1,w,w-1,-1,-w-1],pixels=[];for(let p=w+1;p<G-w-1;p++)if(a[p])pixels.push(p);
      let changed=true;
      for(let it=0;changed&&it<120;it++){changed=false;for(let pass=0;pass<2;pass++){const del=[];for(const p of pixels){if(!a[p])continue;const b=offsets.map(o=>a[p+o]||0);let count=0,tr=0;for(let k=0;k<8;k++){count+=b[k];if(!b[k]&&b[(k+1)%8])tr++;}if(count<2||count>6||tr!==1)continue;if(pass===0?(b[0]*b[2]*b[4]===0&&b[2]*b[4]*b[6]===0):(b[0]*b[2]*b[6]===0&&b[0]*b[4]*b[6]===0))del.push(p);}if(del.length)changed=true;for(const p of del)a[p]=0;}}
      const bare=new Uint8Array(G);let count=0;for(const p of pixels)if(a[p]&&dt[p]>tol){bare[p]=1;count++;}
      if(count<12)return[];
      const nb=p=>offsets.map(o=>p+o).filter(q=>q>=0&&q<G&&bare[q]),visited=new Uint8Array(G),out=[];
      const walk=start=>{const line=[];let cur=start;visited[cur]=1;for(;;){line.push({x:cur%w-ox,y:Math.floor(cur/w)-oy});const next=nb(cur).filter(q=>!visited[q]);if(!next.length)break;const straight=q=>Math.abs(q-cur)===1||Math.abs(q-cur)===w?0:1;next.sort((p,q)=>straight(p)-straight(q));cur=next[0];visited[cur]=1;}return line;};
      const ends=[];for(const p of pixels)if(bare[p]&&nb(p).length===1)ends.push(p);
      for(const e of ends)if(!visited[e]){const line=walk(e);if(line.length>=12)out.push(line);}
      for(const p of pixels)if(bare[p]&&!visited[p]){const line=walk(p);if(line.length>=12)out.push(line);}
      // Every bare run stops `tol` short of the strokes around it by construction, so a run that simply carries an
      // existing stroke on (the long stem Espiritu gives an r after another letter) was sewn as a loose piece with
      // a gap of bare ink before it. Each end now walks on along the word's skeleton, always towards the nearest
      // pen path, and when that brings it onto a path it lands exactly on it. An end that the skeleton does not
      // lead to a path (a truly separate stroke) is left where it was.
      const reach=(line,atEnd)=>{const e=line[atEnd?line.length-1:0];let cur=Math.round(e.x+ox)+Math.round(e.y+oy)*w;const added=[],seen=new Set([cur]);
        for(let step=0;step<3*tol+10;step++){let best=-1;for(const o of offsets){const q=cur+o;if(q<0||q>=G||!a[q]||bare[q]||seen.has(q))continue;if(best<0||dt[q]<dt[best])best=q;}
          if(best<0||dt[best]>=dt[cur])break;cur=best;seen.add(cur);added.push({x:cur%w-ox,y:Math.floor(cur/w)-oy});}
        if(!added.length)return;const hit=closestStrokePoint(added[added.length-1],lines);if(hit.distance>=4)return;
        added.push({...hit.point});if(atEnd)line.push(...added);else line.unshift(...added.reverse());};
      for(const line of out){reach(line,false);reach(line,true);}
      return out;
    }
    // A bare-ink piece that lands on the open END of a stroke is that stroke carrying on, so the two are sewn as one
    // chain; any other piece is added as a stroke of its own, as before.
    function weldBareInk(lines,pieces){
      for(const piece of pieces){let merged=false;
        for(const side of [0,1]){if(merged)break;const e=side?piece[piece.length-1]:piece[0];
          for(const l of lines){if(l.length<2||Math.hypot(l[0].x-l[l.length-1].x,l[0].y-l[l.length-1].y)<1)continue;
            const atEnd=Math.hypot(l[l.length-1].x-e.x,l[l.length-1].y-e.y)<1.5,atStart=!atEnd&&Math.hypot(l[0].x-e.x,l[0].y-e.y)<1.5;
            if(!atEnd&&!atStart)continue;
            const run=side?piece.slice().reverse():piece;
            if(atEnd)l.push(...run.slice(1));else l.unshift(...run.slice(1).reverse());
            merged=true;break;}}
        if(!merged)lines.push(piece);}
    }
    function closestStrokePoint(point,lines){
      let best=Infinity,closest={...point},bestLine=null,bestIndex=0;
      for(const line of lines)for(let j=1;j<line.length;j++){
        const a=line[j-1],b=line[j],dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((point.x-a.x)*dx+(point.y-a.y)*dy)/(dx*dx+dy*dy||1))),q={x:a.x+t*dx,y:a.y+t*dy},d=(point.x-q.x)**2+(point.y-q.y)**2;
        if(d<best){best=d;closest=q;bestLine=line;bestIndex=j;}
      }
      return{point:closest,distance:Math.sqrt(best),line:bestLine,index:bestIndex};
    }
    function penArc(line){
      const s=[0];for(let i=1;i<line.length;i++)s.push(s[i-1]+Math.hypot(line[i].x-line[i-1].x,line[i].y-line[i-1].y));
      return{line,s,length:s[s.length-1]};
    }
    function penPoint(arc,s){
      if(s<=0)return{...arc.line[0]};if(s>=arc.length)return{...arc.line[arc.line.length-1]};
      let lo=0,hi=arc.s.length-1;while(hi-lo>1){const mid=(lo+hi)>>1;if(arc.s[mid]<s)lo=mid;else hi=mid;}
      const t=(s-arc.s[lo])/(arc.s[hi]-arc.s[lo]||1),a=arc.line[lo],b=arc.line[hi];return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};
    }
    // The index `reach` units along a stroke from one of its ends (end 0 = its start, 1 = its finish).
    function alongStroke(line,end,reach){const n=line.length,step=end?-1:1;let k=end?n-1:0,arc=0;while(arc<reach&&k+step>=0&&k+step<n){arc+=Math.hypot(line[k+step].x-line[k].x,line[k+step].y-line[k].y);k+=step;}return k;}
    // Where one stroke runs on into the next a little to one side (the a's tail into the x's pen-start, a
    // stroke width over) the hand does not stop and start again: it eases across in one sweep. The sweep
    // is a cubic from p to q that leaves along tp and arrives along tq, sampled about a unit apart
    // (interior points only; p and q stay on their own strokes).
    function penSweep(p,tp,q,tq){const d=Math.hypot(q.x-p.x,q.y-p.y),n=Math.max(2,Math.ceil(d)),out=[];
      for(let i=1;i<n;i++){const t=i/n,t2=t*t,t3=t2*t,h0=2*t3-3*t2+1,h1=t3-2*t2+t,h2=3*t2-2*t3,h3=t3-t2;out.push({x:h0*p.x+h1*tp.x*d+h2*q.x+h3*tq.x*d,y:h0*p.y+h1*tp.y*d+h2*q.y+h3*tq.y*d});}
      return out;}
    // Treat joins as a pen-path graph. Split at real contacts, then pair the
    // most continuous directions. This preserves genuine stems and counters
    // while letting a stitch run continue across a letter/connector seam.
    function joinPenPaths(lines,pruneSpurs){
      lines=lines.filter(line=>line.length>1);const ends=lines.flatMap(line=>[line[0],line[line.length-1]]),edges=[];
      for(const line of lines){
        const arc=penArc(line),cuts=[0,arc.length];
        for(const p of ends)for(let j=1;j<line.length;j++){
          const a=line[j-1],b=line[j],dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1)));
          if(Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy)>.35)continue;
          const s=arc.s[j-1]+t*(arc.s[j]-arc.s[j-1]);if(s>1&&s<arc.length-1)cuts.push(s);
        }
        cuts.sort((a,b)=>a-b);const unique=cuts.filter((s,i)=>!i||s-cuts[i-1]>.8);
        for(let i=1;i<unique.length;i++){
          const from=unique[i-1],to=unique[i],part=[penPoint(arc,from)];
          for(let j=1;j<line.length-1;j++)if(arc.s[j]>from&&arc.s[j]<to)part.push(line[j]);
          part.push(penPoint(arc,to));if(to-from>.8)edges.push(part);
        }
      }
      const nodes=[],incidences=[],pairs=new Map();
      edges.forEach((line,edge)=>[0,1].forEach(end=>{
        const p=end?line[line.length-1]:line[0];let node=nodes.find(n=>Math.hypot(n.p.x-p.x,n.p.y-p.y)<.6);
        if(!node){node={p,ends:[]};nodes.push(node);}const arc=penArc(line),q=penPoint(arc,end?Math.max(0,arc.length-7):Math.min(7,arc.length)),length=Math.hypot(q.x-p.x,q.y-p.y)||1;
        const incidence={id:edge*2+end,edge,end,dx:(q.x-p.x)/length,dy:(q.y-p.y)/length};node.ends.push(incidence);incidences.push(incidence);
      }));
      // A thinned word keeps every pen-start nub and serif stub as a short branch off a junction (Petit's x
      // begins with a 6-unit tick where the a's tail arrives). Such a spur, shorter than a stroke and a half with
      // a free end, is dropped before pairing, so the through-strokes pair with each other and the chain runs on.
      const dead=new Set();
      if(pruneSpurs){const len=edges.map(l=>penArc(l).length);
        for(const node of nodes){if(node.ends.length<3)continue;for(const inc of node.ends){if(len[inc.edge]>12)continue;const other=nodes.find(n=>n!==node&&n.ends.some(e=>e.edge===inc.edge));if(!other||other.ends.length===1)dead.add(inc.edge);}}
        for(const node of nodes)node.ends=node.ends.filter(e=>!dead.has(e.edge));}
      for(const node of nodes){
        const remaining=[...node.ends];while(remaining.length>1){
          let best=1.01,pair=null;for(let i=0;i<remaining.length;i++)for(let j=i+1;j<remaining.length;j++){
            const a=remaining[i],b=remaining[j],dot=a.dx*b.dx+a.dy*b.dy;if(dot<best){best=dot;pair=[i,j];}
          }
          if(!pair||best>.45)break;const b=remaining.splice(pair[1],1)[0],a=remaining.splice(pair[0],1)[0];pairs.set(a.id,b.id);pairs.set(b.id,a.id);
        }
      }
      const used=new Set(dead),result=[];
      const trace=start=>{let current=start,line=[];
        while(!used.has(current>>1)){
          const edge=current>>1,end=current%2,part=end?[...edges[edge]].reverse():edges[edge];used.add(edge);line.push(...(line.length?part.slice(1):part));
          const next=pairs.get(edge*2+1-end);if(next===undefined)break;current=next;
        }
        if(line.length>1)result.push(line);
      };
      for(const end of incidences)if(!pairs.has(end.id)&&!used.has(end.edge)&&!dead.has(end.edge))trace(end.id);
      for(let edge=0;edge<edges.length;edge++)if(!used.has(edge))trace(edge*2);
      return result;
    }
    // Arc-length sampling followed by quadratic corner cutting gives the pen
    // path rounded, tangent-continuous turns, independent of thread width.
    // Only this one center path is smoothed; no glyph area is filled.
    function smoothPenPath(line,step=10){
      const arc=penArc(line);if(arc.length<9)return line;
      const closed=Math.hypot(line[0].x-line[line.length-1].x,line[0].y-line[line.length-1].y)<.6;
      const count=Math.max(3,Math.ceil(arc.length/step));let points=[];
      for(let i=0;i<=count;i++)points.push(penPoint(arc,arc.length*i/count));if(closed)points.pop();
      for(let pass=0;pass<3;pass++){
        const next=closed?[]:[points[0]],n=points.length,segments=closed?n:n-1;
        for(let i=0;i<segments;i++){const a=points[i],b=points[(i+1)%n];next.push({x:a.x*.75+b.x*.25,y:a.y*.75+b.y*.25},{x:a.x*.25+b.x*.75,y:a.y*.25+b.y*.75});}
        if(!closed)next.push(points[n-1]);points=next;
      }
      if(closed)points.push({...points[0]});return points;
    }
    // A branch must keep touching its main stroke after that stroke moves.
    // Ease the correction over the last `reach` font units so snapping the
    // contact cannot introduce a new kink or a tiny unstitched gap. Contacts
    // are found on the original lines, measured on `reference`, applied to `result`.
    function snapContacts(lines,reference,result,reach,limit){
      lines.forEach((line,index)=>[0,1].forEach(end=>{
        const p=end?line[line.length-1]:line[0];let contact=null,best=Infinity;
        lines.forEach((other,j)=>{
          if(j===index||closestStrokePoint(p,[other]).distance>.65)return;
          const hit=closestStrokePoint(p,[reference[j]]);if(hit.distance<best){best=hit.distance;contact=hit.point;}
        });
        if(!contact||best>limit)return;
        const current=result[index],arc=penArc(reference[index]),fade=Math.min(reach,arc.length/2),q=current[end?current.length-1:0],offset={x:contact.x-q.x,y:contact.y-q.y};
        for(let i=0;i<current.length;i++){
          const distance=end?arc.length-arc.s[i]:arc.s[i];if(distance>=fade||!fade)continue;
          const t=1-distance/fade,weight=t*t*(3-2*t);current[i].x+=offset.x*weight;current[i].y+=offset.y*weight;
        }
      }));
    }
    function smoothPenPaths(lines,step){
      const smoothed=lines.map(line=>smoothPenPath(line,step)),result=smoothed.map(line=>line.map(p=>({...p})));
      snapContacts(lines,smoothed,result,12,4);
      return result;
    }
    // Recenter every pen path on the rasterized ink of the whole word. Each
    // point slides along its normal to the middle of the stroke it sits in.
    // Where two brush strokes overlap, that span is wider than one stroke,
    // so the point keeps to its own side: half a stroke in from the nearer
    // edge. Branch ends are held still, then eased back onto their stems.
    function centerPenPaths(lines,field){
      const {w,h,ink,ox,oy}=field;
      const inside=(x,y)=>{const ix=Math.round(x+ox),iy=Math.round(y+oy);return ix>0&&ix<w-1&&iy>0&&iy<h-1&&ink[iy*w+ix]===1;};
      const isClosed=line=>line.length>3&&Math.hypot(line[0].x-line[line.length-1].x,line[0].y-line[line.length-1].y)<.6;
      const normals=line=>{
        const n=line.length,closed=isClosed(line),m=n-1;
        return line.map((p,i)=>{const a=closed?line[((i-3)%m+m)%m]:line[Math.max(0,i-3)],b=closed?line[(i+3)%m]:line[Math.min(n-1,i+3)],chord=Math.hypot(b.x-a.x,b.y-a.y),len=chord||1;return{nx:-(b.y-a.y)/len,ny:(b.x-a.x)/len,chord};});
      };
      const span=(p,nn)=>{let l=0,r=0;while(l<60&&inside(p.x-nn.nx*l,p.y-nn.ny*l))l+=.25;while(r<60&&inside(p.x+nn.nx*r,p.y+nn.ny*r))r+=.25;return{l,r};};
      const result=lines.map(line=>line.map(p=>({...p})));
      // A stroke's own width is its thinnest nearby span: a brush stroke
      // widens slowly, an overlap suddenly. Pacifico's upstrokes run much
      // thinner than its downstrokes, so a median would let a merged valley
      // pass for a single stroke. The word-wide median is only a fallback.
      const spans=result.map(line=>{const nn=normals(line);return line.map((p,i)=>{const s=span(p,nn[i]);return s.l+s.r;});});
      const sorted=spans.flat().filter(s=>s>0&&s<120).sort((a,b)=>a-b);if(!sorted.length)return result;const nominal=strokeWidth=sorted[sorted.length>>1];
      const widths=spans.map(line=>line.map((s,i)=>{
        const near=[];for(let j=Math.max(0,i-16);j<=Math.min(line.length-1,i+16);j++)if(line[j]>0)near.push(line[j]);
        near.sort((a,b)=>a-b);return near.length?Math.min(near[Math.floor(near.length*.15)],nominal*1.15):nominal;
      }));
      // A point is measured only where that is reliable: inside a single
      // stroke, with both edges within a stroke of it (a ray that runs
      // lengthwise down a merged stem is no cross-section), with a
      // well-defined tangent. Across overlaps and merges the
      // shift is interpolated from the reliable neighbours, so those
      // stretches move with their surroundings and keep the hand-tuned pen
      // topology. Around a hairpin apex (a vanishing chord) both legs share
      // one merged blob; that turn moves rigidly, by the mean of its legs'
      // shifts, so the pen's turn keeps its drawn width instead of closing
      // into a knot. Ends move too, so a join cannot hook.
      // A hairpin is wherever the path doubles back on itself within a
      // stroke's width: the apex, and both legs for as long as they share
      // one merged blob (the first hump of an m is one stroke wide). Two
      // points are on opposite legs when they are close in space but the
      // path runs the other way there; neighbours along a curve never are.
      const hairpins=result.map(line=>{
        const n=line.length,flags=new Uint8Array(n),reach=nominal*.6,nn=normals(line),cells=new Map();
        nn.forEach((v,i)=>{if(v.chord<2)for(let k=Math.max(0,i-3);k<=Math.min(n-1,i+3);k++)flags[k]=1;});
        const key=(x,y)=>Math.floor(x/reach)*65536+Math.floor(y/reach);
        line.forEach((p,i)=>{const k=key(p.x,p.y);(cells.get(k)||cells.set(k,[]).get(k)).push(i);});
        line.forEach((p,i)=>{for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(const j of cells.get(key(p.x+dx*reach,p.y+dy*reach))||[]){
          if(j<i+4||Math.hypot(p.x-line[j].x,p.y-line[j].y)>=reach)continue;
          if(nn[i].nx*nn[j].nx+nn[i].ny*nn[j].ny<-.5)flags[i]=flags[j]=1;
        }});
        return flags;
      });
      // Once the smoothing passes are over, stop as soon as a pass moves
      // nothing by more than a twentieth of a pixel.
      let maxShift=0;
      for(let pass=0;pass<10&&!(pass>7&&maxShift<.05);pass++){maxShift=0;result.forEach((line,index)=>{
        if(line.length<4)return;const nn=normals(line),closed=isClosed(line),n=line.length,hairpin=hairpins[index];
        const shift=line.map((p,i)=>{
          if(p.fixed)return{x:0,y:0};
          if(hairpin[i]||!inside(p.x,p.y))return null;
          const {l,r}=span(p,nn[i]);if(l+r>widths[index][i]*1.3||Math.max(l,r)>nominal*.9)return null;
          const d=Math.max(-2,Math.min(2,(r-l)/2));return{x:nn[i].nx*d,y:nn[i].ny*d};
        });
        const measured=shift.map(s=>!!s);if(!measured.includes(true))return;
        for(let i=0;i<n;){
          if(shift[i]){i++;continue;}
          let j=i;while(j<n&&!shift[j])j++;
          const sa=i>0?shift[i-1]:null,sb=j<n?shift[j]:null;let rigid=!sa||!sb;
          for(let k=i;k<j;k++)if(hairpin[k])rigid=true;
          if(rigid){
            const v=sa&&sb?{x:(sa.x+sb.x)/2,y:(sa.y+sb.y)/2}:(sa||sb);
            for(let k=i;k<j;k++)shift[k]=v;
            for(let k=0;k<8;k++)for(const q of [i-1-k,j+k]){
              if(q<0||q>=n||!measured[q]||line[q].fixed)continue;const u=(8-k)/9;
              shift[q]={x:shift[q].x*(1-u)+v.x*u,y:shift[q].y*(1-u)+v.y*u};
            }
          }else for(let k=i;k<j;k++){const t=(k-i+1)/(j-i+1);shift[k]={x:sa.x+(sb.x-sa.x)*t,y:sa.y+(sb.y-sa.y)*t};}
          i=j;
        }
        line.forEach((p,i)=>{p.x+=shift[i].x;p.y+=shift[i].y;maxShift=Math.max(maxShift,Math.abs(shift[i].x),Math.abs(shift[i].y));});
        if(closed)line[line.length-1]={...line[0]};
        if(pass<7){const old=line.map(p=>({...p}));for(let i=1;i<line.length-1;i++){if(line[i].fixed)continue;line[i].x=(old[i-1].x+old[i].x*2+old[i+1].x)/4;line[i].y=(old[i-1].y+old[i].y*2+old[i+1].y)/4;}}
      });}
      snapContacts(lines,result.map(line=>line.map(p=>({...p}))),result,12,8);
      return result;
    }
    // A monogram is laid out by ink, not by advance width: each initial is slid along until the
    // closest its ink comes to the previous letter's ink, on any row, is INITIALS_GAP. That reads
    // as the same spacing in every face, whatever its side bearings or swashes.
    function monogramLayout(measure){
      const chars=[...state.text].filter(ch=>ch.trim()),layout=[],right=new Map(),prevInk=[];let bbox=null,prevStroke=0;
      for(const ch of chars){
        const m=measure.measureText(ch),f=makeFontField(ch,m),rows=new Map();
        // Each row's ink runs; the outer edges are pulled in to the middle of their stroke (capped at the
        // face's own stroke width, so a crossbar still ends where it ends) because the chain is sewn down
        // the centreline at its own width: Pacifico's fat strokes and Petit's hairlines stitch the same.
        const rowRuns=[],widths=[];for(let y=0;y<f.h;y++){const runs=[];for(let x=0;x<f.w;x++)if(f.ink[y*f.w+x]){if(runs.length&&runs[runs.length-1][1]===x-1)runs[runs.length-1][1]=x;else runs.push([x,x]);}if(runs.length){rowRuns.push([y,runs]);for(const [a,b] of runs)if(b-a<60)widths.push(b-a+1);}}
        widths.sort((a,b)=>a-b);const stroke=widths[widths.length>>1]||1;
        for(const [y,runs] of rowRuns){const [a0,b0]=runs[0],[a1,b1]=runs[runs.length-1];rows.set(y-f.oy,[a0+Math.min(b0-a0+1,stroke)/2-f.ox,b1-Math.min(b1-a1+1,stroke)/2-f.ox]);}
        let x=0;if(layout.length){x=-Infinity;for(const [y,[lo]] of rows){const r=right.get(y);if(r!==undefined)x=Math.max(x,r+INITIALS_GAP-lo);}if(!isFinite(x)){const b=bbox;x=b.right+INITIALS_GAP-Math.min(...[...rows.values()].map(v=>v[0]));}}
        // Then in two dimensions: a crossbar sweeping over the next letter's swash is as close as a stem
        // beside it. The letter slides on until no stitch of it comes within `need` of the earlier ink.
        const pts=[];for(const [y,runs] of rowRuns){if(y%2)continue;for(const [a,b] of runs)for(let px=a;px<=b;px+=2)pts.push([px-f.ox,y-f.oy]);}
        if(layout.length&&prevInk.length){
          const need=Math.max(2,STITCH_GAP+CHAIN_WIDTH-(stroke+prevStroke)/2),G=2000,GH=600,OX=400,OY=350;
          // The distance from every cell to the earlier letters' ink (a two-pass chamfer map). `x0..x1, y0..y1` is the part of
          // the 2000 x 600 grid that is worked out: the whole grid, or (d, 2026-12-13, for speed) only the rectangle holding all
          // of that ink and every cell this letter can be tested at. A shortest chamfer path between two cells never leaves the
          // rectangle they span, so the values inside are the same either way.
          const mapOver=(x0,x1,y0,y1)=>{const RW=x1-x0+1,RH=y1-y0+1,dt=new Float32Array(RW*RH).fill(1e9);
            for(const [px,py] of prevInk){const gx=px+OX,gy=py+OY;if(gx>=0&&gx<G&&gy>=0&&gy<GH)dt[(gy-y0)*RW+(gx-x0)]=0;}
            for(let y=0;y<RH;y++)for(let gx=0;gx<RW;gx++){const i=y*RW+gx;let v=dt[i];if(gx)v=Math.min(v,dt[i-1]+1);if(y){v=Math.min(v,dt[i-RW]+1);if(gx)v=Math.min(v,dt[i-RW-1]+1.414);if(gx<RW-1)v=Math.min(v,dt[i-RW+1]+1.414);}dt[i]=v;}
            for(let y=RH-1;y>=0;y--)for(let gx=RW-1;gx>=0;gx--){const i=y*RW+gx;let v=dt[i];if(gx<RW-1)v=Math.min(v,dt[i+1]+1);if(y<RH-1){v=Math.min(v,dt[i+RW]+1);if(gx<RW-1)v=Math.min(v,dt[i+RW+1]+1.414);if(gx)v=Math.min(v,dt[i+RW-1]+1.414);}dt[i]=v;}
            return{dt,RW,x0,x1,y0,y1,miss:false,full:x0===0&&x1===G-1&&y0===0&&y1===GH-1};};
          // The smallest rectangle that is safe: all the ink that lies on the grid, and for each stitch point of this letter the
          // cells from where it starts to 240 steps on (the most the loop below can move it), two cells to spare on each side.
          let bx0=G,bx1=-1,by0=GH,by1=-1,whole=!Number.isFinite(x);const grow=(gx,gy)=>{if(gx<bx0)bx0=gx;if(gx>bx1)bx1=gx;if(gy<by0)by0=gy;if(gy>by1)by1=gy;};
          for(const [px,py] of prevInk){if(!Number.isInteger(px)||!Number.isInteger(py)){whole=true;break;}const gx=px+OX,gy=py+OY;if(gx>=0&&gx<G&&gy>=0&&gy<GH)grow(gx,gy);}
          const inkOnGrid=bx1>=0;
          if(!whole)for(const [px,py] of pts){if(!Number.isInteger(px)||!Number.isInteger(py)){whole=true;break;}const gy=py+OY;if(gy<0||gy>=GH)continue;const a=Math.max(0,Math.round(px+x)+OX-2),b=Math.min(G-1,Math.round(px+x+240)+OX+2);if(a<=b){grow(a,gy);grow(b,gy);}}
          let map=whole||!inkOnGrid?mapOver(0,G-1,0,GH-1):mapOver(bx0,bx1,by0,by1);
          const minAt=xx=>{let m=1e9;for(const [px,py] of pts){const gx=Math.round(px+xx)+OX,gy=py+OY;if(gx<0||gx>=G||gy<0||gy>=GH)continue;if(!map.full&&(gx<map.x0||gx>map.x1||gy<map.y0||gy>map.y1)){map.miss=true;continue;}const v=map.dt[(gy-map.y0)*map.RW+(gx-map.x0)];if(v<m)m=v;}return m;};
          // (Over the whole grid no cell is ever skipped, so that path reads exactly what the old code read, whatever the numbers. Review, 2026-12-13.)
          const x00=x;let guard=0;while(minAt(x)<need&&guard++<240)x+=1;
          // A test cell fell outside the rectangle (not expected): do it again over the whole grid, exactly as before.
          if(map.miss){map=mapOver(0,G-1,0,GH-1);x=x00;guard=0;while(minAt(x)<need&&guard++<240)x+=1;}
        }
        layout.push([ch,x]);for(const [y,[,hi]] of rows)right.set(y,Math.max(right.get(y)??-Infinity,x+hi));
        for(const [px,py] of pts)prevInk.push([Math.round(px+x),py]);prevStroke=stroke;
        const l=x-m.actualBoundingBoxLeft,r=x+m.actualBoundingBoxRight;bbox=bbox?{left:Math.min(bbox.left,l),right:Math.max(bbox.right,r),ascent:Math.max(bbox.ascent,m.actualBoundingBoxAscent),descent:Math.max(bbox.descent,m.actualBoundingBoxDescent)}:{left:l,right:r,ascent:m.actualBoundingBoxAscent,descent:m.actualBoundingBoxDescent};
      }
      return{layout,metrics:{width:bbox.right,actualBoundingBoxLeft:-bbox.left,actualBoundingBoxRight:bbox.right,actualBoundingBoxAscent:bbox.ascent,actualBoundingBoxDescent:bbox.descent}};
    }
    // Split only substitutions that cannot be aligned with the single-glyph
    // centerlines. Measure the same runs used by the ink mask and font guide.
    // Boucherie substitutes just x/z for the entire pair. Pacifico moves
    // the j of fj away from its hand-drawn stem and dot.
    function splitLayout(ctx){
      const face=fonts[state.font].name;
      const boundary=face==='Boucherie'?/[BDFQTVW ,.'-](?=[xz])/g:face==='Pacifico'?/f(?=j)/g:null;
      if(!boundary)return null;
      const cuts=Array.from(state.text.matchAll(boundary),m=>m.index+1);
      if(!cuts.length)return null;
      const layout=[],origins=[];
      let start=0,x=0,left=0,right=0,up=0,down=0;
      for(const end of [...cuts,state.text.length]){
        const run=state.text.slice(start,end),m=ctx.measureText(run);
        layout.push([run,x]);
        let prefix='';
        for(const c of run){
          prefix+=c;
          origins.push(x+ctx.measureText(prefix).width-ctx.measureText(c).width);
        }
        left=Math.max(left,m.actualBoundingBoxLeft-x);right=Math.max(right,x+m.actualBoundingBoxRight);
        up=Math.max(up,m.actualBoundingBoxAscent);down=Math.max(down,m.actualBoundingBoxDescent);
        x+=m.width;start=end;
      }
      return {layout,origins,metrics:{width:x,actualBoundingBoxLeft:left,actualBoundingBoxRight:right,actualBoundingBoxAscent:up,actualBoundingBoxDescent:down}};
    }

    // After the graph is paired, a tiny connector can be sewn twice. Remove
    // it only if one longer stroke covers the entire fragment, including
    // both tips. A gap between separate strokes must keep its bridge.
    function removeCoveredJoins(lines){
      const lengths=lines.map(line=>penArc(line).length);
      return lines.filter((line,i)=>{
        if(lengths[i]>8||line.some(p=>p.isDot))return true;
        const arc=penArc(line),steps=Math.max(1,Math.ceil(arc.length*2));
        return !lines.some((other,j)=>{
          if(lengths[j]<=8||closestStrokePoint(line[0],[other]).distance>.8)return false;
          for(let k=1;k<=steps;k++){
            if(closestStrokePoint(penPoint(arc,arc.length*k/steps),[other]).distance>.8)return false;
          }
          return true;
        });
      });
    }

    // A rising Pacifico exit can take a short downhill detour to the foot
    // of i or j. Start at the bottom of the flourish and land on the side
    // of the upright. Preserve the original route if the rise leaves the ink.
    function riseToStem(prev,strokes,origin,onInk){
      const tail=prev.paths.find(l=>Math.hypot(l.at(-1).x-prev.exit.x,l.at(-1).y-prev.exit.y)<1);
      if(!tail||!strokes[0]||strokes[0][0].isDot)return false;
      let k=tail.length-1;
      while(k>0&&tail[k-1].y>=tail[k].y-.001&&tail[k-1].x<tail[k].x)k--;
      const p=tail[k],q=closestStrokePoint({x:origin+19,y:-34},[strokes[0]]).point;
      const w=q.x-p.x,h=p.y-q.y;
      if(!k||p.y-prev.exit.y<7||w<20||w>60||h<18||h>38)return false;
      const n=Math.ceil(Math.hypot(w,h)),rise=[];
      for(let a=1;a<=n;a++){
        const t=a/n,u=1-t;
        const x=p.x*u**3+3*(p.x+w*.38)*u*u*t+3*(q.x-w*.30)*u*t*t+q.x*t**3;
        const y=p.y-h*t*t*(1.2-.2*t);
        if(!onInk(x,y))return false;
        rise.push({x,y,fixed:true});
      }
      tail.splice(k+1,tail.length,...rise);
      return true;
    }

    // Use the same yarn and pitch in cloth pixels whichever face is active.
    // Measure the widest and tallest choices once per spelling, so a long
    // name can still use finer links. Actual letter placement stays per face.
    let yarnFit=null;
    function yarnScale(){
      if(!yarnFit||yarnFit.text!==state.text||yarnFit.version!==hanVersion){
        const ctx=document.createElement('canvas').getContext('2d');
        let width=360,height=90;
        for(const f of fonts){
          if(f.pending||f.unavailable)continue;
          ctx.font='180px "'+f.family+'","Threadwork Han"';
          ctx.letterSpacing=(f.tracking||0)+'px';
          const m=ctx.measureText(state.text);
          width=Math.max(width,m.actualBoundingBoxLeft+m.actualBoundingBoxRight);
          height=Math.max(height,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent);
        }
        yarnFit={text:state.text,version:hanVersion,width,height};
      }
      return Math.min(fitWidth()/yarnFit.width,410/yarnFit.height,2.1);
    }

    // Browser shaping determines visual order, positions and contextual
    // forms in Arabic and Hebrew. Adding isolated LTR glyphs loses letters.
    const usesBidi=text=>/[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(text);
    let monogram=null,spaced=null,incompleteWord=false;
    function makeGeometry(){
      // A Chinese character whose font is still on its way: keep what is on the cloth and rebuild once it is in.
      const han=hanLoad(state.text);if(han){if(!hanRetry){hanRetry=true;han.then(()=>{hanRetry=false;if(ready){makeGeometry();requestRender();}});}return;}
      paths=[];geometry=null;monogram=null;spaced=null;incompleteWord=false;
      if(!state.text.trim())return;
      const bidi=usesBidi(state.text);
      const measure=applyFont(document.createElement('canvas').getContext('2d'));
      if(initials())monogram=monogramLayout(measure);
      // A face may give single letter pairs extra room (`pairs:{rt:7}`, font units): Petit's r ran into the bar of a
      // following t (d, 2026-11-25, "Carter"). Only words that contain such a pair take this path; every letter keeps
      // the position it had, and the letters after the pair move right by the extra room.
      spaced=null;
      {const pairs=!bidi&&!monogram&&fonts[state.font].pairs,chars=[...state.text];
        if(pairs&&chars.some((ch,i)=>i&&pairs[chars[i-1]+ch])){
          let extra=0,pre='';const layout=chars.map((ch,i)=>{if(i)extra+=pairs[chars[i-1]+ch]||0;const x=measure.measureText(pre+ch).width-measure.measureText(ch).width+extra;pre+=ch;return[ch,x];});
          const m=measure.measureText(state.text);
          spaced={layout,metrics:{width:m.width+extra,actualBoundingBoxLeft:m.actualBoundingBoxLeft,actualBoundingBoxRight:m.actualBoundingBoxRight+extra,actualBoundingBoxAscent:m.actualBoundingBoxAscent,actualBoundingBoxDescent:m.actualBoundingBoxDescent}};
        }}
      if(!bidi&&!monogram&&!spaced)spaced=splitLayout(measure);
      const field=monogram?makeFontField(state.text,monogram.metrics,monogram.layout):spaced?makeFontField(state.text,spaced.metrics,spaced.layout):makeFontField(state.text,measure.measureText(state.text));let prefix='',previous=null,placed=0;
      // An unjoined face can be thinned as one piece of ink: where tight tracking runs one letter into the next
      // (Petit's a-tail into the x), the skeleton then has a real junction there instead of two stroke ends
      // patched together afterwards. Initials keep the per-letter path (their spacing rules need each glyph).
      const wordSkel=!monogram&&!connected()&&fonts[state.font].wordSkeleton;
      if(bidi)paths=traceGlyph(state.text,measure.measureText(state.text));
      else if(wordSkel)paths=wordCenterlines(state.text,measure.measureText(state.text));
      else for(const [index,character] of [...state.text].entries()){
        const metrics=measure.measureText(character),origin=monogram?(character.trim()?monogram.layout[placed][1]:0):spaced?(spaced.origins?spaced.origins[index]:spaced.layout[index][1]):measure.measureText(prefix+character).width-metrics.width;prefix+=character;
        if(!character.trim()){previous=null;continue;}placed++;
        const last=!(state.text[index+1]||'').trim()||!connected();
        // The hand-traced masters belong to Pacifico; every other face is
        // thinned from its own ink and then recentred like the rest.
        const master=fonts[state.font].family==='Pacifico'?strokeMasters[character]:(fontMasters[fonts[state.font].family]||{})[character];
        const local=master&&!master.native?master.d.map((d,i)=>{const line=sampleStroke(d);if(master.fixed&&master.fixed.includes(i))line.forEach(q=>q.fixed=true);return line;}).concat(master.dot?[knot(master.dot[0],master.dot[1],5).map(q=>({...q,isDot:true}))]:[]):wordCenterlines(character,metrics);
        // A master's `tail` is where the pen stops when no letter follows:
        // a joined stroke leaves at the exit, a final one runs on to the tail.
        if(master&&master.tail&&last){const end=p=>Math.hypot(p.x-master.exit[0],p.y-master.exit[1]);const near=line=>Math.min(end(line[0]),end(line[line.length-1]));const line=local.reduce((a,b)=>near(b)<near(a)?b:a);if(end(line[0])<end(line[line.length-1]))line.reverse();line.push({x:master.tail[0],y:master.tail[1]});}
        // A stroke the glyph has on its own but the word does not (a contextual alternate dropped it,
        // as Espiritu drops the hook of an s after a capital) would stitch into bare cloth; leave it out.
        const onInk=(x,y)=>{const ix=Math.round(x+field.ox),iy=Math.round(y+field.oy);return ix>=0&&ix<field.w&&iy>=0&&iy<field.h&&field.ink[iy*field.w+ix]===1;};
        const glyphPaths=local.map(line=>line.map(p=>({...p,x:p.x+origin}))).filter(line=>line.filter(p=>onInk(p.x,p.y)).length>=line.length*.5);
        if(!glyphPaths.length){incompleteWord=true;previous=null;continue;}
        let entry,exit;
        if(master){entry={x:master.entry[0]+origin,y:master.entry[1]};exit={x:master.exit[0]+origin,y:master.exit[1]};}
        else{
          const points=glyphPaths.flat();entry=points.reduce((a,b)=>b.x+Math.abs(b.y+25)*.2<a.x+Math.abs(a.y+25)*.2?b:a,points[0]);
          exit=points.reduce((a,b)=>b.x-Math.abs(b.y+15)*.8>a.x-Math.abs(a.y+15)*.8?b:a,points[0]);
        }
        entry=closestStrokePoint(entry,glyphPaths).point;exit=closestStrokePoint(exit,glyphPaths).point;
        if(previous&&entry&&connected()){
          const points=previous.paths.concat(glyphPaths).flat(),bounds={x0:Math.min(...points.map(p=>p.x)),x1:Math.max(...points.map(p=>p.x)),y0:Math.min(...points.map(p=>p.y)),y1:Math.max(...points.map(p=>p.y))};
          // The entry is wherever the word's own ink leads from the previous exit: every end of this
          // letter's strokes is tried, and the route that covers the most ink nothing else stitches wins
          // (shortest on a tie). Espiritu's s after a capital enters at the top of its body through a
          // long hairline, not at the bottom curl the position heuristic picks.
          const unstitched=route=>route.filter(p=>closestStrokePoint(p,glyphPaths).distance>5.5&&closestStrokePoint(p,previous.paths).distance>2.5).length;
          // A master's dot (the knot over an i or j) is never somewhere a join lands: after an l, whose loop
          // passes close to it, the route to the dot used to win and the thread ran from the l across to the dot.
          const candidates=[entry];for(const line of glyphPaths){if(line[0]&&line[0].isDot)continue;for(const p of [line[0],line[line.length-1]])if(!candidates.some(c=>Math.hypot(c.x-p.x,c.y-p.y)<3))candidates.push(p);}
          let best=null;
          for(const c of candidates){const route=connectStrokes(previous.exit,c,field,bounds);if(!route.length)continue;const score=unstitched(route);if(!best||score>best.score+2||(Math.abs(score-best.score)<=2&&route.length<best.route.length))best={c,route,score};}
          if(best)entry=best.c;
          let connector=best?best.route:connectStrokes(previous.exit,entry,field,bounds);
          // Stop as soon as the connector meets the next pen stroke. Drawing
          // the rest of a brush-font join would duplicate its downstroke.
          let landed=null;
          for(let k=1;k<connector.length;k++){
            const p=connector[k];if(p.x<origin-5)continue;
            const hit=closestStrokePoint(p,glyphPaths);
            if(hit.distance<5.5){connector=connector.slice(0,k);connector.push(hit.point);landed=hit;break;}
          }
          // Discard any initial route that merely retraces the previous
          // glyph, then begin exactly on its last contact with the join.
          let leave=0,from=connector[0];
          for(let k=0;k<connector.length-1;k++){
            const hit=closestStrokePoint(connector[k],previous.paths);
            if(hit.distance<2.5){leave=k;from=hit.point;}
          }
          // A very short join can be trimmed down to its start; keep a
          // straight segment to the entry so the chain never breaks.
          if(connector.length>1){connector=[from,...connector.slice(leave+1)];if(connector.length<2)connector.push({...entry});}
          // A join that lands part-way along the next letter's own lead-in (Damion's x begins under the a's
          // tail) leaves the lead-in's start as a short free stub lying in ink the a already stitches: sewn, it
          // doubles the tail and knots at both ends. A stub of up to 30 units that runs its whole length through
          // the previous letter's ink is dropped, and the join is sewn as one sweep, from a stroke width back on
          // the exit stroke to a stroke width into the lead-in along both strokes' own directions, so the chain
          // runs a → x unbroken. Where no sweep can be laid (the exit is mid-stroke, the strokes head apart, or
          // it would leave the ink) only the stub is cut and the join still meets the lead-in end to end.
          if(landed&&landed.line&&connector.length>1){const O=landed.line,L=landed.point,j=landed.index,n=O.length,arcOf=(i0,i1)=>{let t=0;for(let i=i0+1;i<=i1;i++)t+=Math.hypot(O[i].x-O[i-1].x,O[i].y-O[i-1].y);return t;};
            const arcs=[arcOf(0,j-1)+Math.hypot(L.x-O[j-1].x,L.y-O[j-1].y),Math.hypot(O[j].x-L.x,O[j].y-L.y)+arcOf(j,n-1)];
            // The stub is the side of the stroke beyond the landing whose far end is free (the other side runs on
            // into the letter); where both are free the shorter one.
            const isFree=s=>{const t=s?O[n-1]:O[0];return Math.hypot(O[0].x-O[n-1].x,O[0].y-O[n-1].y)>1&&glyphPaths.every(l=>l===O||closestStrokePoint(t,[l]).distance>1);};
            let side=-1;for(const s of [0,1])if(arcs[s]>1&&arcs[s]<=30&&isFree(s)&&(side<0||arcs[s]<arcs[side]))side=s;
            const stub=side<0?0:arcs[side],tip=side?O[n-1]:O[0];
            const inkRun=(p,q)=>{const d=Math.hypot(q.x-p.x,q.y-p.y),m=Math.max(1,Math.ceil(d));for(let i=0;i<=m;i++){const t=i/m;if(!onInk(p.x+(q.x-p.x)*t,p.y+(q.y-p.y)*t))return false;}return true;};
            const doubled=p=>{const h=closestStrokePoint(p,previous.paths);return h.distance<12&&inkRun(p,h.point);};
            const samples=[tip],pts=side?O.slice(j):O.slice(0,j).reverse();let acc=0;for(let i=1;i<pts.length;i++){acc+=Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);if(acc>=3){samples.push(pts[i]);acc=0;}}
            // The stub is spare only while the previous letter's thread reaches as far as the stub does. Where that
            // stroke stops short of the tip (Damion's o ends its tail just under the top of the i's stem, so the
            // stem lost its top after an o and after nothing else), the stub is the only thread that gets to the
            // end of the ink. Walk on from the tip, in the stub's own direction, to the edge of the ink: if that
            // edge is itself out of the previous letter's reach (the same 12 units that make a stub `doubled`),
            // the ink there would be left bare, and the stub stays.
            const reaches=()=>{const back=pts.length>4?pts[pts.length-5]:L;let dx=tip.x-back.x,dy=tip.y-back.y;const dl=Math.hypot(dx,dy);if(dl<.5)return false;dx/=dl;dy/=dl;
              let e=0;while(e<24&&onInk(tip.x+dx*(e+1),tip.y+dy*(e+1)))e++;if(e<3)return false;
              return closestStrokePoint({x:tip.x+dx*e,y:tip.y+dy*e},previous.paths).distance>=12;};
            // Damion's h has a real foot below a side contact (e.g. Cash).
            const stemFoot=fonts[state.font].name==='Damion'&&character==='h'&&tip.y>L.y;
            if(side>=0&&!stemFoot&&samples.every(doubled)&&!reaches()){
              if(side){O.splice(j);O.push({...L});}else{O.splice(0,j);O.unshift({...L});}
              const ex=previous.exit,atExit=(l,e)=>Math.hypot(l[e?l.length-1:0].x-ex.x,l[e?l.length-1:0].y-ex.y)<.6,EL=previous.paths.find(l=>l.length>=8&&(atExit(l,1)||atExit(l,0))&&Math.hypot(l[0].x-l[l.length-1].x,l[0].y-l[l.length-1].y)>1);
              if(EL){const eEnd=atExit(EL,1)?1:0,kP=alongStroke(EL,eEnd,8),kPt=alongStroke(EL,eEnd,12),kQ=alongStroke(O,side,8),kQt=alongStroke(O,side,12),unit=(x,y)=>{const l=Math.hypot(x,y)||1;return{x:x/l,y:y/l};};
                const tE=unit(EL[kP].x-EL[kPt].x,EL[kP].y-EL[kPt].y),tS=unit(O[kQt].x-O[kQ].x,O[kQt].y-O[kQ].y);
                let sweep=kP!==kPt&&kQ!==kQt&&tE.x*tS.x+tE.y*tS.y>.5?penSweep(EL[kP],tE,O[kQ],tS):null;if(sweep&&sweep.some(s=>!onInk(s.x,s.y)))sweep=null;
                if(sweep){if(eEnd)EL.splice(kP+1);else EL.splice(0,kP);if(side)O.splice(kQ+1);else O.splice(0,kQ);connector=[{...EL[eEnd?EL.length-1:0]},...sweep,{...O[side?O.length-1:0]}];}
              }
            }
          }
          if(fonts[state.font].name==='Pacifico'&&/^[celtx]$/.test(previous.character)&&
              (character==='i'||character==='j')&&connector.length>1&&
              connector.at(-1).y>connector[0].y+3&&riseToStem(previous,glyphPaths,origin,onInk))connector=[];
          if(connector.length>1)paths.push(connector);
        }
        paths.push(...glyphPaths);previous={exit,paths:glyphPaths,character};
      }
      // Corner cutting is sampled relative to the stroke, so a tight turn in
      // a fine monoline face is rounded no more than one in a brush face.
      paths=joinPenPaths(paths,false);if(!connected())trimOverlaps(paths,4.5,field);if(fonts[state.font].extendEnds)extendEnds(paths,field);paths=centerPenPaths(paths,field);weldBareInk(paths,bareInkPaths(paths,field));paths=smoothPenPaths(paths,Math.max(3,Math.min(10,strokeWidth*.42)));
      if(connected())paths=removeCoveredJoins(paths);
      let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;for(const line of paths)for(const p of line){x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y);}
      // Optical centring: a heavy capital at one end and a thin flick at the other make a box-centred
      // word look shifted, so the centre is taken halfway between the box centre and the ink centroid.
      if(paths.length){let sx=0,n=0;paths.forEach(l=>l.forEach(p=>{sx+=p.x;n++;}));geometry={cx:((x0+x1)/2+sx/n)/2,cy:(y0+y1)/2,width:x1-x0,height:y1-y0};}
    }
    // A letter's thinned skeleton depends only on the face and the
    // character, never on its neighbours, so it is traced once per face
    // and reused. Joins, centring and the fit still run on the whole word.
    const skeletons=new Map();
    // Thinning stops about half a stroke width short of every stroke end. For a
    // monoline face the hand clearly runs to the edge of the ink, so once the
    // connectors are joined, each end still open walks on through the ink, a unit
    // at a time, nudged back to the middle of the stroke so a curling flick is
    // followed round. The stroke's own width is measured a little way back from
    // the end; an end that already sits in a wider blob is a junction with another
    // stroke and is left alone, and the walk stops as soon as the ink widens, runs
    // out, or has gone a stroke width.
    function extendEnds(lines,field){
      const {w,h,ink,ox,oy}=field,inside=(x,y)=>{const ix=Math.round(x+ox),iy=Math.round(y+oy);return ix>=0&&ix<w&&iy>=0&&iy<h&&ink[iy*w+ix]===1;};
      const span=(x,y,nx,ny)=>{let l=0,r=0;while(l<24&&inside(x-nx*l,y-ny*l))l+=.5;while(r<24&&inside(x+nx*r,y+ny*r))r+=.5;return{l,r};};
      // Two ends that already meet (a join landing on the next stroke, or one stroke of a letter running into
      // the next) are left alone: walking both on would stitch the same ink twice and tie a knot (Petit a→z).
      const ends=[];for(const l of lines)if(l.length)ends.push({line:l,x:l[0].x,y:l[0].y},{line:l,x:l[l.length-1].x,y:l[l.length-1].y});
      for(const line of lines){
        if(line.length<24||Math.hypot(line[0].x-line[line.length-1].x,line[0].y-line[line.length-1].y)<1)continue;
        for(const side of [0,1]){
          const at=i=>side?line[line.length-1-i]:line[i];
          {const e0=at(0);if(ends.some(q=>q.line!==line&&Math.hypot(q.x-e0.x,q.y-e0.y)<4))continue;}
          let own=Infinity;for(let i=6;i<=18;i+=3){const a=at(i+1),b=at(i-1),q=at(i),l=Math.hypot(b.x-a.x,b.y-a.y)||1,sp=span(q.x,q.y,-(b.y-a.y)/l,(b.x-a.x)/l);if(sp.l+sp.r>0)own=Math.min(own,sp.l+sp.r);}
          if(!isFinite(own))continue;
          const e=at(0),b=at(6);let tx=e.x-b.x,ty=e.y-b.y;const len=Math.hypot(tx,ty)||1;tx/=len;ty/=len;
          const s0=span(e.x,e.y,-ty,tx);if(s0.l+s0.r>own*1.4)continue;
          const added=[];let x=e.x,y=e.y;
          for(let step=0;step<own;step++){
            let qx=x+tx,qy=y+ty;if(!inside(qx,qy))break;
            const nx=-ty,ny=tx,sp=span(qx,qy,nx,ny);if(sp.l+sp.r>own*1.4)break;
            const c=(sp.r-sp.l)/4;qx+=nx*c;qy+=ny*c;
            let dx=qx-x,dy=qy-y;const dl=Math.hypot(dx,dy)||1;tx=tx*.7+dx/dl*.3;ty=ty*.7+dy/dl*.3;const tl=Math.hypot(tx,ty)||1;tx/=tl;ty/=tl;
            added.push({x:qx,y:qy});x=qx;y=qy;
          }
          // The pen's own width covers the last of the ink; stop a little short of the edge.
          added.splice(Math.max(0,added.length-Math.round(own*.2)));
          if(added.length<2)continue;
          if(side)line.push(...added);else line.unshift(...added.reverse());
        }
      }
    }
    // An unjoined face is thinned letter by letter, so where tight tracking runs one letter's stroke on
    // into the next (Petit's a-tail into the z's top bar) both ends are stitched along the same ink and the
    // chain doubles back into a knot. A stroke end that runs along another stroke is cut back (at most 15
    // units) to where they first meet, and snapped onto the other stroke so the two touch exactly once.
    function trimOverlaps(lines,tol,field){
      const inkAt=field?(x,y)=>{const ix=Math.round(x+field.ox),iy=Math.round(y+field.oy);return ix>=0&&ix<field.w&&iy>=0&&iy<field.h&&field.ink[iy*field.w+ix]===1;}:null;
      for(const line of lines){if(line.length<8)continue;const others=lines.filter(l=>l!==line);if(!others.length)continue;
        for(const side of [0,1]){const idx=i=>side?line.length-1-i:i;let cut=0,len=0,hit=null;
          for(let i=0;i<line.length-4;i++){const p=line[idx(i)],h=closestStrokePoint(p,others);if(h.distance>tol)break;if(i>0)len+=Math.hypot(p.x-line[idx(i-1)].x,p.y-line[idx(i-1)].y);if(len>15)break;cut=i;hit=h;}
          if(cut<1||!hit)continue;const snap={...hit.point};
          if(side){line.splice(line.length-cut);line[line.length-1]=snap;}else{line.splice(0,cut);line[0]=snap;}
        }
      }
      // Two stroke ends that stop within a stroke width of each other inside shared ink (the a's tail and
      // the z's start) would cross as two chains; they are pulled together to their midpoint so one runs
      // into the other, the way the hand would.
      // Each entry is one end of a line, and its index is read from the line as it stands NOW. The rules below cut
      // and splice lines as they go; an index stored up front went stale the moment a line was shortened from its
      // start, and the next pair to look at that line's far end read a point that no longer existed. That threw,
      // and the whole word failed to build: every Petit word with a Z in it, and S before f or t. (The assignments
      // to `.i` further down are now no-ops: the setter exists only because this script is strict.)
      const endOf=(l,last)=>({l,last,get i(){return this.last?this.l.length-1:0;},set i(v){}});
      const ends=[];for(const l of lines)if(l.length>=8)ends.push(endOf(l,false),endOf(l,true));
      for(let a=0;a<ends.length;a++)for(let b=a+1;b<ends.length;b++){const A=ends[a],B=ends[b];if(A.gone||B.gone||A.l===B.l)continue;const p=A.l[A.i],q=B.l[B.i],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<.5||d>tol*2.2)continue;
        // Ends that already coincide (a real junction from whole-word thinning) still get the hairpin and detour
        // treatment below; only the pull-together is skipped for them.
        const m={x:(p.x+q.x)/2,y:(p.y+q.y)/2};if(d>=.5){A.l[A.i]={...m};B.l[B.i]={...m};}
        // A hairpin at the merged junction (Petit's x leaves the a's tail backwards for a few units before
        // curving on) reads as a knot: the short nub that doubles back (≤10 units) is cut so the chain runs on.
        const unit=(x,y)=>{const l=Math.hypot(x,y)||1;return{x:x/l,y:y/l};};
        const travel=(L,i)=>{const n=L.length,j=i===0?Math.min(6,n-1):Math.max(n-7,0);return unit(L[i].x-L[j].x,L[i].y-L[j].y);};
        const nubCut=(L,i,v)=>{const n=L.length,step=i===0?1:-1;let arc=0,prev=L[i],k=i;for(let c=1;c<n-4&&c<60;c++){k+=step;const pt=L[k];arc+=Math.hypot(pt.x-prev.x,pt.y-prev.y);prev=pt;if(arc>10)return null;const w=unit(pt.x-m.x,pt.y-m.y);if(w.x*v.x+w.y*v.y>.35)return c;}return null;};
        const vA=travel(A.l,A.i),vB=travel(B.l,B.i);
        // One stroke running on into the next a stroke width to one side (the a's tail into the x's pen-start,
        // both ends now pulled to m) is sewn as one chain, not two chains meeting at a lump: where an end runs
        // into a start and the two are heading the same way, the hand eases across in a single sweep between
        // the points a stroke width back on each. The sweep must keep to the ink (a few units of cloth hide
        // under the chain); failing that the two are simply spliced at m. Two ends meeting (the a's tail and
        // the z's bar, traced towards each other) or a corner are left to the hairpin and detour rules below.
        if(vA.x*vB.x+vA.y*vB.y<=-.35&&(A.i===0)!==(B.i===0)){const E=A.i===0?B:A,S=A.i===0?A:B,EL=E.l,SL=S.l;
          if(Math.hypot(SL[0].x-SL[SL.length-1].x,SL[0].y-SL[SL.length-1].y)>1&&Math.hypot(EL[0].x-EL[EL.length-1].x,EL[0].y-EL[EL.length-1].y)>1){
            const kP=alongStroke(EL,1,12),kPt=alongStroke(EL,1,16),kQ=alongStroke(SL,0,12),kQt=alongStroke(SL,0,16);
            const tE=unit(EL[kP].x-EL[kPt].x,EL[kP].y-EL[kPt].y),tS=unit(SL[kQt].x-SL[kQ].x,SL[kQt].y-SL[kQ].y);
            // Under the chain, half a chain's width (4 units) of cloth either side of the thread never shows.
            const near=(x,y)=>!inkAt||[[0,0],[2.5,0],[-2.5,0],[0,2.5],[0,-2.5],[4,0],[-4,0],[0,4],[0,-4],[2.8,2.8],[-2.8,2.8],[2.8,-2.8],[-2.8,-2.8]].some(([dx,dy])=>inkAt(x+dx,y+dy));
            let sweep=kP!==kPt&&kQ!==kQt&&tE.x*tS.x+tE.y*tS.y>.7?penSweep(EL[kP],tE,SL[kQ],tS):null;if(sweep&&sweep.filter(s=>!near(s.x,s.y)).length>2)sweep=null;
            // The sweep is the hand's own line across the gap: recentring would drag each end of it into the
            // middle of the blob it grazes and put the sideways jog back, so its points are held where they are.
            if(sweep){sweep.forEach(s=>s.fixed=true);EL.splice(kP+1,EL.length,...sweep,...SL.slice(kQ));}else EL.push(...SL.slice(1));
            lines.splice(lines.indexOf(SL),1);for(const e of ends)if(e.l===SL){if(e===S)e.gone=true;else{e.l=EL;e.i=EL.length-1;}}E.gone=true;continue;}}
        if(vA.x*vB.x+vA.y*vB.y>-.35){const cB=nubCut(B.l,B.i,vA),cA=nubCut(A.l,A.i,{x:-vB.x,y:-vB.y});
          const cut=(E,c)=>{if(E.i===0){E.l.splice(0,c);E.l.unshift({...m});}else{E.l.splice(E.l.length-c);E.l.push({...m});E.i=E.l.length-1;}};
          if(cB!==null&&(cA===null||cB<=cA))cut(B,cB);else if(cA!==null)cut(A,cA);}
        // A detour at the junction (the a's tail curls into the x's pen-start nub before the x climbs): where
        // the chain's local direction at the join swings more than ~60° away from where the two strokes are
        // actually heading, it takes the shortest line between them that stays inside the ink (≤12 units a side).
        if(inkAt){const pts=(E,k)=>{const n=E.l.length;return E.i===0?E.l[Math.min(n-1,k)]:E.l[Math.max(0,n-1-k)];};
          const pa=pts(A,12),pb=pts(B,12),overall=unit(pb.x-pa.x,pb.y-pa.y),local=travel(A.l,A.i);
          if(overall.x*local.x+overall.y*local.y<.5){
            const walk=(E,max)=>{const out=[],n=E.l.length,step=E.i===0?1:-1;let arc=0,k=E.i;for(let c=1;c<n-4&&c<120;c++){k+=step;const p=E.l[k];arc+=Math.hypot(p.x-E.l[k-step].x,p.y-E.l[k-step].y);if(arc>max)break;out.push({c,arc,p});}return out;};
            const near=(x,y)=>inkAt(x,y)||inkAt(x+2.5,y)||inkAt(x-2.5,y)||inkAt(x,y+2.5)||inkAt(x,y-2.5);
            // Under an 8-unit chain a few units of bare cloth inside the junction's V never show: up to 4 units may be bridged.
            const clear=(p,q)=>{const d=Math.hypot(q.x-p.x,q.y-p.y),n=Math.max(2,Math.ceil(d));let off=0;for(let i=0;i<=n;i++){const t=i/n;if(!near(p.x+(q.x-p.x)*t,p.y+(q.y-p.y)*t)&&++off>0)return false;}return true;};
            const wa=walk(A,12),wb=walk(B,12);let best=null;
            for(const a of wa)for(const b of wb){const gain=a.arc+b.arc-Math.hypot(b.p.x-a.p.x,b.p.y-a.p.y);if(gain<=1)continue;if(best&&gain<=best.gain)continue;if(clear(a.p,b.p))best={a,b,gain};}
            if(best){const seg=[];const d=Math.hypot(best.b.p.x-best.a.p.x,best.b.p.y-best.a.p.y),n=Math.max(1,Math.ceil(d/1.5));for(let i=1;i<n;i++){const t=i/n;seg.push({x:best.a.p.x+(best.b.p.x-best.a.p.x)*t,y:best.a.p.y+(best.b.p.y-best.a.p.y)*t});}
              // B keeps its stroke from the meeting point on; A ends at the meeting point via the straight line.
              if(B.i===0){B.l.splice(0,best.b.c);}else{B.l.splice(B.l.length-best.b.c);B.i=B.l.length-1;}
              const bp={...(B.i===0?B.l[0]:B.l[B.l.length-1])};
              if(A.i===0){A.l.splice(0,best.a.c);A.l.unshift(...seg.slice().reverse(),bp);}else{A.l.splice(A.l.length-best.a.c);A.l.push(...seg,bp);A.i=A.l.length-1;}}}}}
      // A stroke end that meets another stroke a little way from that stroke's own end (the z's top bar
      // running on past where the diagonal leaves it, the diagonal stopping just short of the bottom bar)
      // is a corner, not a T: the stub beyond the junction (up to 12 units) is cut and the end snapped on.
      const arc=(l,i0,i1)=>{let t=0;for(let i=i0+1;i<=i1;i++)t+=Math.hypot(l[i].x-l[i-1].x,l[i].y-l[i-1].y);return t;};
      for(const line of lines){if(line.length<8)continue;const others=lines.filter(l=>l!==line&&l.length>=8);if(!others.length)continue;
        for(const side of [0,1]){const i=side?line.length-1:0,E=line[i],h=closestStrokePoint(E,others);if(h.distance>tol||!h.line||h.index<1)continue;const O=h.line,q=h.point;
          const toStart=arc(O,0,h.index-1)+Math.hypot(q.x-O[h.index-1].x,q.y-O[h.index-1].y),toEnd=Math.hypot(O[h.index].x-q.x,O[h.index].y-q.y)+arc(O,h.index,O.length-1);
          // The stub itself stays (cutting it leaves bare ink that bareInkPaths would stitch back as a loose
          // piece); the meeting end is snapped onto the stroke so the chains touch in one place.
          if(toStart<=12||toEnd<=12)line[i]={...q};
        }
      }
    }
    function wordCenterlines(character,metrics){
      const key=fonts[state.font].family+'|'+character+(HAN.test(character)?'|'+hanVersion:'');
      if(!skeletons.has(key))skeletons.set(key,traceGlyph(character,metrics));
      return skeletons.get(key).map(line=>line.map(p=>({...p})));
    }
    function traceGlyph(character,metrics){
      const pad=24,left=Math.ceil(Math.max(0,metrics.actualBoundingBoxLeft)),right=Math.ceil(Math.max(0,metrics.actualBoundingBoxRight));
      const ascent=Math.ceil(metrics.actualBoundingBoxAscent),descent=Math.ceil(metrics.actualBoundingBoxDescent);
      const c=document.createElement('canvas');c.width=left+right+pad*2;c.height=ascent+descent+pad*2;
      const m=applyFont(c.getContext('2d',{willReadFrequently:true}));m.fillText(character,pad+left,pad+ascent);
      const w=c.width,h=c.height,data=m.getImageData(0,0,w,h).data,a=new Uint8Array(w*h),pixels=[];
      for(let p=0;p<a.length;p++)if(data[p*4+3]>100){a[p]=1;pixels.push(p);}
      // Contextual cursive shaping must be rasterized as a whole word. Close
      // only tiny enclosed pores at brush joins, which otherwise generate
      // false loops in the medial axis. Real letter counters stay open: a
      // pore is judged against the stroke, so a monoline face's small loop
      // counter (a sixth of a Pacifico stroke across) is never filled.
      const pre=Float32Array.from(a,v=>v?10000:0);
      for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const p=y*w+x;if(a[p])pre[p]=Math.min(pre[p],pre[p-1]+1,pre[p-w]+1);}
      for(let y=h-2;y>0;y--)for(let x=w-2;x>0;x--){const p=y*w+x;if(a[p])pre[p]=Math.min(pre[p],pre[p+1]+1,pre[p+w]+1);}
      const preHalves=[];for(const p of pixels)preHalves.push(pre[p]);preHalves.sort((x,y)=>x-y);const preHalf=preHalves.length?preHalves[preHalves.length>>1]:12;
      const poreMax=Math.min(9,preHalf*.75);
      const holesSeen=new Uint8Array(a.length);
      for(let start=0;start<a.length;start++){
        if(a[start]||holesSeen[start])continue;
        const stack=[start],hole=[];holesSeen[start]=1;let border=false,x0=w,y0=h,x1=0,y1=0;
        while(stack.length){const p=stack.pop(),x=p%w,y=Math.floor(p/w);hole.push(p);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);if(!x||!y||x===w-1||y===h-1)border=true;
          for(const d of [-w,1,w,-1]){const q=p+d;if(q>=0&&q<a.length&&!a[q]&&!holesSeen[q]){holesSeen[q]=1;stack.push(q);}}
        }
        if(!border&&hole.length<110&&Math.min(x1-x0,y1-y0)<poreMax)for(const p of hole){a[p]=1;pixels.push(p);}
      }
      const marks=[],seen=new Uint8Array(a.length),offsets=[-w,-w+1,1,w+1,w,w-1,-1,-w-1];
      for(const start of pixels){
        if(seen[start])continue;const stack=[start],component=[];seen[start]=1;
        let x0=w,y0=h,x1=0,y1=0;
        while(stack.length){const p=stack.pop(),x=p%w,y=Math.floor(p/w);component.push(p);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
          for(const d of offsets)if(a[p+d]&&!seen[p+d]){seen[p+d]=1;stack.push(p+d);}
        }
        // In a Chinese character a small separate piece is a stroke of its own (the 厶 in 魏, the drops of 冫), not
        // the dot of an i, so it is traced like any other stroke; only a piece no longer than a stroke and a half
        // is wide (a true round dot) still becomes a knot. preHalf is about a quarter of the stroke width.
        if(x1-x0<43&&y1-y0<43&&component.length>5&&(!HAN.test(character)||Math.max(x1-x0,y1-y0)<preHalf*6)){
          // A hollow mark (a ring-shaped i-dot) is stitched as one loop
          // along the ring's own centreline, measured on the original ink
          // before its pore was filled; a solid dot keeps its short tick.
          const cx=Math.round((x0+x1)/2),cy=Math.round((y0+y1)/2),inked=(x,y)=>data[(y*w+x)*4+3]>100;let ring=0;
          if(!inked(cx,cy)){let ri=0,ro=0;while(cx+ri<w-1&&!inked(cx+ri,cy))ri++;ro=ri;while(cx+ro<w-1&&inked(cx+ro,cy))ro++;ring=(ri+ro)/2;}
          marks.push({x:(x0+x1)/2,y:(y0+y1)/2,radius:Math.max(2,Math.min(x1-x0,y1-y0)/2*.55),ring});component.forEach(p=>a[p]=0);
        }
      }
      const distance=Float32Array.from(a,v=>v?10000:0);
      for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const p=y*w+x;if(a[p])distance[p]=Math.min(distance[p],distance[p-1]+1,distance[p-w]+1,distance[p-w-1]+Math.SQRT2,distance[p-w+1]+Math.SQRT2);}
      for(let y=h-2;y>0;y--)for(let x=w-2;x>0;x--){const p=y*w+x;if(a[p])distance[p]=Math.min(distance[p],distance[p+1]+1,distance[p+w]+1,distance[p+w-1]+Math.SQRT2,distance[p+w+1]+Math.SQRT2);}
      let changed=true;
      for(let iteration=0;changed&&iteration<120;iteration++){
        changed=false;
        for(let pass=0;pass<2;pass++){
          const del=[];
          for(const p of pixels){
            if(!a[p])continue;const b=offsets.map(d=>a[p+d]||0);let count=0,transitions=0;
            for(let k=0;k<8;k++){count+=b[k];if(!b[k]&&b[(k+1)%8])transitions++;}
            if(count<2||count>6||transitions!==1)continue;
            if(pass===0?(b[0]*b[2]*b[4]===0&&b[2]*b[4]*b[6]===0):(b[0]*b[2]*b[6]===0&&b[0]*b[4]*b[6]===0))del.push(p);
          }
          if(del.length)changed=true;for(const p of del)a[p]=0;
        }
      }
      const neighbors=p=>{const out=[];for(let k=0;k<8;k++){if(!a[p+offsets[k]])continue;if(k%2&&(a[p+offsets[(k+7)%8]]||a[p+offsets[(k+1)%8]]))continue;out.push(p+offsets[k]);}return out;};
      // Prune short, narrow corner branches. Keep the broad, rounded exits
      // and terminals that are part of a handwritten stroke. A short spur
      // whose two sibling branches leave the junction the same way is the
      // real bottom of their U (two legs merging into one stroke): keep it,
      // to be folded into both legs once the lines are traced.
      const remove=new Set(),folds=[];
      const halves=[];for(const p of pixels)if(a[p])halves.push(distance[p]);halves.sort((x,y)=>x-y);const half=halves.length?halves[halves.length>>1]:12;
      const heading=(from,to)=>{let previous=from,current=to;for(let s=0;s<6;s++){const ns=neighbors(current).filter(q=>q!==previous);if(ns.length!==1)break;previous=current;current=ns[0];}return[current%w-from%w,Math.floor(current/w)-Math.floor(from/w)];};
      for(const p of pixels){
        if(!a[p]||neighbors(p).length!==1)continue;const run=[p];let previous=-1,current=p,length=0;
        while(length<45){
          const ns=neighbors(current).filter(q=>q!==previous);if(ns.length!==1)break;const next=ns[0];
          if(neighbors(next).length>2){
            // A short branch is a corner sliver only if its tip is thin
            // too; a fat short one is a brush terminal rising just above a
            // join (Damion's stems above their bowls) and must be stitched.
            if((length<8||length<distance[next]*1.4+2)&&distance[p]<half*.6){
              const siblings=neighbors(next).filter(q=>q!==current).map(q=>heading(next,q));
              if(length>=2&&siblings.length===2&&siblings[0][0]*siblings[1][0]+siblings[0][1]*siblings[1][1]>0)folds.push({tip:p,node:next});
              else run.forEach(q=>remove.add(q));
            }
            break;
          }
          length+=Math.hypot(next%w-current%w,Math.floor(next/w)-Math.floor(current/w));previous=current;current=next;run.push(current);
        }
      }
      remove.forEach(p=>a[p]=0);
      const used=new Set(),lines=[],key=(p,q)=>p<q?p+':'+q:q+':'+p;
      const trace=(start,next)=>{
        const line=[start];let previous=start,current=next;used.add(key(start,next));
        for(let guard=0;guard<10000;guard++){
          line.push(current);const ns=neighbors(current);if(ns.length!==2)break;const next=ns.find(p=>p!==previous);
          if(used.has(key(current,next)))break;used.add(key(current,next));previous=current;current=next;
        }
        if(line.length>1)lines.push(line.map(p=>({x:p%w,y:Math.floor(p/w)})));
      };
      for(const p of pixels)if(a[p]&&neighbors(p).length!==2)for(const q of neighbors(p))if(!used.has(key(p,q)))trace(p,q);
      for(const p of pixels)if(a[p])for(const q of neighbors(p))if(!used.has(key(p,q)))trace(p,q);
      // Fold each kept spur into both legs that meet at its junction, so
      // the pen's turn reaches the bottom of the U instead of the branch point.
      for(const {tip,node} of folds){
        const at=(line,end,p)=>{const q=end?line[line.length-1]:line[0];return q.x===p%w&&q.y===Math.floor(p/w);};
        const si=lines.findIndex(l=>l&&((at(l,0,tip)&&at(l,1,node))||(at(l,1,tip)&&at(l,0,node))));if(si<0)continue;
        const spur=at(lines[si],0,node)?lines[si]:[...lines[si]].reverse(),legs=lines.map((l,j)=>l&&j!==si&&(at(l,0,node)||at(l,1,node))?j:-1).filter(j=>j>=0);
        if(legs.length!==2)continue;
        for(const j of legs){const l=lines[j];lines[j]=at(l,1,node)?l.concat(spur.slice(1)):[...spur].reverse().concat(l.slice(1));}
        lines[si]=null;
      }
      for(let j=lines.length-1;j>=0;j--)if(!lines[j])lines.splice(j,1);
      // A hairline meeting a much thicker stroke has to reach the junction
      // in the middle of that stroke, so thinning bends it twice: in, then
      // across. Replace its approach with one curve that keeps the
      // hairline's own direction and eases into the junction.
      const widthAt=p=>distance[Math.round(p.y)*w+Math.round(p.x)]||0;
      for(const line of lines)for(const end of [0,1]){
        const n=line.length,at=i=>line[end?n-1-i:i],node=at(0),nodeWidth=widthAt(node);
        if(n<14||neighbors(Math.round(node.y)*w+Math.round(node.x)).length<3)continue;
        const own=[];for(let i=6;i<Math.min(n-1,16);i++)own.push(widthAt(at(i)));own.sort((x,y)=>x-y);const lineWidth=own[own.length>>1]||1;
        if(nodeWidth<lineWidth*2.2)continue;
        const K=Math.min(Math.round(nodeWidth*2),(n-1)>>1);if(K<4)continue;
        const P=at(K),Q=at(K+3),tl=Math.hypot(P.x-Q.x,P.y-Q.y)||1,tx=(P.x-Q.x)/tl,ty=(P.y-Q.y)/tl,reach=Math.hypot(node.x-P.x,node.y-P.y)*.55,C={x:P.x+tx*reach,y:P.y+ty*reach};
        for(let k=0;k<=K;k++){const t=k/K,u=1-t,i=end?n-1-K+k:K-k;line[i]={x:u*u*P.x+2*u*t*C.x+t*t*node.x,y:u*u*P.y+2*u*t*C.y+t*t*node.y};}
      }
      // The thick stroke's skeleton also bows toward the bulge the hairline
      // adds. Where a three-way junction is two thick runs plus one hairline,
      // re-lay the thick stroke straight through as one tangent-continuous
      // curve and land the hairline on it.
      const incident=new Map(),keyOf=p=>Math.round(p.x)+':'+Math.round(p.y);
      lines.forEach((line,j)=>[0,1].forEach(end=>{const p=end?line[line.length-1]:line[0],k=keyOf(p);(incident.get(k)||incident.set(k,[]).get(k)).push({j,end});}));
      const lineWidthOf=(line,end)=>{const n=line.length,own=[];for(let i=6;i<Math.min(n-1,16);i++)own.push(widthAt(end?line[n-1-i]:line[i]));own.sort((x,y)=>x-y);return own[own.length>>1]||1;};
      for(const ends of incident.values()){
        if(ends.length!==3)continue;const info=ends.map(e=>({...e,width:lineWidthOf(lines[e.j],e.end)})).sort((a,b)=>a.width-b.width);
        const [thin,t1,t2]=info;if(thin.width>t1.width*.45||t1.j===t2.j||lines[t1.j].length<24||lines[t2.j].length<24)continue;
        const node=thin.end?lines[thin.j][lines[thin.j].length-1]:lines[thin.j][0],K=Math.min(Math.round(widthAt(node)*1.5),10);if(K<4)continue;
        const pick=(t,i)=>{const l=lines[t.j];return t.end?l[l.length-1-i]:l[i];};
        const P1=pick(t1,K),Q1=pick(t1,K+3),P2=pick(t2,K),Q2=pick(t2,K+3),d=Math.hypot(P2.x-P1.x,P2.y-P1.y)||1;
        const l1=Math.hypot(P1.x-Q1.x,P1.y-Q1.y)||1,l2=Math.hypot(P2.x-Q2.x,P2.y-Q2.y)||1;
        const C1={x:P1.x+(P1.x-Q1.x)/l1*d/3,y:P1.y+(P1.y-Q1.y)/l1*d/3},C2={x:P2.x+(P2.x-Q2.x)/l2*d/3,y:P2.y+(P2.y-Q2.y)/l2*d/3};
        const at=t=>{const u=1-t;return{x:u*u*u*P1.x+3*u*u*t*C1.x+3*u*t*t*C2.x+t*t*t*P2.x,y:u*u*u*P1.y+3*u*u*t*C1.y+3*u*t*t*C2.y+t*t*t*P2.y};};
        for(let k=0;k<=K;k++){const a1=at(k/(2*K)),a2=at(1-k/(2*K)),l1=lines[t1.j],l2=lines[t2.j];l1[t1.end?l1.length-1-K+k:K-k]=a1;l2[t2.end?l2.length-1-K+k:K-k]=a2;}
        const mid=at(.5),tl=lines[thin.j],m=tl.length,reach=Math.min(8,m-2),dx=mid.x-node.x,dy=mid.y-node.y;
        for(let i=0;i<=reach;i++){const t=1-i/(reach+1),wgt=t*t*(3-2*t),idx=thin.end?m-1-i:i;tl[idx]={x:tl[idx].x+dx*wgt,y:tl[idx].y+dy*wgt};}
      }
      // Thinning ends a U-turn where its two legs merge into one stroke,
      // not at the bottom of the ink, and smoothing rounds it further up.
      // So, as the last step, walk each sharp apex along its bisector to
      // the far edge and settle it half a stroke short, easing the legs
      // along. A bend whose outside runs on into another stroke (a bowl
      // meeting its stem) is left where it is.
      const inked=(x,y)=>{const ix=Math.round(x),iy=Math.round(y);return ix>=0&&ix<w&&iy>=0&&iy<h&&data[(iy*w+ix)*4+3]>100;};
      const dropApexes=()=>{
        const span=Math.max(4,Math.round(half*1.2));
        for(const line of lines){
          const n=line.length;if(n<span*2+2)continue;
          for(let i=span;i<n-span;i++){
            const a0=line[i-span],b0=line[i+span],p=line[i],ux=p.x-a0.x,uy=p.y-a0.y,vx=b0.x-p.x,vy=b0.y-p.y,lu=Math.hypot(ux,uy)||1,lv=Math.hypot(vx,vy)||1;
            if((ux*vx+uy*vy)/(lu*lv)>-.2)continue;
            const mx=p.x-(a0.x+b0.x)/2,my=p.y-(a0.y+b0.y)/2,ml=Math.hypot(mx,my);if(ml<.5)continue;const dx=mx/ml,dy=my/ml;
            let f=0;while(f<half*4&&inked(p.x+dx*f,p.y+dy*f))f+=.25;
            const descent=f-half;if(descent<.5||f>half*3)continue;const reach=Math.max(3,Math.round(half*2.5));
            for(let k=Math.max(0,i-reach);k<=Math.min(n-1,i+reach);k++){const t=1-Math.abs(k-i)/(reach+1),wgt=t*t*(3-2*t);line[k].x+=dx*descent*wgt;line[k].y+=dy*descent*wgt;}
            i+=span;
          }
        }
      };
      // Smoothing passes scale with the stroke: each pass pulls a tight turn
      // inward by about a pixel, which a fine monoline face cannot spare.
      const passes=Math.max(2,Math.min(6,Math.round(half/2))),polish=Math.max(1,Math.min(3,Math.round(half/4)));
      for(let pass=0;pass<passes;pass++)for(let j=0;j<lines.length;j++){const line=lines[j];lines[j]=line.map((p,i)=>!i||i===line.length-1?p:{x:(line[i-1].x+p.x*2+line[i+1].x)/4,y:(line[i-1].y+p.y*2+line[i+1].y)/4});}
      // Recenter each smoothed run using both sides of the original ink,
      // instead of accepting the directional bias of raster thinning.
      const inside=(x,y)=>{
        const ix=Math.round(x),iy=Math.round(y);return ix>=0&&ix<w&&iy>=0&&iy<h&&data[(iy*w+ix)*4+3]>100;
      };
      // Only where the span is this line's own stroke: where it merges
      // into a thicker one the midpoint is the bulge, not the pen.
      const ownWidths=lines.map(line=>{const d=line.map(widthAt).sort((x,y)=>x-y);return 2*(d[d.length>>1]||1);});
      for(let pass=0;pass<3;pass++)for(let j=0;j<lines.length;j++){
        const line=lines[j];if(line.length<9)continue;
        lines[j]=line.map((p,i)=>{
          if(i<3||i>line.length-4)return p;
          const lo=line[Math.max(0,i-5)],hi=line[Math.min(line.length-1,i+5)],len=Math.hypot(hi.x-lo.x,hi.y-lo.y)||1;
          const nx=-(hi.y-lo.y)/len,ny=(hi.x-lo.x)/len;
          let left=0,right=0;
          while(left<45&&inside(p.x-nx*left,p.y-ny*left))left+=.5;
          while(right<45&&inside(p.x+nx*right,p.y+ny*right))right+=.5;
          if(left>=45||right>=45||left+right>ownWidths[j]*1.5+2)return p;
          const shift=Math.max(-1.25,Math.min(1.25,(right-left)/2));
          return{x:p.x+nx*shift,y:p.y+ny*shift};
        });
      }
      for(let pass=0;pass<polish;pass++)for(let j=0;j<lines.length;j++){const line=lines[j];lines[j]=line.map((p,i)=>!i||i===line.length-1?p:{x:(line[i-1].x+p.x*2+line[i+1].x)/4,y:(line[i-1].y+p.y*2+line[i+1].y)/4});}
      dropApexes();
      // Chinese strokes (d, 2026-11-27): thinning stops about half a stroke short of every stroke end, so a short
      // tail past a crossing (the drop of 厶 in 魏) is left a unit or two long and is later trimmed away. Every end
      // that no other line touches walks straight on through the ink and stops a little inside the edge. A stub too
      // short to have a direction of its own takes it from the line it continues across the crossing. An end that
      // is still in ink after a stroke width sits inside a junction and is left alone.
      if(HAN.test(character)){
        const ends=[];for(const l of lines)if(l.length>1)ends.push({l,p:l[0],q:l[Math.min(l.length-1,8)]},{l,p:l[l.length-1],q:l[Math.max(0,l.length-9)]});
        const touching=(line,e)=>ends.filter(o=>o.l!==line&&Math.hypot(o.p.x-e.x,o.p.y-e.y)<2.5);
        const unit=(x,y)=>{const n=Math.hypot(x,y)||1;return{x:x/n,y:y/n};};
        for(const line of lines){
          if(line.length<2)continue;
          for(const side of [0,1]){
            const n=line.length,e=side?line[n-1]:line[0],root=side?line[0]:line[n-1];
            if(touching(line,e).length)continue;
            let t=unit(e.x-(side?line[Math.max(0,n-9)]:line[Math.min(n-1,8)]).x,e.y-(side?line[Math.max(0,n-9)]:line[Math.min(n-1,8)]).y);
            if(n<9){let best=.5;for(const o of touching(line,root)){const u=unit(o.p.x-o.q.x,o.p.y-o.q.y),dot=u.x*t.x+u.y*t.y;if(dot>best){best=dot;t=u;}}}
            let reach=0;const cap=half*2.4;while(reach<cap&&inside(e.x+t.x*(reach+.5),e.y+t.y*(reach+.5)))reach+=.5;
            if(reach>=cap)continue;reach-=half*.4;
            const added=[];for(let s=1;s<=reach;s++)added.push({x:e.x+t.x*s,y:e.y+t.y*s});
            if(side)line.push(...added);else line.unshift(...added.reverse());
          }
        }
      }
      // A ring dot's knot spirals out to the ring's own centreline.
      for(const mark of marks)lines.push(knot(mark.x,mark.y,mark.ring||mark.radius));
      return lines.map(line=>line.map(p=>({x:p.x-pad-left,y:p.y-pad-ascent})));
    }
    function resample(line,scale){const pts=[];let len=0;for(let i=0;i<line.length;i++){const p={x:(line[i].x-geometry.cx)*scale,y:(line[i].y-geometry.cy)*scale};if(i){len+=Math.hypot(p.x-pts[i-1].x,p.y-pts[i-1].y);}pts.push({...p,s:len});}return {pts,len};}
    function sample(path,s){const p=path.pts;if(s<=0)return p[0];if(s>=path.len)return p[p.length-1];let lo=0,hi=p.length-1;while(hi-lo>1){const mid=(lo+hi)>>1;if(p[mid].s<s)lo=mid;else hi=mid;}const f=(s-p[lo].s)/(p[hi].s-p[lo].s||1);return {x:p[lo].x+(p[hi].x-p[lo].x)*f,y:p[lo].y+(p[hi].y-p[lo].y)*f};}
    // Draw a raised cord as a shadow, an occluded underside, three overlapping
    // helical plies, then narrow specular fibers.
    function cord(points,width,hex,seed){
      if(points.length<2)return;
      const stroke=(dx,dy,w,c)=>{art.beginPath();points.forEach((p,i)=>i?art.lineTo(p.x+dx,p.y+dy):art.moveTo(p.x+dx,p.y+dy));art.lineWidth=w;art.strokeStyle=c;art.stroke();};
      art.lineCap='round';art.lineJoin='round';
      // The thread sits proud of the knit, lit from the upper left: a soft, wide
      // contact shadow under a tighter cast shadow falling down and to the right.
      art.save();art.shadowColor='#2a1c2450';art.shadowBlur=width*1.25;art.shadowOffsetX=width*.045;art.shadowOffsetY=width*.33;stroke(0,.6,width+1.5,color(hex,-70,.3));art.restore();
      art.save();art.shadowColor='#261b2858';art.shadowBlur=2.45;art.shadowOffsetX=1.25;art.shadowOffsetY=2.6;stroke(0,.8,width+1,color(hex,-65,.5));art.restore();
      stroke(0,.3,width,color(hex,-37));stroke(-.35,-.4,width*.77,color(hex,-1));
      for(let ply=0;ply<3;ply++){
        art.beginPath();let dist=0;
        for(let i=0;i<points.length;i++){
          if(i)dist+=Math.hypot(points[i].x-points[i-1].x,points[i].y-points[i-1].y);
          const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)],l=Math.hypot(b.x-a.x,b.y-a.y)||1;
          const nx=-(b.y-a.y)/l,ny=(b.x-a.x)/l,phase=dist/(width*.8)+ply*Math.PI*2/3,off=Math.sin(phase)*width*.25;
          const x=points[i].x+nx*off,y=points[i].y+ny*off;
          i?art.lineTo(x,y):art.moveTo(x,y);
        }
        art.lineWidth=width*.26;art.strokeStyle=color(hex,ply===1?53:ply===0?18:-17,.8);art.stroke();
      }
      stroke(-width*.17,-width*.2,width*.125,color(hex,76,.55));
    }
    // Canvas y of the lettering's optical centre: 46% of the visible height, measured when the crop is pinned top.
    function letterY(){const pinned=getComputedStyle($('scene')).objectPosition.endsWith(' 0px');if(!pinned)return H*.46;const r=$('canvaswrap').getBoundingClientRect();if(!r.width)return H*.46;
      // Aim at the card's FINAL height: while the price line is still sliding open, add what it has yet to grow, so the word lands where it will stay.
      const note=root.querySelector('.price-note');let pending=0;if(note.classList.contains('show')){const finalH=note.querySelector('.price-inner').scrollHeight+14;const curH=note.getBoundingClientRect().height+parseFloat(getComputedStyle(note).marginTop);pending=Math.max(0,finalH-curH);}const h=r.height+pending;const shownH=r.width*H/W;return (shownH>h?h*W/r.width:H)*.46;}
    function drawEmbroidery(){
      stitches=0;if(!geometry)return;
      // A thread may carry its own hand-picked yarn colour.
      const hex=threads[state.thread].yarn||yarn(threads[state.thread].hex);
      const scale=Math.min(fitWidth()/Math.max(geometry.width,360),410/Math.max(geometry.height,90),2.1);
      const yarnSize=yarnScale(),weight=state.weight*yarnSize,length=state.length*yarnSize;
      art.save();art.translate(W*.50,letterY());art.rotate(0);
      paths.forEach((line,idx)=>{
        const path=resample(line,scale),count=Math.max(1,Math.round(path.len/length)),step=path.len/count;
        for(let j=0;j<count;j++){
          // A hand never sews two links alike: each one is a few percent
          // longer or shorter, a little fatter or thinner, and sits a hair
          // off the line. Seeded, so the same name always sews the same.
          const h=random(idx*7919+j*104729+3),jl=(h()-.5)*.12,jw=1+(h()-.5)*.14,jo=(h()-.5)*weight*.12;
          const start=j*step,end=(j+1)*step,loop=[];
          // An actual teardrop chain link, pinched at one needle entry and
          // tucked under the next. It is not a dash or a texture-filled glyph.
          for(let k=0;k<=38;k++){
            // Each link runs a third longer than its step, so it nests
            // over the previous one the way a hand-sewn chain does.
            const t=k/38,along=start-step*(.17+jl)+step*(1.34+jl)*(.5-.5*Math.cos(t*Math.PI*2));
            const p=sample(path,along),a=sample(path,Math.max(0,along-.8)),b=sample(path,Math.min(path.len,along+.8));
            const len=Math.hypot(b.x-a.x,b.y-a.y)||1,nx=-(b.y-a.y)/len,ny=(b.x-a.x)/len;
            // Hand chain stitch: the thread is about half the link's width,
            // so the chain reads as a braid with small pockets, not rings.
            const width=weight*.62*jw*Math.sin(t*Math.PI*2)*(Math.sin(t*Math.PI)+.4)+jo*Math.sin(t*Math.PI);
            loop.push({x:p.x+nx*width,y:p.y+ny*width});
          }
          const entry=sample(path,start);
          art.fillStyle='#241c2c32';art.beginPath();art.ellipse(entry.x+.3,entry.y+1,weight*.38,weight*.26,-.4,0,Math.PI*2);art.fill();
          cord(loop,weight*.9,hex,idx*991+j*17+62);stitches++;
        }
      });art.restore();
    }
    function drawFontGuide(){
      if(!geometry)return;
      const scale=Math.min(fitWidth()/Math.max(geometry.width,360),410/Math.max(geometry.height,90),2.1);
      art.save();art.translate(W*.5,letterY());art.rotate(0);art.scale(scale,scale);applyFont(art);art.fillStyle='#243e3638';if(monogram||spaced)(monogram||spaced).layout.forEach(([ch,x])=>art.fillText(ch,x-geometry.cx,-geometry.cy));else art.fillText(state.text,-geometry.cx,-geometry.cy);art.letterSpacing='0px';art.restore();
    }
    $('fontGuide').addEventListener('click',()=>{state.guide=!state.guide;$('fontGuide').setAttribute('aria-pressed',String(state.guide));$('fontGuide').setAttribute('aria-label',state.guide?'Hide font guide':'Show font guide');requestRender();});
    fonts.forEach((font,i)=>{
      const b=document.createElement('button');b.className='fontstyle';b.textContent=font.name;if(font.pending){b.disabled=true;b.title='Coming soon';}else b.style.fontFamily=`"${font.family}"`;
      // `tile` only dresses the picker: a faux-bold for the light faces, a nudge for one that sits high, a size for one that runs big, a hairline stroke for a thin face.
      if(font.tile){if(font.tile.bold)b.style.fontWeight='700';if(font.tile.size)b.style.fontSize=font.tile.size+'px';if(font.tile.stroke)b.style.webkitTextStroke=font.tile.stroke+'px currentColor';if(font.tile.down)b.style.padding=`${9+font.tile.down}px 6px ${8-font.tile.down}px`;}b.setAttribute('aria-pressed',String(i===state.font));
      b.addEventListener('click',()=>{if(!ready||font.pending||font.unavailable)return;state.font=i;updateControls();makeGeometry();requestRender();});$('fontstyles').append(b);
    });
    // Resetting the width wipes the bitmap outright; Safari can leave stale
    // patches of a shadowed canvas behind after a plain clearRect.
    // Lane fabrics (Little Love hearts) scale the knit with the lettering and sit the name inside a lane.
    // How wide the lettering may be, in the cloth's own units (it is 1600 wide): 980 at most. The cloth covers its frame, so in a
    // tall, narrow frame (a tablet-sized window, where the panel beside it is taller than the frame is wide) its sides are cropped
    // away. There the limit is what is left in view, less 48 units each side, so a long name is never cut off at 100%.
    function fitWidth(){const r=$('canvaswrap').getBoundingClientRect();if(!r.width||!r.height)return 980;return Math.max(360,Math.min(980,r.width/Math.max(r.width/W,r.height/H)-96));}
    function letterBox(){const y=letterY();if(!geometry)return{y,h:226};const s=Math.min(fitWidth()/Math.max(geometry.width,360),410/Math.max(geometry.height,90),2.1);return{y,h:Math.max(60,geometry.height*s)};}
    function renderArtwork(){if(fabrics[state.fabric].lane)drawCloth();artwork.width=W;art.drawImage(cloth,0,0);if(state.guide)drawFontGuide();drawEmbroidery();drawView();}
    function requestRender(){if(!ready||(isModal()&&shell.hidden))return;cancelAnimationFrame(raf);raf=requestAnimationFrame(renderArtwork);}
    // Reading a pixel back makes Safari finish the artwork before it is
    // copied; otherwise it can composite from a stale copy of the canvas.
    function drawView(){art.getImageData(0,0,1,1);ctx.save();ctx.clearRect(0,0,W,H);ctx.fillStyle=fabrics[state.fabric].hex;ctx.fillRect(0,0,W,H);ctx.translate(W/2+state.panX,H/2+state.panY);ctx.scale(state.zoom,state.zoom);ctx.drawImage(artwork,-W/2,-H/2);ctx.restore();cropPreview();}
    // Spaces are free: the letter limit counts letters only, and so does the price. Popcorn takes a 3-letter monogram; Sawa up to 20.
    // Canonical spelling drives the preview, price and product link. Never delete
    // unsupported text. Keep the complete draft in the field until it is corrected.
    const clean=text=>text.normalize('NFC').replace(/[\u2018\u2019]/g,"'").replace(/[\u2010\u2011]/g,'-').replace(/\p{Zs}+/gu,' ');
    const letters=text=>[...text.replace(/ /g,'')].length;
    const inputText=raw=>{const s=clean(raw);return MAX_LETTERS<=3?s.toUpperCase().normalize('NFC'):s;};
    const nameField=$('name'),nameError=document.createElement('div');
    nameError.id='tw-name-error';nameError.setAttribute('role','status');nameError.hidden=true;
    nameError.style.cssText='color:#983b2e;font-size:14px;line-height:1.4;margin-top:6px';
    nameField.parentElement.after(nameError);
    nameField.setAttribute('aria-describedby','charCount tw-name-error');
    let composingName=false;
    function embroideryInputError(text){
      if(/[^\p{L}\p{N} .,'&-]/u.test(text))return "This text includes a character we can’t stitch. Use letters, numbers, spaces, periods, commas, apostrophes, & or hyphens.";
      if(letters(text)>MAX_LETTERS)return 'Use up to '+MAX_LETTERS+' characters'+(MAX_LETTERS<=3?' in capitals':'')+'. Spaces are free.';
      return '';
    }
    function showNameError(message){
      nameError.hidden=!message;nameError.textContent=message;
      if(message)nameField.setAttribute('aria-invalid','true');else nameField.removeAttribute('aria-invalid');
    }
    function checkEmbroideryInput(){
      const text=inputText(nameField.value).trim();
      const message=composingName?'Finish typing before continuing.':embroideryInputError(text)||(text!==state.text?'Check your embroidery text and try again.':'');
      showNameError(message);
      if(message){nameField.focus({preventScroll:true});nameField.scrollIntoView({block:'center'});return false;}
      if(!text){askName();return false;}
      return true;
    }
    // Per-letter price. 10 is the fallback; on the store the real figure is read from the Custom Hand Embroidery product
    // further down (loadEmbroideryPrice), so a sale there shows here by itself. FULL is the product's compare-at price:
    // while it is higher, the old amount is shown struck through in the cards' grey with the sale amount to its right
    // (d, 2026-11-25).
    let PRICE_PER_LETTER=10,FULL_PER_LETTER=10;
    // Each letter count is its own variant in the store with its own price (6 letters was $48 while 1 letter was $7.50:
    // not always a straight multiple), so the table below, filled from the store, wins over the per-letter figure.
    const EMB_PRICES={};const embPrice=n=>EMB_PRICES[n]?EMB_PRICES[n][0]:n*PRICE_PER_LETTER,embFull=n=>EMB_PRICES[n]?EMB_PRICES[n][1]:n*FULL_PER_LETTER;
    /* d: no struck price in the lab (too cluttered there); product pages keep it. */const wasNow=n=>{const now=embPrice(n),was=embFull(n);return was>now&&embed.mode!=='lab'?'<s style="font-weight:400;color:#747474;text-decoration:line-through">'+money(was)+'</s> '+money(now):money(now);};
    let MAX_LETTERS=Math.min(20,Math.max(1,parseInt(embed.max,10)||(embed.line==='popcorn'?3:20)));
    // The cap shows in the hint, the field label (initials when 3 or fewer) and the counter.
    const POPCORN_TIP='The Popcorn’s thick knit is best suited for initials. For a full name, we recommend The Sawa or the Little Love.';
    const setMax=(n,adult=/adult/i.test(embed.title||''))=>{MAX_LETTERS=n;const v=root.querySelector('label[for=name]+.value');if(v)v.textContent='Up to '+n+' characters';const l=root.querySelector('label[for=name]');if(l)l.textContent=n<=3?'Embroidery initials':'Embroidery text';const c=root.querySelector('#charCount');if(c)c.textContent=letters(state.text)+'/'+n;const tip=root.querySelector('#lengthTip');if(tip){if(!tip.dataset.full)tip.dataset.full=tip.innerHTML;if(n<=3&&!adult)tip.textContent=POPCORN_TIP;else tip.innerHTML=tip.dataset.full;}};
    setMax(MAX_LETTERS);
    // Outside a product page the studio offers the store's embroiderable products in a dropdown; picking one
    // shows only that product's colours (the same list Swatch King shows on the store) and sets its letter cap.
    const PRODUCTS=[
      {name:'The Sawa Blanket',line:'sawa',max:20,colors:['Pink Quartz','Henna','Moon Stone','Sky Blue','Citron']},
      {name:'The Popcorn Blanket',line:'popcorn',max:3,colors:['Pink Quartz','Henna','Moon Stone','Sky Blue','Citron']},
      {name:'Adult Popcorn Blanket',line:'popcorn',max:3,colors:['Henna','Cream','Moon Stone']},
      {name:'Little Love Blanket',line:'cashmere',max:20,colors:['Cloud','Butter Cream','Hydrangea','Peony','Lavande']},
      {name:'Cashmere Cloud Gift Set',line:'cashmere',max:20,colors:['Butter Cream','Peony','Hydrangea']},
      {name:'Kid Beanie',line:'beanie',max:20,colors:['Cobalt','Charcoal','Pink Haze','Chocolate','Lavande']},
      {name:'Adult Beanie',line:'beanie',max:20,colors:['Cobalt','Charcoal','Pink Haze','Chocolate','Lavande']}
    ];
    const fabricIndex=(line,name)=>{const norm=t=>t.toLowerCase().replace(/[^a-z]/g,''),want=norm(name);const match=f=>norm(f.name)===want||(f.aka||[]).some(a=>norm(a)===want);let i=fabrics.findIndex(f=>f.line===line&&match(f));if(i<0)i=fabrics.findIndex(match);return i;};
    // One photo of each product in each of its colours, shown in the picker at the top of the panel.
    const PHOTOS={
      'The Sawa Blanket|Pink Quartz':ASSETS+'products/sawa-pink-quartz.webp','The Sawa Blanket|Henna':ASSETS+'products/sawa-henna.webp',
      'The Sawa Blanket|Moon Stone':ASSETS+'products/sawa-moon-stone.webp','The Sawa Blanket|Sky Blue':ASSETS+'products/sawa-sky-blue.webp',
      'The Sawa Blanket|Citron':ASSETS+'products/sawa-citron.webp','The Popcorn Blanket|Pink Quartz':ASSETS+'products/popcorn-pink-quartz.webp',
      'The Popcorn Blanket|Henna':ASSETS+'products/popcorn-henna.webp','The Popcorn Blanket|Moon Stone':ASSETS+'products/popcorn-moon-stone.webp',
      'The Popcorn Blanket|Sky Blue':ASSETS+'products/popcorn-sky-blue.webp','The Popcorn Blanket|Citron':ASSETS+'products/popcorn-citron.webp',
      'Adult Popcorn Blanket|Henna':ASSETS+'products/adult-popcorn-henna.webp','Adult Popcorn Blanket|Cream':ASSETS+'products/adult-popcorn-cream.webp',
      'Adult Popcorn Blanket|Moon Stone':ASSETS+'products/adult-popcorn-moon-stone.webp','Little Love Blanket|Cloud':ASSETS+'products/little-love-cloud.webp',
      'Little Love Blanket|Butter Cream':ASSETS+'products/little-love-butter-cream.webp','Little Love Blanket|Hydrangea':ASSETS+'products/little-love-hydrangea.webp',
      'Little Love Blanket|Peony':ASSETS+'products/little-love-peony.webp','Little Love Blanket|Lavande':ASSETS+'products/little-love-lavande.webp',
      'Cashmere Cloud Gift Set|Butter Cream':ASSETS+'products/cloud-set-butter-cream.webp','Cashmere Cloud Gift Set|Peony':ASSETS+'products/cloud-set-peony.webp',
      'Cashmere Cloud Gift Set|Hydrangea':ASSETS+'products/cloud-set-hydrangea.webp','Kid Beanie|Cobalt':ASSETS+'products/kid-beanie-cobalt.webp',
      'Kid Beanie|Charcoal':ASSETS+'products/kid-beanie-charcoal.webp','Kid Beanie|Pink Haze':ASSETS+'products/kid-beanie-pink-haze.webp',
      'Kid Beanie|Chocolate':ASSETS+'products/kid-beanie-chocolate.webp','Kid Beanie|Lavande':ASSETS+'products/kid-beanie-lavande.webp',
      'Adult Beanie|Cobalt':ASSETS+'products/adult-beanie-cobalt.webp','Adult Beanie|Charcoal':ASSETS+'products/adult-beanie-charcoal.webp',
      'Adult Beanie|Pink Haze':ASSETS+'products/adult-beanie-pink-haze.webp','Adult Beanie|Chocolate':ASSETS+'products/adult-beanie-chocolate.webp',
      'Adult Beanie|Lavande':ASSETS+'products/adult-beanie-lavande.webp'
    };
    // The colour each item shows in the menu, and starts on when the colour in hand is not one of its own (d). The rest start on their first.
    const START_COLOUR={'The Popcorn Blanket':'Sky Blue','Adult Popcorn Blanket':'Moon Stone','Little Love Blanket':'Lavande','Cashmere Cloud Gift Set':'Butter Cream','Adult Beanie':'Pink Haze'},startOf=p=>p.colors.includes(START_COLOUR[p.name])?START_COLOUR[p.name]:p.colors[0];
    let product=PRODUCTS[0];
    // On the store's lab page each item and colour is a product of its own; this is its handle (aubabyshop.com/products/<handle>).
    const LAB_HANDLE={
      'The Sawa Blanket|Pink Quartz':'the-sawa-pink-quartz','The Sawa Blanket|Henna':'the-sawa-blanket',
      'The Sawa Blanket|Moon Stone':'the-sawa-moon-stone','The Sawa Blanket|Sky Blue':'the-sawa-sky-blue',
      'The Sawa Blanket|Citron':'the-sawa-citron','The Popcorn Blanket|Pink Quartz':'the-popcorn-pink-quartz',
      'The Popcorn Blanket|Henna':'the-popcorn-blanket','The Popcorn Blanket|Moon Stone':'the-popcorn-moon-stone',
      'The Popcorn Blanket|Sky Blue':'the-popcorn-sky-blue','The Popcorn Blanket|Citron':'the-popcorn-citron',
      'Adult Popcorn Blanket|Henna':'adult-popcorn-blanket-henna','Adult Popcorn Blanket|Cream':'adult-popcorn-blanket-cream',
      'Adult Popcorn Blanket|Moon Stone':'adult-popcorn-blanket-moon-stone-grey','Little Love Blanket|Cloud':'luxury-cashmere-merino-baby-blanket-peach',
      'Little Love Blanket|Butter Cream':'luxury-cashmere-merino-baby-blanket-beige','Little Love Blanket|Hydrangea':'luxury-cashmere-merino-baby-blanket-blue',
      'Little Love Blanket|Peony':'luxury-cashmere-merino-baby-blanket-pink','Little Love Blanket|Lavande':'little-love-blanket-lavande',
      'Cashmere Cloud Gift Set|Butter Cream':'cashmere-cloud-baby-blanket-gift-set-beige','Cashmere Cloud Gift Set|Peony':'cashmere-cloud-baby-blanket-gift-set-pink',
      'Cashmere Cloud Gift Set|Hydrangea':'cashmere-cloud-baby-blanket-gift-set-blue','Kid Beanie|Cobalt':'toddler-cashmere-cloud-beanie-cobalt',
      'Kid Beanie|Charcoal':'toddler-cashmere-cloud-beanie-charcoal','Kid Beanie|Pink Haze':'toddler-cashmere-cloud-beanie-pink-haze',
      'Kid Beanie|Chocolate':'toddler-cashmere-cloud-beanie-chocolate','Kid Beanie|Lavande':'toddler-beanie-lavander',
      'Adult Beanie|Cobalt':'adult-beanie-cobalt','Adult Beanie|Charcoal':'adult-beanie-charcoal',
      'Adult Beanie|Pink Haze':'adult-beanie-pink-haze','Adult Beanie|Chocolate':'adult-cashmere-cloud-beanie-chocolate',
      'Adult Beanie|Lavande':'adult-beanie-lavender'
    };
    const colourOf=()=>product.colors.find(c=>fabricIndex(product.line,c)===state.fabric)||product.colors[0],labHandle=()=>LAB_HANDLE[product.name+'|'+colourOf()]||'';
    // What the store says about the chosen product, once asked: its price and whether any of it is in stock.
    const LIVE={};
    function labSync(){if(embed.mode!=='lab'||!labSync.on)return;const h=labHandle();if(!h||LIVE[h])return;fetchProduct(h).then(j=>{if(!j)return;LIVE[h]={price:j.price/100,sold:!j.variants.some(v=>v.available)};paintTotal();});}
    // The store's price for each item on 2026-11-13 (every colour of an item costs the same). The lab cannot ask the store, so change these when a price changes.
    const ITEM_PRICE={'The Sawa Blanket':170,'The Popcorn Blanket':170,'Adult Popcorn Blanket':330,'Little Love Blanket':170,'Cashmere Cloud Gift Set':200,'Kid Beanie':40,'Adult Beanie':60};
    // In the lab the button carries the total, worded as on the store's product page ("Add to cart · $230"), and the line under it
    // splits that into the item and the embroidery. (On a product page the button and that line stay as they were.)
    function paintTotal(){if(embed.mode==='product'||!paintTotal.on)return;const live=embed.mode==='lab'?LIVE[labHandle()]:null,item=live?live.price:ITEM_PRICE[product.name],extra=embPrice(letters(state.text)),short=v=>money(v).replace(/\.00$/,''),btn=$('download'),line=root.querySelector('.price-inner');
      if(item==null||!btn||!line)return;if(btn.getAttribute('aria-busy')!=='true'){const sold=!!(live&&live.sold);btn.textContent=sold?'Sold out':'Add to cart · '+short(item+extra);btn.dataset.idle=btn.textContent;btn.disabled=sold||reviewRequired;}
      const bold=(v,id)=>{const s=document.createElement('strong');if(id)s.id=id;s.textContent=v;return s;};line.replaceChildren(product.name.replace(/ Gift Set$/,' Set')+' ',bold(short(item)),' + Hand Embroidery ',(()=>{const s=bold('','price');s.innerHTML=wasNow(letters(state.text)).replace(/\.00/g,'');return s;})());
      // The line runs the full width of the button, end to end (d): its size is set from its own measured width, up to 18px
      // (so it stops growing on a wide single-column layout), then eased down if rounding left it a hair too wide.
      const note=line.parentElement,r=document.createRange();r.selectNodeContents(line);note.style.fontSize='12px';const w=r.getBoundingClientRect().width,room=note.clientWidth;if(!(w>0&&room>0))return;
      let size=Math.min(18,12*room/w);note.style.fontSize=size.toFixed(2)+'px';while(r.getBoundingClientRect().width>room&&size>8){size-=.05;note.style.fontSize=size.toFixed(2)+'px';}}
    const photoOf=(p,fi)=>PHOTOS[p.name+'|'+(p.colors.find(c=>fabricIndex(p.line,c)===fi)||p.colors[0])]||'';
    // The picker's photo follows the product and the colour. On a product page the picker is hidden, so nothing is loaded.
    // The product page of the item and colour chosen here. With a name typed, the address carries it (tw_text, tw_font, tw_thread),
    // which the product page reads to show the same embroidery. The address is worked out when the link is about to be used.
    function productUrl(){const h=labHandle();if(!h)return '';const base=(embed.mode==='lab'?location.origin:'https://www.aubabyshop.com')+'/products/'+h;if(composingName||nameField.hasAttribute('aria-invalid')||!letters(state.text))return base;
      return base+'?'+new URLSearchParams({tw_text:state.text,tw_font:fonts[state.font].name,tw_thread:threads[state.thread].name,...stitchParams(state)});}
    function placeLink(){const a=$('productLink'),id=root.querySelector('.pick-id'),head=root.querySelector('.pick-head');if(!a||!id||!head)return;const url=productUrl();a.hidden=!url;if(!url)return;a.href=url;
      const r=id.getBoundingClientRect(),h=head.getBoundingClientRect();if(!r.width)return;a.style.left=(r.left-h.left)+'px';a.style.top=(r.bottom-h.top-17)+'px';}
    function updatePick(){placeLink();const img=$('productPhoto');if(!img||embed.mode==='product')return;const src=photoOf(product,state.fabric);if(src&&img.getAttribute('src')!==src)img.src=src;img.alt=product.name+' in '+fabrics[state.fabric].name;labSync();}
    // "Where did my name go?" It stays until the next tap, key or edit. The tap that chose the item is still on its way up the page
    // when the tip appears, so that one tap is let through (a flag, not a clock: two timestamps can land in the same instant).
    let goneFresh=false,kept=null;
    function tellGone(p){const field=root.querySelector('.text-field'),why=$('goneWhy'),row=root.querySelector('label[for=name]');if(!field||!why)return;field.classList.toggle('told',!!p);if(row)row.parentElement.classList.toggle('hush',!!p);if(!p)return;goneFresh=true;
      const kept=['character','two characters','three characters'][Math.max(1,Math.min(3,letters(state.text)))-1];
      $('goneTip').querySelector('b').textContent='Where did my name go?';
      why.textContent='This item takes initials. We kept the first '+kept+' in capitals. Switch back to restore the full name.'+(/adult/i.test(p.name)?'':' For a full name, we recommend The Sawa or the Little Love.');}
    // The item's colour swatches take the thread swatches' spacing (d): the same step from one to the next, starting at the same inset.
    // When the threads wrap into rows shorter than the item's colours, the item's row is spread across the full width instead.
    function spaceSwatches(){const row=$('fabrics'),box=$('threads'),th=box?[...box.children]:[];if(!row||th.length<2)return;const vis=[...row.children].filter(b=>!b.hidden);if(!vis.length)return;
      const first=th[0].getBoundingClientRect();if(!first.width)return;const per=th.filter(b=>Math.abs(b.getBoundingClientRect().top-first.top)<2).length,step=per>1?th[1].getBoundingClientRect().left-first.left:0,inset=Math.max(0,first.left-box.getBoundingClientRect().left);
      row.style.paddingLeft=row.style.paddingRight=inset+'px';
      // When the threads sit far apart across the row, their two rows get a touch more room between them too, so the spacing does not look lopsided (d). Never less than the stylesheet's own gap, never more than 22px.
      if(!box.dataset.rowGap)box.dataset.rowGap=String(parseFloat(getComputedStyle(box).rowGap)||12);box.style.rowGap=(per<th.length?Math.max(+box.dataset.rowGap,Math.min(22,Math.round((step-first.width)*.4))):+box.dataset.rowGap)+'px';
      if(step>0&&vis.length<=per){row.style.justifyContent='flex-start';row.style.gap=Math.max(4,step-vis[0].offsetWidth)+'px';}else{row.style.justifyContent='space-between';row.style.gap='4px';}}
    // On a phone the pinned preview gets shorter as the page scrolls: its lower edge rides up with the panel until only a band
    // that frames the stitching is left (d). It is tied to the scroll, so nothing jumps: the height shrinks by exactly what was scrolled,
    // a bottom margin takes up the same amount (the panel below does not move), and the picture slides so the stitching ends up centred.
    // Zoomed in far enough that the stitching fills the preview, there is nothing to crop. The zoom buttons fade out while it is cropped.
    function cropPreview(){const w=root.querySelector('.workspace'),s=root.querySelector('.studio'),wrap=$('canvaswrap'),scene=$('scene'),side=root.querySelector('aside'),btn=$('download');if(!w||!s||!wrap||!scene||!side)return;
      const clear=()=>{if(wrap.style.height||w.style.marginBottom){wrap.style.height=wrap.style.flex=w.style.marginBottom=scene.style.objectPosition=side.style.marginTop='';}w.classList.remove('cropped');};
      // The cart button is not lost at the end of the card (d), where the preview would let go and leave the screen with the button under it.
      // From that point the whole card is fixed to the screen where it stands, so the preview and the Add to cart button stay at the top
      // while the space under the lab scrolls by. A spacer keeps the card's place in the page. It is not held forever (d): when the end of
      // the lab's own page area (the footer) comes up to the card, the card goes back into the page, set down by a constant amount, and
      // scrolls away ahead of the footer. Fixed, then constant: the script never moves it scroll by scroll, so it cannot slip on a fast flick.
      const free=()=>{const h=cropPreview.held;cropPreview.held=null;if(h&&h.spacer)h.spacer.remove();if(h)s.style.position=s.style.top=s.style.left=s.style.width=s.style.zIndex=s.style.margin=s.style.transform='';};
      if(getComputedStyle(w).position!=='sticky'){cancelAnimationFrame(cropPreview.raf);cropPreview.raf=0;cropPreview.cur=0;free();return clear();}
      // It is measured after every change to the preview's size (below), never before.
      // `d` is how far down the card the preview sits when it has reached the end of it, worked out from the sizes themselves (so it is
      // right even in the middle of a resize): the card's height, less the preview's height and the room kept under it.
      const settle=()=>{const stick=parseFloat(getComputedStyle(w).top)||0,h=cropPreview.held,r=s.getBoundingClientRect(),d=r.height-w.getBoundingClientRect().height-(parseFloat(w.style.marginBottom)||0);
        // where the card would be if nothing held it, and where the lab's page area ends (24px is kept between the card and what follows)
        const host=s.getRootNode().host,area=host&&host.parentElement,limit=area?area.getBoundingClientRect().bottom-24:Infinity;
        const at=h&&h.spacer?h.spacer.getBoundingClientRect():null,nTop=at?at.top:h?r.top-h.k:r.top,nLeft=at?at.left:r.left;
        if(nTop+d>=stick-.5||(at&&Math.abs(at.width-r.width)>1))return free();
        if(limit-r.height>=stick-d){ // held: fixed to the screen
          if(!at){free();const spacer=document.createElement('div');spacer.style.cssText='height:'+r.height+'px;margin:'+getComputedStyle(s).margin;s.after(spacer);cropPreview.held={spacer};s.style.position='fixed';s.style.margin='0';s.style.width=r.width+'px';s.style.zIndex='5';}
          else h.spacer.style.height=r.height+'px';
          s.style.left=nLeft+'px';s.style.top=(stick-d)+'px';return;}
        // pushed on by the end of the lab's area: back in the page, a constant distance below its own place
        const k=limit-(nTop+r.height);if(at||!h){free();cropPreview.held={k:0};s.style.position='relative';s.style.zIndex='5';}
        if(Math.abs(k-cropPreview.held.k)>.5){cropPreview.held.k=k;s.style.transform='translateY('+k.toFixed(1)+'px)';}};
      const past=w.getBoundingClientRect().top-s.getBoundingClientRect().top;
      const width=wrap.clientWidth,k=width/W,full=k*H;let rest=+wrap.dataset.rest||0;if(!wrap.style.height||wrap.dataset.restW!==String(width)){const keep=wrap.style.height;wrap.style.height='';rest=wrap.clientHeight;wrap.style.height=keep;wrap.dataset.rest=rest;wrap.dataset.restW=width;}
      const box=letterBox(),tall=k*state.zoom*box.h,mid=k*(H/2+state.panY+state.zoom*(box.y-H/2)),band=Math.round(rest*.64),room=rest-band; // one fixed height when pinned (d): it does not change with what is typed. The stitching is still centred in it.
      const goal=room<8||past<1?0:Math.min(past,room),from=.18*(full-rest),to=Math.max(0,Math.min(full-band,mid-band/2));
      // Where the pinning ends (d): the preview lets go when the cart button arrives just under it, so the two leave the screen together
      // and the preview never slides over the button. A sticky box lets go when its bottom margin meets the end of the card, so the margin
      // is made as tall as the button's part of the panel, and the panel is pulled back up by the same amount (nothing moves).
      // The space kept above the button is at most 24px, and never reaches up into what sits above it: a selected thread on the bottom
      // row has a ring around it, which showed as a sliver under the preview (d).
      let lead=24;if(btn){const top=btn.getBoundingClientRect().top,above=Math.max(...[...btn.parentElement.children].filter(e=>e!==btn&&e.offsetHeight).map(e=>e.getBoundingClientRect().bottom).filter(b=>b<=top+1));if(isFinite(above))lead=Math.max(4,Math.min(24,top-above-7));}
      const end=btn&&past>=1?Math.max(0,s.getBoundingClientRect().bottom-btn.getBoundingClientRect().top+lead):0;
      // Every value is set together from one number (how much is cropped), so the panel below never moves.
      const put=c=>{if(c<.5&&!end){clear();return settle();}const mb=Math.max(c,end),off=from+(to-from)*(room>0?c/room:0);
        wrap.style.flex='none';wrap.style.height=(rest-c)+'px';w.style.marginBottom=mb+'px';side.style.marginTop=(-10-(mb-c))+'px';
        // never exactly 0px: letterY() reads a 0px position as the product popup's layout
        scene.style.objectPosition='50% '+(-Math.max(.01,off)).toFixed(2)+'px';w.classList.toggle('cropped',c>6);settle();};
      // Scrolling moves it a little at a time, so it simply follows. A sudden change (the phone's keyboard opening moves the page in one go)
      // is eased over a few frames instead of snapping.
      const cur=cropPreview.cur||0;cropPreview.put=put;cropPreview.goal=goal;
      if(!cropPreview.raf&&Math.abs(goal-cur)<=28){cropPreview.cur=goal;return put(goal);}
      if(!cropPreview.raf){const step=()=>{const d=cropPreview.goal-cropPreview.cur;if(Math.abs(d)<1){cropPreview.cur=cropPreview.goal;cropPreview.raf=0;}else{cropPreview.cur+=d*.2;cropPreview.raf=requestAnimationFrame(step);}cropPreview.put(cropPreview.cur);};cropPreview.raf=requestAnimationFrame(step);}}
    // What goes with each uploaded snapshot (d): the design, the page, the device and what the shop knows. The upload server saves it as a
    // private text file named after the image. Nothing here is looked up or waited for: it is all already in the browser.
    // The cart id, Shopify's visitor id and a signed-in customer's id and email are personal data, so they are left out when the shopper
    // has refused tracking in the cookie banner (`consent` says which it was). It can never break an upload: any error gives a stub.
    // Kept while the studio is open: how the design came about (time spent, earlier names, what was tried) and what was in the cart.
    const journey={t0:0,edits:0,fonts:new Set(),threads:new Set(),colours:new Set(),items:new Set()};let cartSnap=null;
    function analyticsAllowed(){try{return window.Shopify?.customerPrivacy?.analyticsProcessingAllowed?.()===true;}catch(e){return false;}}
    function journeyNote(){if(!analyticsAllowed())return;try{if(!journey.t0)journey.t0=Date.now();journey.fonts.add(fonts[state.font].name);journey.threads.add(threads[state.thread].name);journey.colours.add(fabrics[state.fabric].name);try{journey.items.add(product.name);}catch(e){}}catch(e){}}
    // The cart as it stands, read quietly in the background (never during the add itself), so the snapshot can say what else was in it.
    function cartPeek(){if(!analyticsAllowed()||embed.mode==='studio'||cartPeek.busy)return;cartPeek.busy=true;fetch('/cart.js',{credentials:'same-origin'}).then(r=>r.ok?r.json():null).then(c=>{if(c)cartSnap={count:c.item_count,total:c.total_price/100,currency:c.currency,items:(c.items||[]).slice(0,8).map(i=>({title:i.product_title,variant:i.variant_title||'',qty:i.quantity,price:i.final_line_price/100}))};}).catch(()=>{}).then(()=>{cartPeek.busy=false;});}
    function uploadMeta(){try{
      const ds=typeof MOUNT!=='undefined'&&MOUNT.dataset?MOUNT.dataset:{},cookie=n=>{const m=document.cookie.match(new RegExp('(?:^|; )'+n+'=([^;]*)'));return m?decodeURIComponent(m[1]):'';};
      const S=window.Shopify||{},ok=analyticsAllowed();
      let item='';try{item=embed.mode==='product'?(embed.title||ds.title||''):product.name;}catch(e){}
      let handle='';try{handle=embed.mode==='lab'?labHandle():(embed.product||'');}catch(e){}
      const n=letters(state.text),q=new URLSearchParams(location.search),utm={};['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(k=>{if(q.get(k))utm[k]=q.get(k);});
      const ua=navigator.userAgent,inApp=/Instagram/.test(ua)?'Instagram':/FBAN|FBAV/.test(ua)?'Facebook':/TikTok|musical_ly|Bytedance/i.test(ua)?'TikTok':/Pinterest/.test(ua)?'Pinterest':'';
      journeyNote();
      const m={v:2,
        design:{text:state.text.trim(),weight:state.weight,length:state.length,letters:n,font:fonts[state.font].name,thread:threads[state.thread].name,colour:fabrics[state.fabric].name,item,handle,embroideryPrice:embPrice(n)},
        journey:{seconds:Math.round((Date.now()-journey.t0)/1000),edits:journey.edits,fontsTried:[...journey.fonts],threadsTried:[...journey.threads],coloursTried:[...journey.colours],itemsTried:[...journey.items]},
        page:{mode:embed.mode,host:location.host,path:location.pathname,referrer:document.referrer||''},
        device:{language:navigator.language||'',timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone||'',screen:screen.width+'x'+screen.height,viewport:innerWidth+'x'+innerHeight,pixelRatio:window.devicePixelRatio||1,touch:navigator.maxTouchPoints>0,
          connection:(navigator.connection&&navigator.connection.effectiveType)||'',darkMode:!!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches),inApp,userAgent:ua},
        shop:{country:S.country||'',currency:(S.currency&&S.currency.active)||'',signedIn:!!ds.customerId},
        consent:ok};
      if(!ok)return essentialMeta(m);
      if(Object.keys(utm).length)m.page.utm=utm;
      if(cartSnap)m.cart=cartSnap;
      // The visit (kept by a small script on every page of the shop: first landing page, this visit's landing page, ad clicks, visit count).
      let vis=null;try{vis=JSON.parse(localStorage.getItem('tw_visit')||'null');}catch(e){}
      if(ok){m.shop.cart=cookie('cart').split('?')[0];m.shop.visitor=cookie('_shopify_y');if(ds.customerId)m.customer={id:ds.customerId,email:ds.customerEmail||'',orders:ds.customerOrders||''};
        if(vis)m.visit={firstSeen:vis.first||'',visits:vis.visits||1,designsBefore:vis.designs||0,firstLanding:vis.firstLanding||null,landing:vis.landing||null,clicks:vis.clicks||null,utm:vis.utm||null};
        // Klaviyo keeps its own id for a visitor in a cookie; for someone who gave their email on this device (the newsletter), the email can be in it too.
        try{const k=cookie('__kla_id');if(k){const j=JSON.parse(atob(k)),email=j.email||j.$email||'';if(email||j.$exchange_id)m.klaviyo={email,exchange:j.$exchange_id||''};}}catch(e){}}
      // A test upload says who made it (d): Claude's test browser sets tw_added_by, and ?tw_by=Name in the address does the same by hand.
      // The gallery shows it as "Added by Claude", so tests are never mistaken for shoppers.
      try{const by=q.get('tw_by')||localStorage.getItem('tw_added_by')||'';if(by)m.addedBy=String(by).slice(0,40);}catch(e){}
      if(navigator.webdriver)m.automated=true;
      try{if(vis){vis.designs=(vis.designs||0)+1;localStorage.setItem('tw_visit',JSON.stringify(vis));}}catch(e){}
      // the next design starts its own journey, and the cart is read again once this add has landed
      journey.t0=0;journey.edits=0;journey.fonts.clear();journey.threads.clear();journey.colours.clear();journey.items.clear();setTimeout(cartPeek,4000);
      return m;}catch(e){return{v:2,consent:false};}}
    function essentialMeta(m){
      const minimal={v:2,consent:false,design:m.design,page:{mode:embed.mode}};
      if(navigator.webdriver)minimal.automated=true;
      const by=new URLSearchParams(location.search).get('tw_by');
      if(by)minimal.addedBy=by.slice(0,40);
      return minimal;
    }
    // Add to cart (or Save) with nothing typed: a gentle nudge in the same bubble. The cursor goes to the box, which gives a small wiggle.
    function askName(){const field=root.querySelector('.text-field'),tip=$('goneTip'),input=$('name'),row=root.querySelector('label[for=name]');if(!field||!tip||!input){toast('Type a name first.');return;}
      const few=MAX_LETTERS<=3;tip.querySelector('b').textContent=few?'What initials should we embroider?':'What name should we embroider?';$('goneWhy').textContent=few?'Type them here and watch them stitch.':'Type it here and watch it stitch.';
      field.classList.add('told');if(row)row.parentElement.classList.add('hush');goneFresh=true;
      field.classList.remove('nudge');void field.offsetWidth;field.classList.add('nudge');
      input.focus({preventScroll:true});field.scrollIntoView({block:'center',behavior:'smooth'});}
    function applyProduct(p){
      product=p;
      // The colour buttons are built once, in the fabrics' own order; `order` puts them in the product's order (the store's).
      const at=p.colors.map(c=>fabricIndex(p.line,c)),shown=at.filter(i=>i>=0);
      $('fabrics').querySelectorAll('button').forEach((b,i)=>{const k=at.indexOf(i);b.hidden=k<0;b.style.order=k<0?'':String(k);});
      $('productName').textContent=p.name;$('fabricLabel').textContent=p.line==='beanie'?'Beanie color':/set/i.test(p.name)?'Set color':'Blanket color';
      $('productMenu').querySelectorAll('.pick-row').forEach((r,i)=>r.setAttribute('aria-checked',String(PRODUCTS[i]===p)));
      // An initials-only item keeps the first letters of a longer name, in capitals like typed initials, and says so under the text box.
      // What was typed is remembered (`kept`), so moving on to an item that takes a full name brings the name back, unless the box was edited since.
      const invalid=nameField.hasAttribute('aria-invalid'),base=invalid?nameField.value:kept&&state.text===kept.to?kept.from:state.text;
      setMax(p.max,/adult/i.test(p.name));
      const full=inputText(base).trim(),shorten=!invalid&&letters(full)>p.max&&p.max<=3;
      let next=full;
      if(shorten){
        next='';let count=0;
        for(const ch of full){if(ch!==' '&&++count>p.max)break;next+=ch;}
        next=next.trimEnd();
      }
      const error=embroideryInputError(next);
      kept=!error&&next!==base?{from:base,to:next}:null;
      state.text=error?'':next;nameField.value=error?base:next;showNameError(error);
      tellGone(shorten&&!error?p:null);
      // The colour carries over by name: Sky Blue on the Sawa stays Sky Blue on the Popcorn. An item without that colour starts on its own starting colour.
      if(!shown.includes(state.fabric)&&shown.length){const same=p.colors.findIndex(c=>fabricIndex(fabrics[state.fabric].line,c)===state.fabric);{const start=at[p.colors.indexOf(startOf(p))];state.fabric=same>=0&&at[same]>=0?at[same]:start>=0?start:shown[0];}/* At start-up (?tw_item=) this runs before ensureTexture exists and before init(), which loads this fabric itself: only reload once the studio is up. */if(ready)ensureTexture(fabrics[state.fabric]).then(()=>{drawCloth();requestRender();});}
      paintTotal.on=true;updateControls();updatePick();spaceSwatches();if(ready){makeGeometry();requestRender();}
    }
    {const a=$('productLink');if(a){['pointerdown','mouseenter','focus','click','contextmenu'].forEach(ev=>a.addEventListener(ev,()=>{const u=productUrl();if(u)a.href=u;}));addEventListener('resize',placeLink);document.fonts.ready.then(placeLink);}}
    // Track counts only when permitted. Do not retain earlier drafts of the name.
    root.addEventListener('click',()=>setTimeout(journeyNote,0));
    $('name').addEventListener('input',()=>{if(!analyticsAllowed())return;journeyNote();journey.edits++;if(!cartSnap)cartPeek();});
    if(embed.mode!=='studio'){if(window.requestIdleCallback)requestIdleCallback(cartPeek,{timeout:4000});else setTimeout(cartPeek,1500);}
    // A product page with an embroidery saved on it (d): choosing another colour of the same item takes the embroidery along. The colour
    // swatches (the Swatch King app) each carry the other product's address in a `swatch-url` attribute; the click is taken over here and
    // the page goes to that address with the text, font and thread in it, which the next page reads to show the same embroidery.
    // Without a saved embroidery the app handles the click itself, as before.
    if(embed.mode==='product')document.addEventListener('click',e=>{try{
      if(!saved||!saved.text||!e.target.closest)return;const hit=e.target.closest('.swatches-type-products .swatch-view-item, .swatches-type-products [swatch-url]');if(!hit)return;
      const holder=hit.matches('[swatch-url]')?hit:hit.querySelector('[swatch-url]'),url=holder&&holder.getAttribute('swatch-url');if(!url)return;
      const dest=new URL(url,location.origin),last=s=>s.replace(/[/]+$/,'').split('/').pop();if(dest.origin!==location.origin||last(dest.pathname)===last(location.pathname))return;
      dest.searchParams.set('tw_text',saved.text);dest.searchParams.set('tw_font',fonts[saved.font].name);dest.searchParams.set('tw_thread',threads[saved.thread].name);
      if(submitting||reviewRequired){e.preventDefault();e.stopImmediatePropagation();return;}
      for(const key of ['tw_weight','tw_length'])dest.searchParams.delete(key);
      for(const [key,value] of Object.entries(stitchParams(saved)))dest.searchParams.set(key,value);
      e.preventDefault();e.stopImmediatePropagation();location.href=dest.href;}catch(err){}},true);
    // The tip under the text box goes away on the next edit, click or Escape, in every mode.
    nameField.addEventListener('input',()=>tellGone(null));document.addEventListener('click',()=>{if(goneFresh)goneFresh=false;else tellGone(null);});root.addEventListener('keydown',e=>{if(e.key==='Escape')tellGone(null);});
    // How tall the preview is, for the phone layout where it sticks to the top (see the stylesheet).
    {const sizePreview=()=>{const w=root.querySelector('.workspace');if(w&&w.offsetHeight)shell.style.setProperty('--tw-preview-h',w.offsetHeight+'px');};sizePreview();addEventListener('resize',sizePreview);document.fonts.ready.then(sizePreview);
      // Pinned = the preview is sticking and the card has scrolled up behind it.
      const pin=()=>{const w=root.querySelector('.workspace'),s=root.querySelector('.studio');if(!w||!s)return;w.classList.toggle('pinned',getComputedStyle(w).position==='sticky'&&s.getBoundingClientRect().top<w.getBoundingClientRect().top-2);};const both=()=>{pin();cropPreview();requestAnimationFrame(cropPreview);};addEventListener('scroll',both,{passive:true});addEventListener('resize',both);both();
      // iOS moves the page when the keyboard opens or closes without always saying it scrolled, so the preview is also checked then.
      if(window.visualViewport){visualViewport.addEventListener('resize',both);visualViewport.addEventListener('scroll',both);}
      const later=()=>[60,250,500].forEach(ms=>setTimeout(both,ms));root.addEventListener('focusin',later);root.addEventListener('focusout',later);}
    // The photo and name are the menu button. Each row of the menu: a photo, the name, and what can be stitched on it.
    if(embed.mode!=='product'){const menu=$('productMenu'),btn=$('productButton');
      const setOpen=on=>{menu.hidden=!on;btn.setAttribute('aria-expanded',String(on));};
      PRODUCTS.forEach(p=>{const r=document.createElement('button');r.type='button';r.className='pick-row';r.setAttribute('role','menuitemradio');r.setAttribute('aria-checked','false');
        const im=document.createElement('img');im.alt='';im.src=PHOTOS[p.name+'|'+startOf(p)]||'';const text=document.createElement('span'),name=document.createElement('b'),cap=document.createElement('small');
        name.textContent=p.name;cap.textContent=(p.max<=3?'Initials':'Names')+', up to '+p.max+' letters';text.append(name,cap);r.append(im,text);r.insertAdjacentHTML('beforeend','<svg viewBox="0 0 12 9" aria-hidden="true"><path d="M1 4.6l3.4 3.2L11 1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>');
        r.addEventListener('click',()=>{applyProduct(p);setOpen(false);btn.focus();});menu.append(r);});
      btn.addEventListener('click',()=>setOpen(menu.hidden));
      document.addEventListener('click',e=>{if(menu.hidden)return;const path=e.composedPath();if(!path.includes(menu)&&!path.includes(btn))setOpen(false);});
      root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){setOpen(false);btn.focus();}});
      addEventListener('resize',()=>{paintTotal();spaceSwatches();});document.fonts.ready.then(()=>{paintTotal();spaceSwatches();});
      // The standalone page and the store's lab page are The Embroidery Lab. A product page's popup keeps "Add Hand Embroidery".
      {const h=root.querySelector('.panel-head h2');if(h){h.textContent='The Embroidery Lab';fitHeading();}}
      // The lab opens on the first product, unless the address names one: ?tw_item=adult-popcorn-blanket (the product's
      // name, any case or punctuation). The Embroidery Lab cards in the store's collections use it, so the card in the
      // beanie collection opens on a beanie and the one in adult blankets on the adult blanket.
      {const norm=t=>String(t).toLowerCase().replace(/[^a-z]/g,''),want=norm(new URLSearchParams(location.search).get('tw_item')||'');
        applyProduct(want&&PRODUCTS.find(p=>norm(p.name)===want)||PRODUCTS[0]);}}
    function commitName(){
      if(submissionBusy())return;
      const raw=nameField.value,v=inputText(raw),message=embroideryInputError(v);
      if(!message&&v!==raw){
        // Keep the caret in place when an edit in the middle changes case or NFC length.
        const a=nameField.selectionStart,b=nameField.selectionEnd;
        nameField.value=v;
        if(a!==null&&b!==null)nameField.setSelectionRange(inputText(raw.slice(0,a)).length,inputText(raw.slice(0,b)).length);
      }
      showNameError(message);
      state.text=message?'':v.trim();
      if(!message&&kept&&kept.to!==state.text)kept=null;
      updateControls();placeLink();clearTimeout(debounce);
      debounce=setTimeout(()=>{makeGeometry();requestRender();},40);
    }
    nameField.addEventListener('compositionstart',()=>{composingName=true;});
    nameField.addEventListener('compositionend',()=>{composingName=false;commitName();});
    nameField.addEventListener('input',e=>{if(!composingName&&!e.isComposing)commitName();});
    for(const key of ['weight','length'])$(key).addEventListener('input',e=>{state[key]=+e.target.value;updateControls();requestRender();});
    $('advanced').addEventListener('click',()=>{state.advanced=!state.advanced;updateControls();});
    function zoomTo(n){state.zoom=Math.max(1,Math.min(3,n));if(state.zoom===1)state.panX=state.panY=0;updateControls();drawView();}
    $('zoomIn').addEventListener('click',()=>zoomTo(state.zoom+.25));$('zoomOut').addEventListener('click',()=>zoomTo(state.zoom-.25));
    $('resetView').addEventListener('click',()=>{state.panX=state.panY=0;zoomTo(1);});
    $('canvaswrap').addEventListener('wheel',e=>{e.preventDefault();zoomTo(state.zoom+(e.deltaY<0?.15:-.15));},{passive:false});
    let drag=null;
    const touches=new Map();let pinch=null;
    $('canvaswrap').addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;touches.set(e.pointerId,e);
      if(touches.size===2){const [a,b]=[...touches.values()];drag=null;pinch={dist:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),zoom:state.zoom};}
      else drag={x:e.clientX,y:e.clientY,px:state.panX,py:state.panY};
      try{$('canvaswrap').setPointerCapture(e.pointerId);}catch(_){}});
    $('canvaswrap').addEventListener('pointermove',e=>{if(touches.has(e.pointerId))touches.set(e.pointerId,e);
      if(pinch&&touches.size===2){const [a,b]=[...touches.values()];zoomTo(pinch.zoom*Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)/pinch.dist);return;}
      if(!drag)return;const rect=canvas.getBoundingClientRect();state.panX=Math.max(-W*(state.zoom-1)/2,Math.min(W*(state.zoom-1)/2,drag.px+(e.clientX-drag.x)*W/rect.width));state.panY=Math.max(-H*(state.zoom-1)/2,Math.min(H*(state.zoom-1)/2,drag.py+(e.clientY-drag.y)*H/rect.height));drawView();});
    ['pointerup','pointercancel','lostpointercapture'].forEach(event=>$('canvaswrap').addEventListener(event,e=>{touches.delete(e.pointerId);drag=null;if(touches.size<2)pinch=null;}));
    // ---- Shopify cart ----
    // Only on a real product page (the theme's cart and drawer exist and this is not the studio's preview).
    const canSell=()=>(embed.mode==='product'||embed.mode==='lab')&&!previewing&&!!(window.theme&&window.theme.cart&&window.theme.drawer);
    // A click on the page's Add button never goes quiet: if the theme's cart isn't there, say so.
    const tryAdd=(btn,withEmbroidery)=>{if(canSell())addToCart(btn,withEmbroidery);else notify('Could not add to cart. Please refresh the page and try again.');};
    // "Custom Hand Embroidery" variants, one per letter count; looked up by title at run time, this list is the fallback.
    const EMBROIDERY_HANDLE='custom-embroidery';
    const EMBROIDERY_VARIANTS=['44110949548211','44110949580979','44110949613747','44110949646515','44110949679283','44110949712051','44110949744819','44110949777587','44110949810355','44110949843123','44110949875891','44110949908659','44110949941427','44110949974195','44110950006963','44110950039731','44110950072499','44110950105267','44110950138035','44110950170803'];
    const UPLOAD_URL='https://dpluspl.us/api/aubaby', IMAGE_BASE='https://do-myspace.sfo3.digitaloceanspaces.com/uploads/';
    const productJson={};const fetchProduct=h=>productJson[h]||(productJson[h]=bounded(fetch('/products/'+h+'.js',{credentials:'same-origin'}).then(r=>r.ok?r.json():null),8500).catch(()=>null).then(j=>{if(!j)delete productJson[h];return j;}));
    const generateId=()=>Date.now().toString(36)+'-'+Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
    // The unzoomed render, scaled down; zoom and pan only ever touch the on-screen copy.
    // Full width, cropped to a band centred on the lettering (720 of the 1150 canvas rows), scaled to 800×360.
    // A 2.2:1 window around the lettering: a little wider than the name, so long names fill it and short names aren't lost in knit.
    // The stitches' real pixel bounds: the embroidery is drawn alone on a cleared canvas, its alpha scanned, then the artwork redrawn.
    function inkBounds(){if(!geometry||!paths.length)return null;artwork.width=W;drawEmbroidery();const d=art.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=-1,y1=-1;for(let y=0;y<H;y+=2){for(let x=0;x<W;x+=2){if(d[(y*W+x)*4+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}}renderArtwork();return x1<0?null:{x0,y0,x1,y1};}
    // A design link's card (d, 2026-12-13): the stitches are drawn alone and measured exactly as inkBounds does, then the knit is
    // put behind them instead of clearing and drawing everything again. With the font guide on, or nothing to stitch, the usual way.
    function onceCrop(){if(!geometry||!paths.length||state.guide)return drawnCrop();if(fabrics[state.fabric].lane)drawCloth();artwork.width=W;drawEmbroidery();const d=art.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=-1,y1=-1;for(let y=0;y<H;y+=2){for(let x=0;x<W;x+=2){if(d[(y*W+x)*4+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}}}art.globalCompositeOperation='destination-over';art.drawImage(cloth,0,0);art.globalCompositeOperation='source-over';drawView();return cropFrom(x1<0?null:{x0,y0,x1,y1});}
    function cropRect(){return cropFrom(inkBounds());}
    // The same cloth window across faces prevents narrow words looking like thicker yarn.
    function cropFrom(b){if(!b){const ch=720;return{x:0,y:Math.max(0,Math.min(H-ch,Math.round(letterY()-ch/2))),cw:W,ch};}const bw=b.x1-b.x0,bh=b.y1-b.y0,cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2;let cw=Math.max(1220,bw+64,(bh+44)*2.2);cw=Math.min(cw,W);let ch=cw/2.2;if(ch>H){ch=H;cw=ch*2.2;}return{x:Math.max(0,Math.min(W-cw,cx-cw/2)),y:Math.max(0,Math.min(H-ch,cy-ch/2)),cw,ch};}
    function cropJpeg(w,h,q,r=cropRect()){const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(artwork,r.x,r.y,r.cw,r.ch,0,0,w,h);return c.toDataURL('image/jpeg',q);}
    function snapshotJpeg(r){return cropJpeg(1000,455,.88,r);}
    // Card thumbnail: a tight crop around the lettering (2.2:1, same as the card's image box), so the name reads at a glance.
    function thumbJpeg(r){return cropJpeg(600,273,.86,r);}
    // The artwork drawn up to date, and the crop around its stitches. Measuring the stitches (inkBounds) already redraws the
    // artwork when there are stitches; only when there are none is it drawn here. (d, 2026-12-13: it used to be drawn twice.)
    function drawnCrop(){if(!(geometry&&paths.length))renderArtwork();return cropRect();}
    // A saved photograph, its metadata, and its order must describe exactly the same lettering.
    function stitchParams(d){const p={};if(d.weight!==5)p.tw_weight=d.weight;if(d.length!==10)p.tw_length=d.length;return p;}
    function applyStitchSettings(d){
      for(const key of ['weight','length']){
        const control=$(key),value=Number(d[key]),min=+control.min,max=+control.max;
        const valid=value>=min&&value<=max&&Number.isInteger((value-min)/+control.step);
        control.value=valid?value:control.defaultValue;state[key]=+control.value;
      }
    }
    function designState(){
      const {text,font,thread,fabric,weight,length}=state;
      return {text:text.trim(),font,thread,fabric,weight,length,n:letters(text),handle:embed.mode==='lab'?labHandle():embed.product};
    }
    async function captureDesign(){
      const design=designState(),tf=fabrics[design.fabric],han=hanLoad(design.text);
      const texture=tf.texture&&!tf.pattern&&!tf.photoCanvas;
      if(han||texture)await Promise.all([han,texture?ensureTexture(tf):null]);
      const now=designState();
      if(Object.keys(design).some(k=>now[k]!==design[k]))throw Error('The design changed. Please check your preview and try again.');
      if(texture)drawCloth();
      clearTimeout(debounce);cancelAnimationFrame(raf);
      const guide=state.guide;
      try{
        state.guide=false;makeGeometry();
        if(incompleteWord)throw Error('This font could not draw every character. Please try another font.');
        if(!geometry||!paths.length)throw Error('The preview is empty. Check your lettering and try again.');
        const crop=drawnCrop(),thumb=thumbJpeg(crop),image=snapshotJpeg(crop);
        if(!image.startsWith('data:image/jpeg;base64,'))throw Error('Could not create the preview. Please try again.');
        return {...design,id:generateId(),thumb,image,meta:uploadMeta()};
      }finally{state.guide=guide;if(guide)requestRender();}
    }
    async function uploadSnapshot(design){
      const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),8000);
      try{
        const {image,id}=design,meta=design.meta.consent&&!analyticsAllowed()?essentialMeta(design.meta):design.meta;
        const r=await fetch(UPLOAD_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({image,fileName:id+'.jpg',meta}),signal:ctl.signal});
        return r.ok;
      }catch(e){return false;}finally{clearTimeout(timer);}
    }
    // Never repeat the cart POST on a network error. A timed-out write may have succeeded.
    async function bounded(task,ms){
      let timer;
      try{return await Promise.race([task,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('The store took too long to respond.')),ms);})]);}
      finally{clearTimeout(timer);}
    }
    function shopPath(path){return (window.Shopify?.routes?.root||'/')+path;}
    async function cartStatus(item,initial=false){
      const read=async()=>{
        const r=await fetch(shopPath('cart.js'),{credentials:'same-origin',cache:'no-store'});
        if(!r.ok)throw Error('Cannot read the cart.');
        return (await r.json()).items;
      };
      const lines=await bounded(read(),6000);
      if(!Array.isArray(lines))throw Error('Cannot read the cart.');
      const id=i=>String(i.variant_id??i.id);
      const matching=lines.filter(i=>i.properties?._image===item.image);
      if(!matching.length&&!lines.some(i=>!i.properties?._image&&(id(i)===item.variantId||id(i)===item.embroideryId)))return 'removed';
      const parent=matching.find(i=>id(i)===item.variantId),fee=matching.find(i=>id(i)===item.embroideryId);
      if(matching.length!==2||!parent||!fee||!(parent.quantity>0)||parent.quantity!==fee.quantity||(initial&&parent.quantity!==item.qty))return 'partial';
      if(fee.parent_relationship?.parent?.key&&fee.parent_relationship.parent.key!==parent.key)return 'partial';
      return Object.entries(item.properties).every(([k,v])=>fee.properties[k]===v)?'paired':'partial';
    }
    function requireReview(message){
      reviewRequired=true;added=null;document.documentElement.classList.remove('tw-is-added');
      const host=summaryHost()||cartButton.parentElement;
      const trigger=document.querySelector('[data-threadwork-open]');if(trigger)trigger.hidden=true;
      if(host===summaryHost())host.replaceChildren();
      const note=document.createElement('p'),link=document.createElement('a');
      note.setAttribute('role','alert');note.textContent=message+' ';
      link.href=shopPath('cart');link.textContent='Review cart';note.append(link);host.append(note);
      cartButton.disabled=true;
    }
    function lockSubmission(btn,savingCard=false){
      submitting=true;
      const host=summaryHost(),controls=host?[...host.querySelectorAll('button:not(:disabled)')]:[];
      for(const el of controls)el.disabled=true;
      const input=$('name');input.readOnly=true;shell.inert=true;if(host)host.inert=true;
      setBusy(true,btn);
      if(savingCard)btn.textContent='Saving embroidery…';
      return ()=>{
        submitting=false;input.readOnly=false;shell.inert=false;if(host)host.inert=false;
        for(const el of controls)el.disabled=false;
        setBusy(false,btn);paintTotal();
        if(reviewRequired)cartButton.disabled=true;
      };
    }
    const cartButton=$('download');
    const setBusy=(on,btn=cartButton)=>{btn.disabled=on;btn.setAttribute('aria-busy',String(on));{const keep=on&&(btn.dataset.idle||'').match(/[$][0-9][0-9,.]*/);btn.innerHTML=on?'Adding to cart <span class="tw-spin" aria-hidden="true"></span>'+(keep?'<span hidden>'+keep[0]+'</span>':''):(btn.dataset.idle||'Add to Cart');}};
    async function addToCart(btn=cartButton,withEmbroidery=true){
      if(submitting||reviewRequired||withEmbroidery&&!ready)return;
      if(withEmbroidery&&!checkEmbroideryInput())return;
      const lab=embed.mode==='lab',handle=lab?labHandle():embed.product;
      // Read the selection from this product's form at click time. A variant
      // query parameter alone can outlive the page it belongs to.
      const page=summaryHost()?.closest('.product-page--root')||document;
      const select=!lab&&page.querySelector('.product-buy-buttons--select[name="id"]');
      const choice=select&&select.querySelector('option[selected]');
      if(select&&(!choice||choice.disabled||page.querySelector('.product-buy-buttons--primary:disabled'))){
        notify('Please select an available product option.');return;
      }
      const selected=choice?.value||embed.variant;
      const urlVariant=!lab&&!selected?new URLSearchParams(location.search).get('variant'):null;
      const quantity=page.querySelector('.product-page--block .quantity-selector--input');
      const qty=lab||!quantity?1:Number(quantity.value);
      if(!Number.isSafeInteger(qty)||qty<1){notify('Please choose a whole quantity of at least one.');return;}
      const keep=saved,fromCard=withEmbroidery&&btn!==cartButton&&keep;
      const unlock=lockSubmission(btn);
      let sent=false,justAdded=null,problem='',failure='';
      try{
        // Keep the approved card intact even if the live editor changes while the store is responding.
        const design=withEmbroidery?(fromCard?.image?fromCard:await captureDesign()):null;
        if(fromCard&&!fromCard.image){
          if(['text','font','thread','fabric','weight','length'].some(k=>design[k]!==fromCard[k]))throw Error('Please save your changes before adding this design.');
          saved=design;
        }
        const price=design?bounded(fetchProduct(EMBROIDERY_HANDLE),9000):null;
        let variantId=lab?'':selected,title=lab?'':embed.title,link=lab?'':embed.url;
        const details=lab||!variantId||!title?bounded(handle?fetchProduct(handle):null,9000):null;
        const [emb,prod]=await Promise.all([price,details]);
        if(lab){
          if(!prod)throw Error('That item is unavailable right now.');
          const v=prod.variants.find(x=>x.available);if(!v)throw Error(prod.title+' is sold out.');
          variantId=String(v.id);title=prod.title;link=location.origin+'/products/'+handle;
        }else if(!variantId||!title){
          if(!prod)throw Error('Product not found.');
          const requested=selected||urlVariant;
          const v=prod.variants.find(x=>x.available&&(!requested||String(x.id)===requested));
          if(!v)throw Error('This product option is unavailable.');
          variantId=String(v.id);title=title||prod.title;
        }
        if(!link)link=location.origin+'/products/'+handle;else if(link.startsWith('/'))link=location.origin+link;
        const body=new URLSearchParams();
        body.append('items[0][id]',variantId);body.append('items[0][quantity]',qty);
        if(design){
          const {n,text,id,thumb}=design,font=fonts[design.font],thread=threads[design.thread].name;
          const match=emb&&emb.variants.find(v=>v.title.startsWith(n+' Letter'));
          const embroideryId=match?String(match.id):EMBROIDERY_VARIANTS[n-1];
          if(!embroideryId||match?.available===false)throw Error('No embroidery option for '+n+' letters.');
          const image=IMAGE_BASE+id+'.jpg',u=new URL(link,location.origin);
          u.searchParams.set('tw_text',text);u.searchParams.set('tw_font',font.name);u.searchParams.set('tw_thread',thread);
          u.searchParams.set('variant',variantId);
          for(const [key,value] of Object.entries(stitchParams(design)))u.searchParams.set(key,value);
          const properties={_for:title,_link:u.toString(),'Embroidery Text':text,'Thread Color':thread,Font:font.name,_image:image,_flow:FLOW};
          body.append('items[0][properties][_image]',image);
          body.append('items[1][id]',embroideryId);body.append('items[1][quantity]',qty);body.append('items[1][parent_id]',variantId);
          for(const [k,v] of Object.entries(stitchParams(design)))properties['_'+k]=String(v);
          for(const [k,v] of Object.entries(properties))body.append('items[1][properties]['+k+']',v);
          justAdded={text,n,product:String(title).split(' - ')[0],font:font.name,family:font.family,thread,thumb,image,properties,variantId:String(variantId),embroideryId,qty};
          // Retry only the photograph, with the same ID and bytes. Never sell an unconfirmed image.
          if(!design.up)design.up=uploadSnapshot(design);
          if(!await design.up)design.up=uploadSnapshot(design);
          if(!await design.up){design.up=null;throw Error('The preview could not upload. Please try again.');}
        }
        const addUrl=(window.theme.urls&&window.theme.urls.cart_add?window.theme.urls.cart_add:'/cart/add')+'.js';
        sent=true;
        const res=await bounded(fetch(addUrl,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body.toString()}),15000);
        if(!res.ok){
          let msg=res.statusText;
          try{const j=await bounded(res.json(),2500);msg=j.description||j.message||msg;}catch(e){}
          throw Error(msg);
        }
        await bounded(window.theme.cart.fetchTotals(),6000);
        const refreshed=await bounded(window.theme.cart.updateAllHtml(true),6000);
        if(Array.isArray(refreshed)&&refreshed.some(r=>r?.status==='rejected'))throw Error('Drawer refresh failed.');
        if(justAdded&&await cartStatus(justAdded,true)!=='paired')throw Error('Incomplete embroidery.');
      }catch(e){
        if(sent)problem='We could not confirm every item. Check your cart before adding again or checking out.';
        else failure='Could not add to cart. '+(e.message||'Please try again.');
      }finally{unlock();}
      if(failure){notify(failure);return;}
      closeModal();
      if(problem){requireReview(problem);return;}
      const trigger=document.querySelector('[data-threadwork-open]');if(trigger)trigger.dataset.quiet='1';
      const restore=btn===cartButton?null:saved;
      saved=null;added=embed.mode==='product'?justAdded:null;renderSummary();
      announce('added',justAdded?{letters:justAdded.n,font:justAdded.font,thread:justAdded.thread}:{letters:0});
      try{window.theme.drawer.open('right','cart-drawer',trigger||btn);}catch(e){location.href=shopPath('cart');return;}
      if(added){added.restore=restore;afterDrawer(added);}
    }
    // ---- Save embroidery → summary card on the product page (Option B) ----
    function linkedDesign(){
      const q=new URLSearchParams(location.search),text=inputText(q.get('tw_text')||'').trim();
      if(!text||embroideryInputError(text))return null;
      const norm=s=>s.toLowerCase().replace(/[\s_-]+/g,'');
      const choice=(list,key,index)=>q.get(key)?list.findIndex(x=>norm(x.name)===norm(q.get(key))):index;
      const fi=choice(fonts,'tw_font',state.font),ti=choice(threads,'tw_thread',state.thread);
      if(fi<0||ti<0)return null;
      return{q,text,fi,ti,font:fonts[fi].name,thread:threads[ti].name,n:letters(text)};
    }
    function syncDesignLink(design){
      if(embed.mode!=='product')return;
      try{
        const u=new URL(location.href);
        if(!u.searchParams.has('tw_text'))return;
        for(const key of ['tw_text','tw_font','tw_thread','tw_weight','tw_length'])u.searchParams.delete(key);
        if(design){
          u.searchParams.set('tw_text',design.text);u.searchParams.set('tw_font',fonts[design.font].name);u.searchParams.set('tw_thread',threads[design.thread].name);
          Object.entries(stitchParams(design)).forEach(([k,v])=>u.searchParams.set(k,v));
        }
        history.replaceState(history.state,'',u.href);
      }catch(e){/* A sandboxed preview may not have access to browser history. */}
    }
    const summaryHost=()=>document.getElementById('threadwork-summary');
    const SUMMARY_CSS='#threadwork-summary:empty{display:none}.tw-card{border:1px solid #dddcd3;border-radius:10px;padding:14px;display:grid;grid-template-columns:1fr auto;gap:12px 14px;align-items:center;background:#faf9f5;margin-bottom:12px;text-transform:none}.tw-thumb{grid-column:1/-1;width:100%;height:auto;aspect-ratio:800/360;border-radius:6px;object-fit:cover;display:block;cursor:pointer}.tw-thumb--loading{cursor:default;background:#e9e7e0;display:flex;align-items:center;justify-content:center}.tw-thumb--loading .tw-spin{margin:0;width:22px;height:22px;border-width:2.5px;border-color:rgba(0,0,0,.1);border-top-color:#8c9386}.tw-card--loading .tw-meta{color:#8c9386}.tw-add[disabled]{opacity:.55;cursor:default}.tw-meta{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;font-size:13px;line-height:1.35;color:#5a6358}.tw-meta b{font-weight:600;color:#293d35;font-size:13px}.tw-meta strong{color:#222;font-weight:600}.tw-head{display:flex;flex-wrap:wrap;column-gap:6px;row-gap:2px;align-items:baseline}.tw-amt{margin-left:2px}.tw-links{grid-column:2;display:flex;flex-direction:column;gap:6px;align-items:flex-end;justify-content:center}.tw-links button{background:none;border:0;padding:0;font:inherit;font-size:12px;text-decoration:underline;text-underline-offset:3px;cursor:pointer;color:#293d35;min-height:0;line-height:1.4}.tw-links .tw-remove{color:#8c9386}.tw-add{width:100%;height:62px;border:0;border-radius:5px;background:#aa7a73;color:#fff;font:17px "Gopher Bold",Georgia,serif;text-transform:uppercase;letter-spacing:1px;cursor:pointer}.tw-add[disabled]{opacity:.7;cursor:default}.tw-spin{display:inline-block;width:15px;height:15px;margin-left:5px;vertical-align:-2px;border-radius:50%;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;animation:tw-spin .8s linear infinite}@keyframes tw-spin{to{transform:rotate(360deg)}}.tw-error{margin:8px 0 12px;text-align:center;font-size:12px;color:#9c2a2c;text-transform:none}[data-threadwork-open][hidden]{display:none!important}[data-threadwork-open]:not([hidden]){animation:tw-wiggle 30s ease-in-out 8s infinite;transform-origin:50% 50%}[data-threadwork-open][data-quiet]{animation:none!important}@keyframes tw-wiggle{0%,5%,100%{transform:none}1%{transform:rotate(-1.5deg) scale(1.015)}2%{transform:rotate(1.5deg) scale(1.015)}3%{transform:rotate(-.9deg) scale(1.008)}4%{transform:rotate(.45deg)}}.tw-add .tw-price{font-size:1.08em;line-height:1}.tw-add{margin-bottom:12px}.tw-hint{margin:6px 0 12px;text-align:center;font-size:11px;color:#8c9386;text-transform:none}.tw-card--added .tw-thumb{cursor:default}.tw-card--added .tw-meta{grid-column:1/-1}.tw-tick{color:#6f8a6c;margin-left:2px}.tw-l1,.tw-l2,.tw-l3,.tw-l4{display:none}.tw-fit1 .tw-l1,.tw-fit2 .tw-l2,.tw-fit3 .tw-l3,.tw-fit4 .tw-l4{display:inline}.tw-add.tw-checkout{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;background:#aa7a73;margin-bottom:10px}.tw-co-sub{font:12px "Sofia Pro",sans-serif;text-transform:none;letter-spacing:0;line-height:1.1}.tw-skip{display:block;margin:0 auto 12px;background:none;border:0;padding:4px 6px;font:14px "Sofia Pro",sans-serif;color:#293d35;text-decoration:underline;text-underline-offset:3px;text-transform:none;letter-spacing:0;cursor:pointer;min-height:0}.tw-skip[disabled]{opacity:.6;cursor:default}.tw-skip[hidden]{display:none}html.tw-is-added .product-page--block:has(.aub-coins){display:none!important}html.tw-is-added .tw-skip{margin-bottom:14px}';
    if(embed.mode==='product'){
      cartButton.textContent=FLOW==='direct'?'Add to Cart':'Save embroidery';cartButton.dataset.idle=cartButton.textContent;
      if(!document.getElementById('threadwork-summary-css')){const st=document.createElement('style');st.id='threadwork-summary-css';st.textContent=SUMMARY_CSS;document.head.append(st);}
      // A cart link (?tw_text=…) restores an embroidery once the fonts and knit are in. Until then the card's place is held by a loading card with the details read straight from the URL, and the trigger stays hidden.
      const pendingUrl=linkedDesign();
      if(pendingUrl&&summaryHost()){{const tb=document.querySelector('.product-buy-buttons--root');if(tb&&canSell())tb.style.display='none';}const p=pendingUrl,extra=embPrice(p.n),base=parseInt(embed.price,10),total=isNaN(base)?null:base/100+extra;const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));summaryHost().innerHTML='<div class="tw-card tw-card--loading" aria-busy="true"><div class="tw-thumb tw-thumb--loading"><span class="tw-spin" aria-hidden="true"></span></div><div class="tw-meta"><span class="tw-head"><b>Hand Embroidery</b><strong>'+wasNow(p.n).replace(/[^>\s]+$/,m=>'+<span class="tw-amt">'+m+'</span>')+'</strong></span><span class="tw-what">'+p.n+(p.n===1?' letter':' letters')+' · '+esc([p.text,p.font,p.thread].filter(Boolean).join(' · '))+'</span></div><div class="tw-links"><button type="button" class="tw-modify">Modify</button><button type="button" class="tw-remove">Remove</button></div></div><button type="button" class="tw-add" disabled>'+(total==null?'Add to cart with embroidery':'Add to cart · <span class="tw-price">'+money(total).replace(/.00$/,'')+'</span>')+'</button>';summaryHost().querySelector('.tw-remove').addEventListener('click',()=>{urlRestore.cancelled=true;syncDesignLink(null);renderSummary();});summaryHost().querySelector('.tw-modify').addEventListener('click',()=>{urlRestore.openWhenReady=true;});}
      else{{const t=document.querySelector('[data-threadwork-open]');if(t){t.hidden=false;syncQuiet();}}renderSummary();if(new URLSearchParams(location.search).get('tw_text'))notify('This embroidery link could not be restored. Please review the text, font and thread before adding embroidery.');}
    }
    function notify(msg){const host=summaryHost();if(!shell.hidden||!host){toast(msg);return;}let n=host.querySelector('.tw-error');if(!n){n=document.createElement('p');n.className='tw-error';host.append(n);}n.textContent=msg;}
    const escapeHtml=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    // Verify both lines again after the shopper has had a chance to edit the cart.
    function addedKind(p){return /beanie/i.test(p)?'Beanie':/gift set/i.test(p)?'Gift set':'Blanket';}
    function afterDrawer(item){
      const apply=()=>{if(item===added)checkAdded();};
      let tries=0;(function wait(){const el=document.querySelector('.drawer--instance[aria-expanded="true"]');if(el){const mo=new MutationObserver(()=>{if(el.getAttribute('aria-expanded')!=='true'){mo.disconnect();apply();}});mo.observe(el,{attributes:true,attributeFilter:['aria-expanded']});}else if(++tries<20)setTimeout(wait,100);else apply();})();
    }
    function renderSummary(){
      if(submitting||reviewRequired)return;
      const host=summaryHost();if(!host)return;
      document.documentElement.classList.remove('tw-is-added');
      const trigger=document.querySelector('[data-threadwork-open]'),themeBtn=document.querySelector('.product-buy-buttons--root');
      // The theme's own button is only replaced when the studio can actually sell; otherwise it stays and sells the blanket alone.
      const sellable=canSell();if(themeBtn)themeBtn.style.display=sellable?'none':'';
      // Just added to the cart (d, 2026-11-30): the design stays on the page with a clear "added" line and two ways to check out.
      if(!saved&&added&&sellable){
        const checkoutUrl=((window.Shopify&&window.Shopify.routes&&window.Shopify.routes.root)||'/')+'checkout';
        // Route's controls live in the cart drawer; the open drawer's copy is preferred, any copy will do.
        const routeEl=sel=>document.querySelector('.drawer--instance '+sel)||document.querySelector(sel);
        const go=async(sel,btn)=>{
          if(submitting||reviewRequired||!added)return;
          const item=added;cartRead++;submitting=true;btn.disabled=true;btn.setAttribute('aria-busy','true');
          const status=await cartStatus(item).catch(()=>'unknown');
          submitting=false;
          if(status!=='paired'){requireReview('We could not confirm your embroidery. Please review your cart before checkout.');return;}
          const r=routeEl(sel);
          setTimeout(()=>{btn.disabled=false;btn.removeAttribute('aria-busy');},8000);
          if(r)r.click();else location.href=checkoutUrl;
        };
        host.innerHTML='<div class="tw-card tw-card--added"><img class="tw-thumb" alt="" src="'+added.thumb+'"><div class="tw-meta" role="status"><span class="tw-head"><b><span class="tw-l1">Your '+addedKind(added.product).toLowerCase()+' with hand embroidery is in your cart.</span><span class="tw-l2">Your '+addedKind(added.product).toLowerCase()+' with embroidery is in your cart.</span><span class="tw-l3">Your '+addedKind(added.product).toLowerCase()+' is in your cart.</span> <span class="tw-tick" aria-hidden="true">\u2713</span></b></span><span class="tw-what">'+added.n+(added.n===1?' letter':' letters')+' · '+escapeHtml(added.text)+' · '+escapeHtml(added.font)+' · '+escapeHtml(added.thread)+'</span></div></div>'+
          '<button type="button" class="tw-add tw-checkout"><span class="tw-co-main">Checkout now</span><span class="tw-co-sub" hidden></span></button><button type="button" class="tw-skip">Checkout without package protection</button>';
        host.querySelector('.tw-checkout').addEventListener('click',e=>go('[data-route-cloned-button]',e.currentTarget));
        host._fit=()=>{const c=host.querySelector('.tw-card--added'),b=c&&c.querySelector('.tw-head b');if(!b)return;const one=()=>b.getBoundingClientRect().height<=parseFloat(getComputedStyle(b).fontSize)*1.9;for(const n of (window.innerWidth<768?[2,3]:[1,2,3])){c.classList.remove('tw-fit1','tw-fit2','tw-fit3','tw-fit4');c.classList.add('tw-fit'+n);if(one())break;}};
        host._fit();if(!host._fitOn){host._fitOn=true;window.addEventListener('resize',()=>host._fit&&host._fit());if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>host._fit&&host._fit());}
        host.querySelector('.tw-skip').addEventListener('click',e=>go('[data-checkout-without-coverage-link]',e.currentTarget));
        // The small line under "Checkout now" is Route's own ("+$3.95 Package Protection"), read from its button once it is there.
        const was=added,sync=()=>{if(added!==was)return;const sub=host.querySelector('.tw-co-sub'),skip=host.querySelector('.tw-skip');if(!sub||!skip)return;const r=routeEl('[data-route-cloned-button] .route-premium'),t=r?r.textContent.replace(/\s+/g,' ').trim():'';sub.textContent=t;sub.hidden=!t;skip.hidden=!routeEl('[data-checkout-without-coverage-link]');};
        sync();[400,1200,2500,5000,9000].forEach(ms=>setTimeout(sync,ms));
        // The Cozy Coins line is hidden while this card shows (d, 2026-11-30); the class comes off on the next draw.
        document.documentElement.classList.add('tw-is-added');
        if(trigger)trigger.hidden=true;return;
      }
      if(!saved){if(!sellable){host.innerHTML='';if(trigger)trigger.hidden=false;return;}host.innerHTML='<button type="button" class="tw-add" data-idle="Add to Cart">Add to Cart</button>';host.querySelector('.tw-add').addEventListener('click',e=>tryAdd(e.currentTarget,false));if(trigger)trigger.hidden=false;return;}
      const extra=embPrice(saved.n),base=parseInt(embed.price,10),total=isNaN(base)?null:base/100+extra;const totalLabel=total==null?'Add to cart with embroidery':'Add to cart · '+money(total).replace(/\.00$/,'');
      host.innerHTML='<div class="tw-card"><img class="tw-thumb" role="button" tabindex="0" aria-label="Modify embroidery" alt="" src="'+saved.thumb+'"><div class="tw-meta"><span class="tw-head"><b>Hand Embroidery</b><strong>'+wasNow(saved.n).replace(/[^>\s]+$/,m=>'+<span class="tw-amt">'+m+'</span>')+'</strong></span><span class="tw-what">'+saved.n+(saved.n===1?' letter':' letters')+' · '+escapeHtml(saved.text)+' · '+escapeHtml(fonts[saved.font].name)+' · '+escapeHtml(threads[saved.thread].name)+'</span></div><div class="tw-links"><button type="button" class="tw-modify">Modify</button><button type="button" class="tw-remove">Remove</button></div></div>'+
        '<button type="button" class="tw-add" data-idle="'+(total==null?totalLabel:'Add to cart · <span class=&quot;tw-price&quot;>'+money(total).replace(/\.00$/,'')+'</span>')+'">'+(total==null?totalLabel:'Add to cart · <span class="tw-price">'+money(total).replace(/\.00$/,'')+'</span>')+'</button>';
      if(new URLSearchParams(location.search).has('tw_text')){
        const info=document.createElement('small');
        info.textContent='Adding this design creates a new item. Any existing cart items stay as they are.';
        host.querySelector('.tw-meta').append(info);
      }
      host.querySelector('.tw-modify').addEventListener('click',()=>openModal());
      {const th=host.querySelector('.tw-thumb');th.addEventListener('click',()=>openModal());th.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openModal();}});}
      host.querySelector('.tw-remove').addEventListener('click',()=>{saved=null;syncDesignLink(null);renderSummary();});
      host.querySelector('.tw-add').addEventListener('click',e=>tryAdd(e.currentTarget,true));
      if(trigger)trigger.hidden=true;
    }
    async function saveEmbroidery(){
      if(!ready||!checkEmbroideryInput())return;const n=letters(state.text);if(!n){askName();return;}
      if(submitting||reviewRequired)return;
      const unlock=lockSubmission(cartButton,true);
      try{
        const design=await captureDesign();
        added=null;saved=design;saved.up=uploadSnapshot(design);
      }catch(e){notify(e.message||'Check your preview and try again.');return;}
      finally{unlock();}
      syncDesignLink(saved);saving=true;closeModal();saving=false;renderSummary();announce('saved',{letters:n});
    }
    // Closing without saving puts the modal back to what the card shows.
    function restoreSaved(){if(!saved)return;composingName=false;showNameError('');state.text=saved.text;$('name').value=saved.text;state.font=saved.font;state.thread=saved.thread;applyStitchSettings(saved);updateControls();makeGeometry();}
    // A cart thumbnail links back here with ?tw_text=&tw_font=&tw_thread=: rebuild the saved embroidery and show its card.
    function restoreFromUrl(){if(embed.mode!=='product'||urlRestore.cancelled||submissionBusy())return;const link=linkedDesign();if(!link)return;const {q,text,fi,ti}=link;const han=hanLoad(text);if(han){han.then(restoreFromUrl);return;}applyStitchSettings({weight:q.get('tw_weight'),length:q.get('tw_length')});state.text=text;$('name').value=text;if(fi>=0)state.font=fi;if(ti>=0)state.thread=ti;updateControls();makeGeometry();if(!geometry||incompleteWord){renderSummary();notify('This font could not draw every character. Please try another font.');return;}saved={text,font:state.font,thread:state.thread,fabric:state.fabric,weight:state.weight,length:state.length,n:letters(text),thumb:thumbJpeg(onceCrop())};renderSummary();if(urlRestore.openWhenReady)openModal();}
    cartButton.addEventListener('click',()=>{if(embed.mode==='product'&&!previewing&&FLOW==='save')saveEmbroidery();else if(canSell())addToCart();else if(!letters(state.text))askName();});
    // From here the store can be asked about the lab's chosen product (fetchProduct exists now).
    labSync.on=true;labSync();
    // The embroidery's real price: the "1 Letter" variant of the store's Custom Hand Embroidery product (every count is
    // that times n). Off the store the request fails and the fallback stays. Never allowed to break startup.
    (function loadEmbroideryPrice(){try{fetchProduct(EMBROIDERY_HANDLE).then(j=>{try{
      const v=j&&j.variants&&j.variants.find(x=>/^1 Letter/.test(x.title));if(!v||!(v.price>0))return;
      PRICE_PER_LETTER=v.price/100;FULL_PER_LETTER=v.compare_at_price>v.price?v.compare_at_price/100:PRICE_PER_LETTER;
      j.variants.forEach(x=>{const m=/^(\d+) Letter/.exec(x.title);if(m&&x.price>0)EMB_PRICES[+m[1]]=[x.price/100,(x.compare_at_price>x.price?x.compare_at_price:x.price)/100];});
      root.querySelectorAll('.per-letter').forEach(tip=>{tip.innerHTML=wasNow(1).replace(/\.00/g,'');});
      updateControls();if(embed.mode==='product'&&saved)renderSummary();
    }catch(e){}}).catch(()=>{});}catch(e){}})();
    // A knit texture is pushed to the blanket's catalogue colour (per-channel gain on its
    // average), then cropped to the size at which its right edge best continues its left edge
    // (and bottom its top), so the lattice lines up across the repeat.
    const loadTexture=f=>new Promise((ok,fail)=>{const img=new Image();img.crossOrigin='anonymous';img.onload=()=>{try{
      const cr=f.crop||[0,0,1,1],sx=Math.round(img.width*cr[0]),sy=Math.round(img.height*cr[1]),w=Math.round(img.width*cr[2]),h=Math.round(img.height*cr[3]),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(f.turn){g.translate(w,h);g.scale(-1,-1);}g.drawImage(img,sx,sy,w,h,0,0,w,h);if(f.turn)g.setTransform(1,0,0,1,0,0);if(f.sharpen){const id=g.getImageData(0,0,w,h),p=id.data,src=new Uint8ClampedArray(p),k=f.sharpen;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=(y*w+x)*4;for(let ch=0;ch<3;ch++){const v=src[i+ch],blur=(src[i-4+ch]+src[i+4+ch]+src[i-w*4+ch]+src[i+w*4+ch])/4;p[i+ch]=Math.max(0,Math.min(255,v+(v-blur)*k));}}g.putImageData(id,0,0);}if(f.photo){f.photoCanvas=c;ok();return;}
      const d=g.getImageData(0,0,w,h),px=d.data,n=px.length/4,lum=i=>.299*px[i]+.587*px[i+1]+.114*px[i+2];
      // A `neutral` texture is greyed first so it can be tinted to any blanket colour (Moon Stone borrows the pink tile).
      if(f.neutral)for(let i=0;i<px.length;i+=4)px[i]=px[i+1]=px[i+2]=lum(i);
      // Shadows are lifted toward the midtone: the knit's texture stays, but its dark pits stop competing with the thread.
      {let m=0;for(let i=0;i<px.length;i+=4)m+=lum(i);m/=n;const lift=f.lift??.28;
        for(let i=0;i<px.length;i+=4){const l=lum(i);if(l<m){const k=Math.max(0,l+(m-l)*lift)/Math.max(l,1);px[i]=Math.min(255,px[i]*k);px[i+1]=Math.min(255,px[i+1]*k);px[i+2]=Math.min(255,px[i+2]*k);}}}
      const sum=[0,0,0];for(let i=0;i<px.length;i+=4){sum[0]+=px[i];sum[1]+=px[i+1];sum[2]+=px[i+2];}
      const want=rgb(f.hex),gain=want.map((v,k)=>v/(sum[k]/n));
      for(let i=0;i<px.length;i+=4){px[i]=Math.min(255,px[i]*gain[0]);px[i+1]=Math.min(255,px[i+1]*gain[1]);px[i+2]=Math.min(255,px[i+2]*gain[2]);}
      // deep: stretch the tile's lights and darks away from its colour (deeper furrows between ribs). Cobalt only so far.
      if(f.deep){for(let i=0;i<px.length;i+=4)for(let k=0;k<3;k++)px[i+k]=Math.max(0,Math.min(255,want[k]+(px[i+k]-want[k])*f.deep));}
      g.putImageData(d,0,0);
      // A tinted texture shows its own colour in the swatch rather than the original photo's.

      // Tile size: the offset at which row 0 best matches the row after the last (and column likewise),
      // leaving a band B beyond it to crossfade across, so the wrap never shows a hard seam.
      const B=Math.round(w*.04),at=(x,y)=>(y*w+x)*4,seam=(size,axis)=>{let best=size-B,bv=Infinity;for(let n=size-B-90;n<=size-B;n++){let sum=0;const len=axis?w:h;for(let i=0;i<len;i+=2){const a=axis?at(i,0):at(0,i),b=axis?at(i,n):at(n,i);sum+=Math.abs(px[a]-px[b])+Math.abs(px[a+1]-px[b+1])+Math.abs(px[a+2]-px[b+2]);}if(sum<bv){bv=sum;best=n;}}return best;};
      // A `pure` tile is supplied seamless at its full size, so it is used whole: no seam search, no crossfade.
      const whole=f.pure||f.whole,cw=whole?w:seam(w,0),ch=whole?h:seam(h,1),one=document.createElement('canvas');one.width=cw;one.height=ch;const og=one.getContext('2d');og.drawImage(c,0,0);
      if(!whole){for(let i=0;i<B;i++){og.globalAlpha=1-i/B;og.drawImage(c,cw+i,0,1,ch,i,0,1,ch);}
      for(let j=0;j<B;j++){og.globalAlpha=1-j/B;og.drawImage(c,0,ch+j,cw,1,0,j,cw,1);}}
      og.globalAlpha=1;
      // Softened slightly, so the knit sits behind the thread instead of competing with it.
      // The blur runs over a 3x3 repeat and keeps the middle tile, so the tile edges blur into their neighbours rather than into nothing.
      let small=null;if(!f.pure){small=document.createElement('canvas');small.width=cw*2.4;small.height=ch*2.4;const sg=small.getContext('2d');sg.scale(.8,.8);sg.fillStyle=sg.createPattern(one,'repeat');sg.fillRect(0,0,cw*3,ch*3);}
      const m=document.createElement('canvas');m.width=cw;m.height=ch;if(f.pure)m.getContext('2d').drawImage(one,0,0);else m.getContext('2d').drawImage(small,cw*.8,ch*.8,cw*.8,ch*.8,0,0,cw,ch);
      // A marled yarn (`marl`) mottles the tile at the stitch scale: a soft blotch across a stitch and a
      // half, a per-stitch flicker and half-stitch streaks, all periodic in the tile so the repeat stays seamless.
      if(f.marl){const mg=m.getContext('2d'),md=mg.getImageData(0,0,cw,ch),mp=md.data,r=random(4242);
        const grid=(nx,ny)=>{const v=new Float32Array(nx*ny);for(let i=0;i<v.length;i++)v[i]=r();return(x,y)=>{const gx=x/cw*nx,gy=y/ch*ny,x0=Math.floor(gx),y0=Math.floor(gy),fx=gx-x0,fy=gy-y0,a=(xx,yy)=>v[((yy%ny)+ny)%ny*nx+((xx%nx)+nx)%nx];return(a(x0,y0)*(1-fx)+a(x0+1,y0)*fx)*(1-fy)+(a(x0,y0+1)*(1-fx)+a(x0+1,y0+1)*fx)*fy;};};
        const coarse=grid(Math.round(cw/45),Math.round(ch/45)),fine=grid(Math.round(cw/22),Math.round(ch/22)),streak=grid(Math.round(cw/11),Math.round(ch/11));
        for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const i=(y*cw+x)*4,k=1+f.marl*((coarse(x,y)-.5)*.6+(fine(x,y)-.5)+(streak(x,y)-.5)*.7);mp[i]=Math.min(255,mp[i]*k);mp[i+1]=Math.min(255,mp[i+1]*k);mp[i+2]=Math.min(255,mp[i+2]*k);}
        mg.putImageData(md,0,0);}
      // A heathered yarn (`fleck`) carries pale fibres: light dashes along the rib, `width` pixels wide and up to
      // `len` long, scattered at `density` per pixel, `gain` brighter. Positions wrap inside the tile, so the repeat stays seamless.
      if(f.fleck){const fl=f.fleck,mg=m.getContext('2d'),r=random(777),count=Math.round(cw*ch*fl.density),wd=fl.width||1;
        if(fl.soft){
          // Heathered yarn: pale fibre strands (width wd, up to len long, leaning up to `lean` px sideways) painted
          // on a black layer, softened by resampling it down `soft` times and back up, then added to the tile. Each
          // strand is drawn again a tile to the left/above so the repeat stays seamless.
          const lay=document.createElement('canvas');lay.width=cw;lay.height=ch;const lg=lay.getContext('2d');lg.fillStyle='#000';lg.fillRect(0,0,cw,ch);lg.lineCap='round';
          for(let s=0;s<count;s++){const x0=r()*cw,y0=r()*ch,len=2+r()*fl.len,g=Math.round(fl.gain*(.35+r()*.65)),dx=(r()-.5)*(fl.lean||0);lg.strokeStyle='rgb('+g+','+g+','+g+')';lg.lineWidth=wd*(.6+r()*.8);
            for(const o of [[0,0],[-cw,0],[0,-ch],[-cw,-ch]]){lg.beginPath();lg.moveTo(x0+o[0],y0+o[1]);lg.lineTo(x0+o[0]+dx,y0+o[1]+len);lg.stroke();}}
          const k=fl.soft,sm=document.createElement('canvas');sm.width=Math.max(1,Math.round(cw/k));sm.height=Math.max(1,Math.round(ch/k));sm.getContext('2d').drawImage(lay,0,0,sm.width,sm.height);
          if(fl.rib){lay.getContext('2d').drawImage(sm,0,0,cw,ch);const md=mg.getImageData(0,0,cw,ch),mp=md.data,ld=lay.getContext('2d').getImageData(0,0,cw,ch).data;let sum=0;for(let i=0;i<mp.length;i+=4)sum+=mp[i]+mp[i+1]+mp[i+2];const mean=sum/(mp.length/4)/3||1;for(let i=0;i<mp.length;i+=4){const lum=(mp[i]+mp[i+1]+mp[i+2])/3,k=Math.pow(lum/mean,fl.rib),g=ld[i]*k;mp[i]=Math.min(255,mp[i]+g);mp[i+1]=Math.min(255,mp[i+1]+g);mp[i+2]=Math.min(255,mp[i+2]+g);}mg.putImageData(md,0,0);}else{mg.globalCompositeOperation='lighter';mg.drawImage(sm,0,0,cw,ch);mg.globalCompositeOperation='source-over';}lay.width=sm.width=0;
        }else{const md=mg.getImageData(0,0,cw,ch),mp=md.data;
        for(let s=0;s<count;s++){const x0=Math.floor(r()*cw),y0=Math.floor(r()*ch),len=1+Math.floor(r()*fl.len),g=fl.gain*(.5+r());
          for(let t=0;t<len;t++)for(let dx=0;dx<wd;dx++){const i=(((y0+t)%ch)*cw+(x0+dx)%cw)*4;mp[i]=Math.min(255,mp[i]+g);mp[i+1]=Math.min(255,mp[i+1]+g);mp[i+2]=Math.min(255,mp[i+2]+g);}}
        mg.putImageData(md,0,0);}}
      f.tileCanvas=m;f.pattern=clothCtx.createPattern(m,'repeat');c.width=one.width=0;if(small)small.width=0;ok();}catch(e){fail(e);}};img.onerror=fail;img.src=/^data:/.test(f.texture)?f.texture:f.texture+(f.texture.includes('?')?'&':'?')+'v='+TEXTURE_VERSION;});
    // A tile that never settles (a throw inside decode, a stalled download) must not hold the studio: after 15s the
    // fabric falls back to plain stitches and the cart keeps working.
    const ensureTexture=f=>f&&f.texture&&!f.pattern?Promise.race([loadTexture(f),new Promise((_,no)=>setTimeout(()=>no(new Error('texture timed out')),15000))]).catch(e=>{console.warn('Threadwork: texture failed, using plain stitches',f.name,e);f.texture=null;}):Promise.resolve();
    async function init(){
      for(const f of fonts)if(f.kit&&!f.pending){const l=document.createElement('link');l.rel='stylesheet';l.href=f.kit;document.head.append(l);}
      try{
        const tiles=root.querySelectorAll('.fontstyle');
        // A failed font must not disable the other faces, or silently change
        // the font of a saved design. Resolve the whole set before measuring.
        const loads=fonts.map(async(f,i)=>{
          tiles[i].disabled=true;
          if(f.pending)return;
          try{
            const faces=await bounded(document.fonts.load('180px "'+f.family+'"'),10000);
            if(!faces.length)throw Error('Font unavailable');
            tiles[i].disabled=false;
          }catch(e){
            f.unavailable=true;tiles[i].title='Font unavailable. Refresh to try again.';
            tiles[i].setAttribute('aria-label',f.name+'. Font unavailable.');
          }
        });
        await Promise.all([...loads,ensureTexture(fabrics[state.fabric])]);
        if(fonts[state.font].unavailable||fonts[state.font].pending)state.font=fonts.findIndex(f=>!f.pending&&!f.unavailable);
        if(state.font<0){state.font=0;throw Error('No lettering available');}
        yarnFit=null;drawCloth();makeGeometry();ready=true;updateControls();requestRender();$('loading').classList.add('done');centerCard();
        const link=embed.mode==='product'&&linkedDesign();
        if(link&&(fonts[link.fi].pending||fonts[link.fi].unavailable)){
          renderSummary();notify('The saved font could not load. Refresh to try again or choose another font.');
        }else restoreFromUrl();
      }
      catch(error){$('loading').textContent='The lettering could not load. Refresh to try again.';console.error(error);if(embed.mode==='product'&&summaryHost()&&summaryHost().querySelector('.tw-card--loading'))renderSummary();}
    }
    init();
window.Threadwork={mode:embed.mode,product:embed.product,flow:typeof FLOW==='undefined'?'':FLOW,root:SHADOW,open:openModal,close:closeModal,debug:()=>({monogram,paths,strokeWidth,state,fonts,fabrics,ensureTexture,connectStrokes,closestStrokePoint,makeFontField,applyFont,wordCenterlines,renderArtwork,snapshotJpeg,inkBounds})};
};
// Start once the HTML is read (readyState leaves 'loading'), ahead of DOMContentLoaded (d, 2026-12-13). start() ignores a second call.
if(document.readyState==='loading'){const go=()=>{if(document.readyState==='loading')return;document.removeEventListener('readystatechange',go);start();};document.addEventListener('readystatechange',go);}else start();
})();
