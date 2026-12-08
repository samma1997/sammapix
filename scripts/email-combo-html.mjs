/**
 * Premium HTML for the "one-click combos" newsletter — table-based, inline
 * styles, hosted images (email-safe). Shared by the broadcast + the test send.
 */
export function buildComboEmailHtml(BASE = "https://www.sammapix.com") {
  const items = [
    { img: `${BASE}/demo/compress-photo.jpg`, name: "Optimize for web", desc: "Resize + compress + WebP in one go.", href: `${BASE}/tools/optimize-images` },
    { img: `${BASE}/demo/crop-4-5.jpg`, name: "Resize for Instagram", desc: "Crop square, 1080px, compress.", href: `${BASE}/tools/instagram-ready` },
    { img: `${BASE}/demo/crop-16-9.jpg`, name: "YouTube thumbnail", desc: "Exact 1280×720, under 2MB.", href: `${BASE}/tools/youtube-thumbnail` },
    { img: `${BASE}/demo/crop-1-1.jpg`, name: "Round profile & pixelate", desc: "Circle avatar, or censor a face/plate.", href: `${BASE}/tools/profile-picture` },
  ];

  const rows = items.map((it) => `
    <tr>
      <td style="padding:8px 0" width="76" valign="top">
        <a href="${it.href}" style="text-decoration:none">
          <img src="${it.img}" width="64" height="64" alt="" style="display:block;width:64px;height:64px;object-fit:cover;border-radius:10px;border:1px solid #eee" />
        </a>
      </td>
      <td style="padding:8px 0 8px 12px" valign="top">
        <a href="${it.href}" style="color:#171717;text-decoration:none;font-size:15px;font-weight:600">${it.name}</a>
        <div style="font-size:13px;line-height:1.5;color:#737373;margin-top:2px">${it.desc}</div>
      </td>
    </tr>`).join("");

  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="background:#f4f4f5;margin:0;padding:0;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#171717">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">Resize + compress + crop in one click, free, in your browser.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5">
    <tr><td align="center" style="padding:28px 16px">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #ececec">

        <!-- Header -->
        <tr><td style="padding:18px 24px;border-bottom:1px solid #f0f0f0">
          <img src="${BASE}/icon-512.png" width="26" height="26" alt="SammaPix" style="vertical-align:middle;border-radius:7px" />
          <span style="font-size:16px;font-weight:700;color:#171717;vertical-align:middle;margin-left:8px">SammaPix</span>
        </td></tr>

        <!-- Hero -->
        <tr><td style="padding:0">
          <img src="${BASE}/og-image.png" width="560" alt="SammaPix one-click combos" style="display:block;width:100%;height:auto" />
        </td></tr>

        <!-- Body -->
        <tr><td style="padding:28px 24px 8px">
          <span style="display:inline-block;font-size:11px;font-weight:700;letter-spacing:.4px;color:#4338CA;background:#eef2ff;border-radius:999px;padding:4px 10px">NEW · 28 ONE-CLICK COMBOS</span>
          <h1 style="font-size:24px;line-height:1.2;font-weight:800;margin:14px 0 8px;color:#171717">Drop. Run. Download.</h1>
          <p style="font-size:15px;line-height:1.6;color:#404040;margin:0 0 18px">We chained several tools into a single pass. Drop your images, it does the rest &mdash; free, in your browser, nothing uploaded.</p>

          <!-- Combo list with thumbnails -->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>

          <!-- CTA button -->
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:22px 0 8px">
            <tr><td align="center" bgcolor="#6366F1" style="border-radius:12px">
              <a href="${BASE}/combos" style="display:inline-block;padding:13px 26px;font-size:15px;font-weight:700;color:#ffffff;text-decoration:none">See all 28 combos &rarr;</a>
            </td></tr>
          </table>
          <p style="font-size:13px;line-height:1.5;color:#737373;margin:6px 0 0">Prefer to build your own recipe? <a href="${BASE}/combos" style="color:#6366F1">Make one on the visual canvas</a>.</p>

          <p style="font-size:13px;line-height:1.6;color:#8a8a8a;margin:20px 0 0">Single images download free. Want a whole batch as one .zip? That's a <a href="${BASE}/pricing" style="color:#6366F1">Day Pass</a> &mdash; one-time, no subscription. No pressure.</p>
          <p style="font-size:14px;line-height:1.6;margin:22px 0 0;color:#171717">Luca</p>
        </td></tr>

        <!-- Footer -->
        <tr><td style="padding:16px 24px 24px;border-top:1px solid #f0f0f0">
          <p style="font-size:11px;color:#a3a3a3;line-height:1.5;margin:0">You get this because you have a SammaPix account. <a href="${BASE}/unsubscribe" style="color:#a3a3a3">Unsubscribe</a>.</p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body></html>`;
}
