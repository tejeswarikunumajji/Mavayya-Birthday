// Plays the Telugu Birthday Song "Happy Birthday To You (Navvuthu Undali Nuvvu)" via YouTube IFrame Player API
// Starts only after explicit user interaction ("Open Your Surprise" or toggle button).

const YOUTUBE_VIDEO_ID = 'NaX4St6-Gvk';

class TeluguYouTubeSongPlayer {
  constructor() {
    this.player = null;
    this.isReady = false;
    this.isPlaying = false;
    this.pendingPlay = false;
    this.isLoadingApi = false;
    this.onStateChangeCallback = null;
    this.songTitle = 'Navvuthu Undali • Telugu Birthday Song';
  }

  onStatusChange(cb) {
    this.onStateChangeCallback = cb;
  }

  notifyStatus(playing) {
    this.isPlaying = playing;
    if (this.onStateChangeCallback) {
      this.onStateChangeCallback(playing);
    }
  }

  ensureContainer() {
    let el = document.getElementById('yt-audio-host');
    if (!el) {
      el = document.createElement('div');
      el.id = 'yt-audio-host';
      el.style.cssText =
        'position:fixed;width:1px;height:1px;left:-9999px;top:-9999px;opacity:0;pointer-events:none;';
      const inner = document.createElement('div');
      inner.id = 'yt-audio-player';
      el.appendChild(inner);
      document.body.appendChild(el);
    }
  }

  initPlayer() {
    if (this.player || this.isLoadingApi) return;
    this.ensureContainer();

    const createYTPlayer = () => {
      this.player = new window.YT.Player('yt-audio-player', {
        height: '1',
        width: '1',
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: YOUTUBE_VIDEO_ID,
          playsinline: 1,
          rel: 0
        },
        events: {
          onReady: (event) => {
            this.isReady = true;
            event.target.setVolume(75);
            if (this.pendingPlay) {
              this.pendingPlay = false;
              event.target.playVideo();
              this.notifyStatus(true);
            }
          },
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              this.notifyStatus(true);
            } else if (
              event.data === window.YT.PlayerState.PAUSED ||
              event.data === window.YT.PlayerState.ENDED
            ) {
              if (event.data === window.YT.PlayerState.ENDED) {
                event.target.playVideo();
              } else {
                this.notifyStatus(false);
              }
            }
          }
        }
      });
    };

    if (window.YT && window.YT.Player) {
      createYTPlayer();
      return;
    }

    this.isLoadingApi = true;
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      this.isLoadingApi = false;
      if (typeof prevCallback === 'function') prevCallback();
      createYTPlayer();
    };

    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  }

  start() {
    this.initPlayer();
    if (this.isReady && this.player) {
      this.player.playVideo();
      this.notifyStatus(true);
    } else {
      this.pendingPlay = true;
      this.notifyStatus(true);
    }
  }

  stop() {
    this.pendingPlay = false;
    if (this.isReady && this.player) {
      this.player.pauseVideo();
    }
    this.notifyStatus(false);
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }
}

export const musicEngine = new TeluguYouTubeSongPlayer();
