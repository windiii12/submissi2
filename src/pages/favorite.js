import { getFavorites, removeFavorite } from "../indexeddb.js";

const container = document.getElementById("favoriteContainer");

async function displayFavorites() {
  const favorites = await getFavorites();
  container.innerHTML = "";

  favorites.forEach((story) => {
    const card = document.createElement("div");
    card.className = "story-card";
    card.innerHTML = `
      <h3>${story.title}</h3>
      <p>${story.content}</p>
      <button class="remove-btn">Hapus Favorite</button>
    `;

    card.querySelector(".remove-btn").addEventListener("click", async () => {
      await removeFavorite(story.id);
      displayFavorites();
    });

    container.appendChild(card);
  });
}

displayFavorites();
