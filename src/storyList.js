import { getStories } from "./api.js";

export async function renderStoryList() {
  const listContainer = document.getElementById("storyList");
  if (!listContainer) return;

  const token = localStorage.getItem("token");
  if (!token) return;

  const stories = await getStories(token);

  listContainer.innerHTML = stories
    .map(
      (s) => `
        <div class="story-card">
          <img src="${s.photoUrl}" alt="Foto cerita" class="story-img" />
          <div>
            <h3>${s.name || "Pengguna"}</h3>
            <p>${s.description}</p>
            <small>Latitude: ${s.lat}, Longitude: ${s.lon}</small>
          </div>
        </div>
      `
    )
    .join("");
}
