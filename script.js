function Card(title, price, features) {
  const container = document.createElement('div');
  container.className = 'pricing';

  container.innerHTML = `
    <h2 class="title">${title}</h2>
    <p class="price">${price}</p>
    <ul class="features">
      ${features.map(f => `<li>${f}</li>`).join('')}
    </ul>
    <button class="btn">Démarrer l'essai</button>
  `;

  return container;
}

const cardsContainer = document.getElementById('cards-container');

cardsContainer.appendChild(Card(
  "Forfait de base",
  "9,99 $/mois",
  ["1 Go de stockage", "Assistance de base", "Toutes les fonctionnalités principales"]
));

cardsContainer.appendChild(Card(
  "Forfait Pro",
  "19,99 $/mois",
  ["10 Go de stockage", "Assistance premium", "Toutes les fonctionnalités"]
));

cardsContainer.appendChild(Card(
  "Forfait Entreprise",
  "49,99 $/mois",
  ["100 Go de stockage", "Assistance 24/7", "Fonctionnalités avancées"]
));
