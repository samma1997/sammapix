/**
 * On-brand HTML for the "one-click combos" newsletter — matches the /combos hub:
 * brand logo + pipeline "chips" per combo (Resize → Compress → ZIP), no photos,
 * no SVG (Gmail-safe). Table-based, inline styles. Shared by broadcast + test.
 */
export function buildComboEmailHtml(BASE = "https://www.sammapix.com") {
  const combos = [
    { name: "Optimize for Web", href: `${BASE}/tools/optimize-images`, chips: ["Resize 1920px", "Compress 80%", "WebP"] },
    { name: "Resize for Instagram", href: `${BASE}/tools/instagram-ready`, chips: ["Crop 1:1", "Resize 1080px", "Compress"] },
    { name: "YouTube Thumbnail", href: `${BASE}/tools/youtube-thumbnail`, chips: ["Crop 16:9", "Resize 1280", "Compress"] },
    { name: "Round Profile Picture", href: `${BASE}/tools/profile-picture`, chips: ["Crop 1:1", "Circle"] },
    { name: "Pixelate / Censor", href: `${BASE}/tools/pixelate-image`, chips: ["Pixelate"] },
  ];

  const chip = (t, green = false) =>
    `<span style="display:inline-block;font-size:11px;font-weight:600;color:${green ? "#16a34a" : "#525252"};background:${green ? "#dcfce7" : "#f4f4f5"};border:1px solid ${green ? "#bbf7d0" : "#e5e5e5"};border-radius:6px;padding:3px 8px;margin:3px 0;line-height:1">${t}</span>`;
  const arrow = `<span style="color:#c4c4c4;font-size:11px;margin:0 2px">&rarr;</span>`;

  const rows = combos.map((c) => `
    <tr><td style="padding:12px 0;border-bottom:1px solid #f2f2f2">
      <a href="${c.href}" style="color:#171717;text-decoration:none;font-size:15px;font-weight:700">${c.name}</a>
      <div style="margin-top:6px">${c.chips.map((x) => chip(x)).join(arrow)}${arrow}${chip("ZIP", true)}</div>
    </td></tr>`).join("");

  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="background:#f4f4f5;margin:0;padding:0;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#171717">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">Resize + compress + crop in one click, free, in your browser.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5">
    <tr><td align="center" style="padding:28px 16px">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #ececec">

        <!-- Header: brand -->
        <tr><td align="center" style="padding:26px 24px 10px">
          <img src="${BASE}/icon-512.png" width="40" height="40" alt="SammaPix" style="border-radius:11px;display:inline-block;vertical-align:middle" />
          <span style="font-size:19px;font-weight:800;color:#171717;vertical-align:middle;margin-left:10px">SammaPix</span>
        </td></tr>

        <!-- Hero copy -->
        <tr><td align="center" style="padding:6px 28px 4px">
          <span style="display:inline-block;font-size:11px;font-weight:700;letter-spacing:.5px;color:#4338CA;background:#eef2ff;border-radius:999px;padding:5px 12px">NEW &middot; 28 ONE-CLICK COMBOS</span>
          <div style="font-size:30px;line-height:1.1;font-weight:800;margin:16px 0 10px;color:#171717">Drop. Run. <span style="color:#6366F1">Download.</span></div>
          <p style="font-size:15px;line-height:1.6;color:#525252;margin:0 auto 6px;max-width:400px">We chained several tools into a single pass. Drop your images, it does the rest &mdash; free, in your browser, nothing uploaded.</p>
        </td></tr>

        <!-- Combo list (pipeline chips) -->
        <tr><td style="padding:14px 28px 4px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
        </td></tr>

        <!-- CTA -->
        <tr><td align="center" style="padding:22px 28px 6px">
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto">
            <tr><td align="center" bgcolor="#6366F1" style="border-radius:12px">
              <a href="${BASE}/combos" style="display:inline-block;padding:14px 30px;font-size:15px;font-weight:700;color:#ffffff;text-decoration:none">See all 28 combos &rarr;</a>
            </td></tr>
          </table>
          <p style="font-size:13px;line-height:1.5;color:#737373;margin:12px 0 0">Prefer your own recipe? <a href="${BASE}/combos" style="color:#6366F1">Build one on the visual canvas</a>.</p>
        </td></tr>

        <!-- Day Pass note -->
        <tr><td style="padding:16px 28px 0">
          <p style="font-size:13px;line-height:1.6;color:#8a8a8a;margin:0;text-align:center">Single images download free. A whole batch as one .zip is a <a href="${BASE}/pricing" style="color:#6366F1">Day Pass</a> &mdash; one-time, no subscription.</p>
          <p style="font-size:14px;line-height:1.6;margin:22px 0 0;color:#171717">Luca</p>
        </td></tr>

        <!-- Footer -->
        <tr><td style="padding:18px 28px 26px">
          <hr style="border:none;border-top:1px solid #f0f0f0;margin:0 0 12px" />
          <p style="font-size:11px;color:#a3a3a3;line-height:1.5;margin:0">You get this because you have a SammaPix account. <a href="${BASE}/unsubscribe" style="color:#a3a3a3">Unsubscribe</a>.</p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body></html>`;
}
