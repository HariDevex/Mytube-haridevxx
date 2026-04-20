import { useSearchParams } from 'react-router-dom';
import VideoGrid from '../components/VideoGrid';
import { mockVideos } from '../data/mockVideos';
import './SearchResults.css';

function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const searchResults = mockVideos.filter(video =>
    video.title.toLowerCase().includes(query.toLowerCase()) ||
    video.description.toLowerCase().includes(query.toLowerCase()) ||
    video.channelName.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="search-results">
      <div className="search-header">
        <h2>
          {searchResults.length} results for "{query}"
        </h2>
      </div>
      {searchResults.length > 0 ? (
        <VideoGrid videos={searchResults} />
      ) : (
        <div className="no-results">
          <p>No videos found for "{query}"</p>
        </div>
      )}
    </main>
  );
}

export default SearchResults;