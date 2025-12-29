# 🎉 Birthday Wish Website

A stunning, interactive single-page birthday greeting website featuring immersive animations, personalized messages, and cinematic visual effects.

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## ✨ Features

### 🎬 Visual Experience
- **Login Animation Video** - Captivating background video on the entry portal
- **Background Video** - Full-screen cinematic video experience
- **Snow/Particle Animation** - 150+ animated snowflakes floating across the screen
- **Glassmorphism UI** - Modern frosted glass effects with blur and transparency
- **Dark Mode Theme** - Eye-comfortable dark aesthetic with neon accents

### 🎨 Interactive Elements
- **Username Entry Portal** - Beautiful glassmorphism card with smooth animations
- **Typewriter Effect** - Personalized greeting message with typing animation
- **Smooth Page Transitions** - Fade and zoom effects between pages
- **Mouse Parallax** - Subtle depth effect on greeting text (desktop only)
- **Audio Controls** - Floating mute/unmute button with smooth animations

### 🎵 Audio Experience
- **Background Music** - Auto-playing birthday music that loops continuously
- **User-triggered Audio** - Starts only after user interaction (Continue button)
- **Audio Control** - Easy mute/unmute toggle with visual feedback

### 📱 Responsive Design
- Fully responsive across mobile, tablet, and desktop devices
- Optimized text sizing and spacing for all screen sizes
- Touch-friendly interface for mobile devices

## 🚀 Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Advanced styling, animations, and effects
  - Glassmorphism
  - CSS Keyframe animations
  - Flexbox & positioning
  - Media queries for responsiveness
- **JavaScript (Vanilla)** - Interactive functionality
  - Canvas API for particle effects
  - DOM manipulation
  - Event handling
  - Session storage

## 📁 Project Structure

```
Birthday_Wish_Web/
│
├── index.html              # Main HTML structure
├── Style.css              # All styling and animations
├── Script.js              # JavaScript functionality
├── loging animation.mp4   # Login page background video
├── BirthDay Wish.mp4      # Main page background video
├── Birthday Song.mp3      # Background music
├── desktop.ini            # System file
└── README.md             # Project documentation
```

## 🛠️ Setup & Installation

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Video and audio files (see below)

### Required Media Files
Place these files in the project root directory:

1. **loging animation.mp4** - Login page background video
2. **BirthDay Wish.mp4** - Main page background video
3. **Birthday Song.mp3** - Background music

### Installation Steps

1. **Download/Clone the project**
   ```bash
   git clone <repository-url>
   cd Birthday_Wish_Web
   ```

2. **Add your media files**
   - Place your video files (`loging animation.mp4` and `BirthDay Wish.mp4`) in the root directory
   - Add your audio file (`Birthday Song.mp3`) in the root directory

3. **Open the website**
   - Double-click `index.html` to open in your default browser
   - Or right-click and select "Open with" your preferred browser

## 💡 Usage

1. **Enter Name** - Type your name in the input field on the login page
2. **Click Continue** - Press the Continue button or hit Enter
3. **Enjoy the Experience** - Watch the personalized birthday greeting with animations
4. **Control Audio** - Use the floating audio control button (bottom-right) to mute/unmute music

## 🎨 Customization Guide

### Change Colors
Edit the CSS variables in `Style.css`:
```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --dark-bg: #0a0a0f;
    --neon-purple: #b794f6;
    --neon-blue: #63b3ed;
    --neon-pink: #f687b3;
}
```

### Modify Greeting Message
Edit the message in `Script.js`:
```javascript
const message = `Happy Birthday, ${username}! 🎉🎂✨`;
```

### Adjust Snowflake Count
Change the number of particles in `Script.js`:
```javascript
const numberOfSnowflakes = 150; // Increase or decrease
```

### Typewriter Speed
Modify the typing speed in `Script.js`:
```javascript
setTimeout(typeCharacter, 100); // Lower = faster, higher = slower
```

### Video Settings
Adjust video brightness and blur in `Style.css`:
```css
.login-bg-video {
    filter: brightness(0.5) blur(2px);
}

.bg-video {
    filter: brightness(0.6);
}
```

## 🌐 Browser Compatibility

| Browser | Supported | Notes |
|---------|-----------|-------|
| Chrome  | ✅ Yes    | Fully supported |
| Firefox | ✅ Yes    | Fully supported |
| Safari  | ✅ Yes    | Fully supported |
| Edge    | ✅ Yes    | Fully supported |
| Opera   | ✅ Yes    | Fully supported |
| IE 11   | ❌ No     | Not supported |

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 481px - 768px
- **Desktop**: > 768px

## 🎯 Key Features Breakdown

### Glassmorphism Effect
- Semi-transparent backgrounds
- Backdrop blur filter
- Subtle borders and shadows
- Modern, elegant appearance

### Animation Effects
- Fade-in/fade-out transitions
- Slide-up entrance animations
- Floating text animation
- Button hover glow effects
- Typewriter cursor blinking

### Performance Optimizations
- Canvas-based particle system for smooth animations
- RequestAnimationFrame for efficient rendering
- CSS hardware acceleration
- Optimized media queries

## 🐛 Troubleshooting

**Video not playing?**
- Ensure video files are in the correct directory
- Check that file names match exactly (case-sensitive)
- Try using MP4 format with H.264 codec

**Audio not playing?**
- Make sure you clicked the Continue button (required for autoplay)
- Check browser autoplay policies
- Verify audio file format (MP3 recommended)

**Animations laggy?**
- Reduce snowflake count in Script.js
- Close unnecessary browser tabs
- Check if hardware acceleration is enabled in browser

## 📄 License

This project is licensed under the MIT License - feel free to use, modify, and distribute.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Created with ❤️ for making birthdays special

## 🌟 Acknowledgments

- Glassmorphism design inspiration
- Modern web animation techniques
- Canvas API for particle effects

---

**Made with 💜 and lots of ✨**
