import { saveFavorite } from "../indexeddb.js";

const VAPID_PUBLIC_KEY = "BCCs2eonMI-6H2ctvFaWg-UdDv387Vno_bzUzALpB442r2lCnsHmtrx8biyPi_E-1fSGABK_Qs_GlvPoJJqxbk";

// Subscribe Push Notification
async function subscribeToPush() {
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) return;

  const registration = await navigator.serviceWorker.ready;
  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: VAPID_PUBLIC_KEY
  });

  await fetch("/notifications/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(subscription),
  });

  alert("Notifikasi aktif!");
}

// Tombol Aktifkan Notifikasi
document.getElementById("btnEnableNotif")?.addEventListener("click", subscribeToPush);

// Tombol Logout
document.getElementById("btnLogout")?.addEventListener("click", () => {
  localStorage.clear(); // hapus session / token
  window.location.href = "/login.html"; // redirect ke login
});

// Tampilkan story di Home
async function displayStories(stories) {
  const container = document.getElementById("storiesContainer");
  container.innerHTML = "";

  stories.forEach((story) => {
    const card = document.createElement("div");
    card.className = "story-card";
    card.innerHTML = `
      <h3>${story.title}</h3>
      <p>${story.content}</p>
      <button class="favorite-btn">Favorite</button>
    `;

    card.querySelector(".favorite-btn").addEventListener("click", async () => {
      await saveFavorite(story);
      alert("Story disimpan ke Favorite!");
    });

    container.appendChild(card);
  });
}

// Load stories dari API
async function loadStories() {
  try {
    const res = await fetch("/api/stories");
    const data = await res.json();
    displayStories(data);
  } catch (err) {
    console.error("Gagal load story:", err);
  }
}

loadStories();
