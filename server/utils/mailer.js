const Alert = require("../models/Alert");

function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

async function sendEmailViaScript({ to, subject, html }) {
  const res = await fetch(process.env.MAIL_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ to, subject, html }),
  });

  if (!res.ok) {
    throw new Error(`Script Mail error: ${res.status}`);
  }
}

async function checkAndNotifyAlerts(newItem) {
  console.log("🔔 Checking alerts for item:", newItem.description);

  if (!process.env.MAIL_WEBHOOK_URL) {
    console.log("❌ MAIL_WEBHOOK_URL Render me set nahi hai!");
    return;
  }

  try {
    const alerts = await Alert.find({ notified: false });
    console.log("📋 Pending alerts found:", alerts.length);

    const itemText = `${newItem.description || ""} ${(newItem.tags || []).join(" ")}`.toLowerCase();
    const [itemLng, itemLat] = newItem.location?.coordinates || [0, 0];

    for (const alert of alerts) {
      const words = alert.query
        .toLowerCase()
        .split(/\s+/)
        .filter((w) => w.length > 2);

      const isTextMatch = words.some((w) => {
        const root = w.endsWith("s") ? w.slice(0, -1) : w;
        return itemText.includes(w) || itemText.includes(root);
      });

      const dist = getDistanceKm(alert.lat, alert.lng, itemLat, itemLng);

      console.log(
        `🔍 Checking alert "${alert.query}" | TextMatch: ${isTextMatch} | Dist: ${dist.toFixed(2)}km (Max: ${alert.radiusKm}km)`
      );

      if (isTextMatch && dist <= alert.radiusKm) {
        const frontendUrl = process.env.FRONTEND_URL || "https://project-expo1.vercel.app";

        await sendEmailViaScript({
          to: alert.email,
          subject: `FoundIT Alert: Matching item found for ${alert.query}`,
          html: `
            <div style="font-family: Arial, sans-serif; color: #1e293b; max-width: 520px; line-height: 1.6;">
              <p>Hi,</p>
              <p>Aapke search alert <b>"${alert.query}"</b> se match karta hua ek naya item FoundIT par upload hua hai.</p>
              <p><b>Item Description:</b> ${newItem.description || "Details available on portal"}</p>
              ${
                newItem.imageUrl
                  ? `<p><img src="${newItem.imageUrl}" width="240" style="border-radius:8px; border:1px solid #e2e8f0;" /></p>`
                  : ""
              }
              <p>
                <a href="${frontendUrl}/search"
                   style="display:inline-block; background:#2563eb; color:#ffffff; padding:10px 16px; border-radius:6px; text-decoration:none; font-weight:bold;">
                  View Item on FoundIT
                </a>
              </p>
              <hr style="border:none; border-top:1px solid #e2e8f0; margin:20px 0;" />
              <p style="font-size:12px; color:#64748b;">
                Yeh email aapko isliye mila kyunki aapne FoundIT par is item ke liye alert set kiya tha.
              </p>
            </div>
          `,
        });

        alert.notified = true;
        await alert.save();
        console.log("✅ Mail sent successfully to:", alert.email);
      }
    }
  } catch (err) {
    console.error("❌ Alert mail error:", err.message);
  }
}

module.exports = { checkAndNotifyAlerts };