# Mytube 🎬

A YouTube clone built with React, featuring a modern dark-themed interface with real video playback capabilities.

<img width="1909" height="963" alt="mytube" src="https://github.com/user-attachments/assets/9c8d5ce4-07e1-424c-baec-99d8c5647752" />

## Features

- **Video Feed** - Browse videos in a responsive grid layout with category filtering
- **Video Player** - Full-featured player with controls and related videos
- **Search** - Search videos by title, description, or channel name
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Dark Theme** - YouTube-inspired dark UI

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Client-side routing
- **CSS** - Custom styling

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/HariDevex/Mytube-haridevxx.git
cd Mytube-haridevxx

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

```bash
npx vercel --prod
```

## Project Structure

```
src/
├── components/
│   ├── Header.jsx       # Top navigation bar with search
│   ├── Sidebar.jsx      # Left navigation menu
│   ├── VideoCard.jsx    # Video thumbnail component
│   └── VideoGrid.jsx    # Grid layout for videos
├── pages/
│   ├── Home.jsx         # Main video feed
│   ├── VideoPlayer.jsx  # Video watch page
│   └── SearchResults.jsx
├── data/
│   └── mockVideos.js    # Sample video data
├── App.jsx              # Main app with routing
├── App.css              # Global styles
└── main.jsx             # Entry point
```

## Demo Content

The app includes real sample videos from:
- [Blender Foundation](https://www.blender.org/) - Big Buck Bunny, Elephants Dream, Sintel, Tears of Steel
- [Google Sample Videos](https://commondatastorage.googleapis.com/gtv-videos-bucket/) - Test videos

## Live Demo

🔗 [https://mytube-zeta-ten.vercel.app](https://mytube-zeta-ten.vercel.app)

## License

MIT License - feel free to use this project for learning and development.

---

Built with ❤️ using React
