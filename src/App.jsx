import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import VideoPlayer from './pages/VideoPlayer';
import SearchResults from './pages/SearchResults';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <Sidebar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/watch/:id" element={<VideoPlayer />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/trending" element={<Home />} />
          <Route path="/subscriptions" element={<Home />} />
          <Route path="/library" element={<Home />} />
          <Route path="/history" element={<Home />} />
          <Route path="/liked" element={<Home />} />
          <Route path="/watchlater" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;