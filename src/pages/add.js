import { addStory } from "../api.js";
import { enablePickLocation } from "../map.js";
import { saveOfflineStory } from "../indexeddb.js";

export function renderAdd(app) {
  const token = localStorage.getItem("token");
  if (!token) return (window.location.hash = "/login");

  app.innerHTML = `
    <section>
      <h2>Tambah Story</h2>

      <form id="addForm">
        <input id="description" placeholder="Deskripsi" required />
        <input id="photo" type="file" accept="image/*" required />

        <p>Pilih lokasi:</p>
        <div id="map" class="map-box"></div>

        <button>Kirim</button>
      </form>

      <p id="msg"></p>
    </section>
  `;

  let lat = null,
    lon = null;

  enablePickLocation("map", (lt, ln) => {
    lat = lt;
    lon = ln;
  });

  document.getElementById("addForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const desc = description.value;
    const file = photo.files[0];

    try {
      await addStory(token, desc, file, lat, lon);
    } catch {
      await saveOfflineStory({ desc, file, lat, lon });
    }

    window.location.hash = "/home";
  });
}
