import { useState } from 'react';
import VideoGrid from '../components/VideoGrid';
import { mockVideos, categories } from '../data/mockVideos';
import './Home.css';

function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredVideos = selectedCategory === 'All'
    ? mockVideos
    : mockVideos.filter(video => video.category === selectedCategory);

  return (
    <main className="home">
      <div className="category-chips">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-chip ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <VideoGrid videos={filteredVideos} />
    </main>
  );
}

export default Home;