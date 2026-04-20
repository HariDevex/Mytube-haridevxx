import { Link } from 'react-router-dom';
import './VideoCard.css';

function VideoCard({ video }) {
  return (
    <Link to={`/watch/${video.id}`} className="video-card">
      <div className="video-thumbnail">
        <img
          src={video.thumbnail}
          alt={video.title}
          loading="lazy"
        />
        <span className="video-duration">{video.duration}</span>
      </div>
      <div className="video-info">
        <img
          src={video.channelAvatar}
          alt={video.channelName}
          className="channel-avatar"
        />
        <div className="video-details">
          <h3 className="video-title">{video.title}</h3>
          <p className="channel-name">{video.channelName}</p>
          <p className="video-stats">
            {video.views} views • {video.uploadedAt}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default VideoCard;