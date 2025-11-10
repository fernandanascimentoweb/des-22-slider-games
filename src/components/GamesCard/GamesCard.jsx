import React from 'react'
import './gamescard.css'



export default function GameCards({ activeTab }) {
  const data = {
    "Novidades e Tendências": [
      { title: "Far Cry 6", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/2369390/header.jpg" },
      { title: "Forza Horizon 5", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/header.jpg" },
      { title: "FIFA 23", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1811260/header.jpg" },
      { title: "Minecraft", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/107410/header.jpg" },
    ],
    Categorias: [
      { title: "Cyberpunk 2077", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg" },
      { title: "Elden Ring", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg" },
      { title: "The Witcher 3", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg" },
      { title: "No Man’s Sky", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/275850/header.jpg" },
    ],
    Notícias: [
      { title: "CS2 Update", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg" },
      { title: "Palworld", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1623730/header.jpg" },
      { title: "Valorant", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1263850/header.jpg" },
      { title: "Hades II", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/header.jpg" },
    ],
    "Loja de Pontos": [
      { title: "The Witcher 3", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg" },
      { title: "No Man’s Sky", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/275850/header.jpg" },
    ],
    "Laboratório": [
      { title: "Elden Ring", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg" },
      { title: "The Witcher 3", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg" },
      { title: "No Man’s Sky", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/275850/header.jpg" },
    ],

  };

  const games = data[activeTab] || [];

  return (
    <div className="cards-container">
      {games.map((game) => (
        <div key={game.title} className="card">
          <img src={game.img} alt={game.title} />
          <h4>{game.title}</h4>
        </div>
      ))}
    </div>
  );
}