/* Barcode Workbench presets. Keep this file in the same folder as the HTML.
   Each preset: { "name": "...", "default": true (optional, applied on first launch), "settings": { ... } }
   Settings left out are not changed when the preset is applied.
   Keys: sym (c128 c128a c128b c128c gs1 c39 c39x ean13 ean8 upca itf itf14), data, esc, c39check, ratio,
         bearer (none tb frame), x, h, quiet, pad, rot, xmm, text, fs, gap, hrtOverride, fg, bg,
         transparent, scale, dpi, cols, batch */
window.BARCODE_PRESETS = [
  {
    "name": "Asset tag — Code 128, small",
    "settings": { "sym": "c128", "data": "ASSET-000123", "x": 2, "h": 50, "quiet": 10, "fs": 12, "gap": 3, "xmm": 0.25, "scale": 2, "dpi": 203 }
  },
  {
    "name": "Shipping label — GS1-128",
    "settings": { "sym": "gs1", "data": "(01)09501101530003(17)271231(10)ABC123", "x": 3, "h": 120, "quiet": 10, "fs": 16, "xmm": 0.5, "scale": 2, "dpi": 300 }
  },
  {
    "name": "Retail — EAN-13",
    "settings": { "sym": "ean13", "data": "590123412345", "x": 3, "h": 90, "quiet": 11, "fs": 18, "gap": 3, "xmm": 0.33 }
  },
  {
    "name": "Carton — ITF-14 with frame",
    "settings": { "sym": "itf14", "data": "1540014128876", "ratio": 2.5, "bearer": "frame", "x": 2, "h": 100, "quiet": 10, "xmm": 0.5 }
  },
  {
    "name": "Geometry only — big and bold (keeps your data)",
    "settings": { "x": 4, "h": 160, "fs": 22, "gap": 6 }
  }
];
