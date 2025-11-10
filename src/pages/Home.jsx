import React, { useState } from 'react'
import Slider from '../components/Slider/Slider'
import Tabs from '../components/Tabs/Tabs'
import SearchBar from '../components/SearchBar/SearchBar'
import GameCard from '../components/GamesCard/GamesCard'


export default function Home() {
  const [activeTab, setActiveTab] = useState("Novidades e Tendências");

  return (
    <div>
      <Slider />
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
      <SearchBar />
      <GameCard activeTab={activeTab} />
    </div>
  );
}
