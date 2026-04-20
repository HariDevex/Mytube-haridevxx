import { useParams, Link } from 'react-router-dom';
import { mockVideos } from '../data/mockVideos';
import VideoGrid from '../components/VideoGrid';
import './VideoPlayer.css';

function VideoPlayer() {
  const { id } = useParams();
  const video = mockVideos.find(v => v.id === id);
  const relatedVideos = mockVideos.filter(v => v.id !== id).slice(0, 6);

  if (!video) {
    return (
      <div className="video-player-page">
        <div className="video-not-found">
          <h2>Video not found</h2>
          <Link to="/">Go back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <main className="video-player-page">
      <div className="video-player-content">
        <div className="video-player-main">
          <div className="video-container">
            <video
              src={video.videoUrl}
              controls
              autoPlay
              className="video-element"
              poster={video.thumbnail}
            >
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="video-info-section">
            <h1 className="video-title">{video.title}</h1>
            <div className="video-meta">
              <div className="channel-info">
                <img
                  src={video.channelAvatar}
                  alt={video.channelName}
                  className="channel-avatar-large"
                />
                <div className="channel-details">
                  <h3 className="channel-name-large">{video.channelName}</h3>
                  <button className="subscribe-button">Subscribe</button>
                </div>
              </div>
              <div className="video-actions">
                <button className="action-button">
                  <span className="action-icon">👍</span>
                  <span>{Math.floor(Math.random() * 100)}K</span>
                </button>
                <button className="action-button">
                  <span className="action-icon">👎</span>
                </button>
                <button className="action-button">
                  <span className="action-icon">↗️</span>
                  <span>Share</span>
                </button>
                <button className="action-button">
                  <span className="action-icon">📥</span>
                  <span>Save</span>
                </button>
              </div>
            </div>
            <div className="video-description">
              <p className="views-date">{video.views} views • {video.uploadedAt}</p>
              <p>{video.description}</p>
            </div>
          </div>
        </div>
        <div className="related-videos">
          <h3>Related Videos</h3>
          <VideoGrid videos={relatedVideos} />
        </div>
      </div>
    </main>
  );
}

export default VideoPlayer;