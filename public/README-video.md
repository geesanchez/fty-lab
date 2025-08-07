# Video Background Setup

To complete the animated homepage, you need to add video files to the `public` directory:

## Required Files:
1. `hero-video.mp4` - Main video file (MP4 format)
2. `hero-video.webm` - WebM format for better browser compatibility
3. `video-poster.jpg` - Poster image that shows while video loads

## Video Recommendations:
- **Duration**: 10-30 seconds (loops seamlessly)
- **Resolution**: 1920x1080 or higher
- **Framing**: Subject should be well-centered; the site applies a 4:5 crop via container aspect-ratio + object-cover
- **Content**: Soccer training, players practicing, or facility shots
- **File Size**: Keep under 10MB for fast loading

## Video Sources:
- Record your own training sessions
- Use stock footage from sites like:
  - Pexels (free)
  - Pixabay (free)
  - Shutterstock (paid)
  - Adobe Stock (paid)

## Alternative:
If you don't have a video, the page will still work with just the poster image, or you can remove the video element entirely.

## Current Setup:
The video background includes:
- Auto-play, loop, muted for mobile compatibility
- Fallback poster image
- Proper overlay for text readability
- Smooth animations for content 
 - 4:5 aspect-ratio crop on both mobile and desktop for consistent framing