import "leaflet/dist/leaflet.css";
import router from "./router";
import { VAPID_PUBLIC_KEY, API_BASE_URL } from "./api";

function urlBase64ToUint8Array(base64) {
  const raw = atob(base64.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}

if ("serviceWorker" in navigator && "PushManager" in window) {
  navigator.serviceWorker.register("/service-worker.js").then(async (reg) => {
    const subscription = await reg.pushManager.getSubscription();

    if (!subscription) {
      const newSub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
      });

      await fetch(`${API_BASE_URL}/notifications/subscribe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(newSub),
      });
    }
  });
}

router();
