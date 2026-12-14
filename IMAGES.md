# Website Visual Provenance

All raster assets inside `website/img/` are self-hosted WebP images (`<= 64 KB` each), paired with one transparent bare crimson Triquetra SVG (`website/img/triquetra-icon.svg`) and one self-hosted H.264 720p live-proof recording (`website/media/ephemeral-live-proof.mp4`, `225 KB`). Live ordered-dither Bayer `<canvas>` views sample these WebP plates in browser memory.

| File | Dimensions | Size | Provenance & Subject |
|---|---|---|---|
| `website/img/triquetra-icon.svg` | Vector | 11 KB | Adapted directly from `03-build/output/icon/ephemeral-chat.svg` crimson Triquetra gradient (`#ff4d42` to `#c3121c`) with its outer container box removed so the knot floats cleanly. |
| `website/img/hero-triquetra-red.svg` | 744x764 (vector) | ~12 KB | Sculpted transparent-alpha crimson crystal obsidian Triquetra SVG built directly from the 9 canonical `<path>` primitives of `triquetra-icon.svg` with titanium outer rim, emerald edge glint, and crimson drop shadow so the hero dot-matrix shows cleanly inside every loop. |
| `website/img/ratchet-core.webp` | 1344x756 | 49.9 KB | Generated via `image-generator` (`ratchet_core_1797274831067.jpg`), concentric brushed titanium and smoked obsidian cipher rings with emerald ratchet pulses and crimson lock pin. |
| `website/img/relay-chamber.webp` | 1344x756 | 35.8 KB | Generated via `image-generator` (`relay_chamber_1797274839298.jpg`), hollow smoked-quartz and titanium rendezvous ring with opposing emerald beams dissolving inside empty space. |
| `website/img/sandbox-chamber.webp` | 1344x756 | 22.3 KB | Generated via `image-generator` (`sandbox_chamber_1797274875440.jpg`), dual obsidian crystal nodes linked by an emerald verification beam across a quartz glass barrier. |
| `website/img/vault-prism.webp` | 1344x756 | 43.2 KB | Generated via `image-generator` (`vault_prism_v2_1797273752514.jpg`), dark optical glass prism refracting an emerald beam across carbon planes. |
| `website/img/breach-fortress.webp` | 1344x756 | 33.8 KB | Generated via `image-generator` (`vault_prism_1797273696604.jpg`), precision dark obsidian pyramid prism trapping an optical emerald beam on machined titanium. |
| `website/img/zero-trace.webp` | 1344x756 | 52.2 KB | Generated via `image-generator` (`zero_trace_1797273704647.jpg`), machined titanium and dark glass ring dissolving cleanly into emerald dust. |
| `website/img/live-proof-poster.webp` | 1280x720 | 12.0 KB | Extracted frame (`t=6.5s`) from the verified two-peer live E2EE browser recording. |
| `website/media/ephemeral-live-proof.mp4` | 1280x720 | 225 KB | Live two-tab WebCrypto X25519 + AES-256-GCM session capture encoded at `30 fps` H.264 (`faststart`, silent). |
