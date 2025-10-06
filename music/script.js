document.addEventListener('DOMContentLoaded', function() {
  // Music player elements
  const audioPlayer = document.getElementById('audioPlayer');
  const playBtn = document.getElementById('playBtn');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const playlistBtn = document.getElementById('playlistBtn');
  const progressBar = document.getElementById('progressBar');
  const progress = document.getElementById('progress');
  const currentTimeEl = document.getElementById('currentTime');
  const totalTimeEl = document.getElementById('totalTime');
  const playlistItems = document.getElementById('playlistItems');
  const songTitle = document.getElementById('songTitle');
  const artistName = document.getElementById('artistName');
  const albumCover = document.getElementById('albumCover');
  const playlistElement = document.querySelector('.playlist');
  const musicPlayer = document.querySelector('.music-player');
  
  // Player state
  
  // Playlist of songs
  const playlist = [
    {
      title: 'Good Memories',
      artist: 'Cochren & Co',
      src: 'music1.m4a',
      cover: 'album1.jpg'
    },
    {
      title: 'Best Friend',
      artist: 'bangtan',
      src: 'music2.m4a',
      cover: 'album2.jpg'
    },
    
  ];
    // ...existing code...
  function initPlayer() {
    // Set default volume
    audioPlayer.volume = 0.7;
  
    // Load first song
    loadSong(currentSongIndex);
  
    // Preload audio
    audioPlayer.load();
  
    // Create playlist items
    createPlaylist();
  }
  // ...existing code...
  // Current song index
  let currentSongIndex = 0;
  
  // Initialize player
  function initPlayer() {
    // Set default volume
    audioPlayer.volume = 0.7;
    
    // Load first song
    loadSong(currentSongIndex);
    
    // Create playlist items
    createPlaylist();
  }
  
  // Load song
  function loadSong(index) {
    const song = playlist[index];
    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    audioPlayer.src = song.src;
    albumCover.src = song.cover;
    
    // Update active song in playlist
    updateActivePlaylistItem();
  }
  
  // Create playlist items
  function createPlaylist() {
    playlistItems.innerHTML = '';
    
    playlist.forEach((song, index) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <span>${song.title}</span>
        <span>${song.artist}</span>
      `;
      
      li.addEventListener('click', () => {
        currentSongIndex = index;
        loadSong(currentSongIndex);
        playSong();
      });
      
      playlistItems.appendChild(li);
    });
    
    updateActivePlaylistItem();
  }
  
  // Update active playlist item
  function updateActivePlaylistItem() {
    const items = playlistItems.querySelectorAll('li');
    items.forEach((item, index) => {
      if (index === currentSongIndex) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }
  
  // Play song
  function playSong() {
    audioPlayer.play();
    playBtn.innerHTML = '⏸';
  }
  
  // Pause song
  function pauseSong() {
    audioPlayer.pause();
    playBtn.innerHTML = '▶';
  }
  
  // Previous song
  function prevSong() {
    currentSongIndex--;
    if (currentSongIndex < 0) {
      currentSongIndex = playlist.length - 1;
    }
    loadSong(currentSongIndex);
    playSong();
  }
  
  // Next song
  function nextSong() {
    currentSongIndex++;
    if (currentSongIndex > playlist.length - 1) {
      currentSongIndex = 0;
    }
    loadSong(currentSongIndex);
    playSong();
  }
  
  // Format time
  function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' + sec : sec}`;
  }
  
  // Event listeners
  playBtn.addEventListener('click', () => {
    const isPlaying = playBtn.innerHTML === '⏸';
    if (isPlaying) {
      pauseSong();
    } else {
      playSong();
    }
  });
  
  prevBtn.addEventListener('click', prevSong);
  nextBtn.addEventListener('click', nextSong);
  
  // Playlist toggle button
  playlistBtn.addEventListener('click', () => {
    playlistElement.classList.toggle('show');
    // Change button appearance based on playlist visibility
    if (playlistElement.classList.contains('show')) {
      playlistBtn.style.color = '#ff9eb1';
    } else {
      playlistBtn.style.color = 'white';
    }
  });
  
  // Close playlist when clicking outside
  document.addEventListener('click', (event) => {
    // Check if playlist is visible
    if (playlistElement.classList.contains('show')) {
      // Check if click is outside playlist and not on playlist button
      if (!playlistElement.contains(event.target) && event.target !== playlistBtn) {
        playlistElement.classList.remove('show');
        playlistBtn.style.color = 'white';
      }
    }
  });
  
  // Update progress bar
  audioPlayer.addEventListener('timeupdate', () => {
    const currentTime = audioPlayer.currentTime;
    const duration = audioPlayer.duration;
    
    if (duration) {
      // Update progress bar width
      const progressPercent = (currentTime / duration) * 100;
      progress.style.width = `${progressPercent}%`;
      
      // Update time display
      currentTimeEl.textContent = formatTime(currentTime);
      totalTimeEl.textContent = formatTime(duration);
    }
  });
  
  // Click on progress bar to seek
  progressBar.addEventListener('click', (e) => {
    const width = progressBar.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    
    audioPlayer.currentTime = (clickX / width) * duration;
  });
  
  // Set default volume
  audioPlayer.volume = 0.7;
  
  // Song ends - automatically play next song
  audioPlayer.addEventListener('ended', () => {
    nextSong();
  });
  
  // Initialize player
  initPlayer();
});

// Add navigation to posta page
document.querySelector('.nav-btn').addEventListener('click', function(e) {
  e.preventDefault();
  window.location.href = '../posta/posta.html';
});