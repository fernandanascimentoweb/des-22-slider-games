import React from 'react'
import './tabs.css'



export default function Tabs({ activeTab, setActiveTab }) {
  const tabs = ["Novidades e Tendências", "Categorias", "Loja de Pontos", "Notícias", "Laboratório"];

  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={activeTab === tab ? "active" : ""}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
