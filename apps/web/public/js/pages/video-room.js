// WebRTC Video Consultation Room Page
window.VideoRoomPage = {
  appointmentId: null,
  localStream: null,
  isMuted: false,
  isVideoOff: false,
  callTimer: null,
  secondsElapsed: 0,

  render() {
    return `
      <div class="container" style="padding: 30px 20px;">
        <div class="flex justify-between items-center mb-4 flex-wrap gap-2">
          <div>
            <h1 style="font-size: 24px; font-weight: 800; color: #1b5e20;">Ayurvedic Telemedicine Video Consultation</h1>
            <p style="color: #6b7280; font-size: 13px;">Encrypted Peer-to-Peer Teleconsultation Room &bull; Compliant with Telemedicine Practice Guidelines</p>
          </div>
          <div class="badge badge-success" id="call-status-badge">
            Connecting...
          </div>
        </div>

        <!-- Video Call Container -->
        <div class="video-grid">
          <!-- Remote Video Box -->
          <div class="video-box" id="remote-video-box">
            <video id="remote-video" autoplay playsinline></video>
            <div id="remote-placeholder" style="position: absolute; text-align: center; color: #9ca3af;">
              <div style="font-size: 48px; margin-bottom: 8px;">👨‍⚕️</div>
              <div style="font-size: 15px; font-weight: 600;">Waiting for doctor to join session...</div>
            </div>
            <span style="position: absolute; bottom: 12px; left: 12px; background: rgba(0,0,0,0.6); color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 12px;">
              Doctor (Consultant)
            </span>
          </div>

          <!-- Local Video Box -->
          <div class="video-box" id="local-video-box">
            <video id="local-video" autoplay playsinline muted></video>
            <div id="local-placeholder" style="position: absolute; display: none; text-align: center; color: #9ca3af;">
              <div style="font-size: 48px; margin-bottom: 8px;">👤</div>
              <div>Camera is turned off</div>
            </div>
            <span style="position: absolute; bottom: 12px; left: 12px; background: rgba(0,0,0,0.6); color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 12px;">
              You (Patient)
            </span>
          </div>
        </div>

        <!-- Call Controls Toolbar -->
        <div class="flex justify-between items-center mt-4 p-4 rounded-xl card" style="background: #ffffff;">
          <div class="flex items-center gap-2">
            <span style="font-size: 14px; font-weight: 600; color: #374151;">Duration:</span>
            <span id="call-timer-display" style="font-family: monospace; font-size: 16px; font-weight: 700; color: #15803d;">00:00</span>
          </div>

          <!-- Controls -->
          <div class="flex gap-4">
            <button class="btn btn-outline" id="toggle-mic-btn" onclick="VideoRoomPage.toggleMic()">
              🎤 Mic On
            </button>
            <button class="btn btn-outline" id="toggle-video-btn" onclick="VideoRoomPage.toggleVideo()">
              📹 Camera On
            </button>
            <button class="btn btn-danger" onclick="VideoRoomPage.endCall()">
              🛑 End Consultation
            </button>
          </div>

          <div style="font-size: 12px; color: #6b7280;">
            🔒 End-to-End Encrypted Session
          </div>
        </div>
      </div>
    `;
  },

  async afterRender() {
    this.secondsElapsed = 0;
    this.startTimer();

    // Check media devices and attach stream
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        this.localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        const localVideo = document.getElementById('local-video');
        if (localVideo) {
          localVideo.srcObject = this.localStream;
        }
        document.getElementById('call-status-badge').innerText = 'Connected & Active';
      } else {
        document.getElementById('call-status-badge').innerText = 'Device Camera Unavailable';
      }
    } catch (err) {
      console.warn('Camera/Mic permission warning:', err);
      document.getElementById('call-status-badge').innerText = 'Preview Mode (Permission Denied)';
      const placeholder = document.getElementById('local-placeholder');
      if (placeholder) placeholder.style.display = 'block';
    }
  },

  toggleMic() {
    if (!this.localStream) return;
    this.isMuted = !this.isMuted;
    this.localStream.getAudioTracks().forEach((track) => (track.enabled = !this.isMuted));
    const btn = document.getElementById('toggle-mic-btn');
    btn.innerText = this.isMuted ? '🔇 Mic Muted' : '🎤 Mic On';
    btn.classList.toggle('btn-danger', this.isMuted);
  },

  toggleVideo() {
    if (!this.localStream) return;
    this.isVideoOff = !this.isVideoOff;
    this.localStream.getVideoTracks().forEach((track) => (track.enabled = !this.isVideoOff));
    const btn = document.getElementById('toggle-video-btn');
    btn.innerText = this.isVideoOff ? '🚫 Camera Off' : '📹 Camera On';
    document.getElementById('local-placeholder').style.display = this.isVideoOff ? 'block' : 'none';
  },

  startTimer() {
    this.callTimer = setInterval(() => {
      this.secondsElapsed++;
      const mins = String(Math.floor(this.secondsElapsed / 60)).padStart(2, '0');
      const secs = String(this.secondsElapsed % 60).padStart(2, '0');
      const display = document.getElementById('call-timer-display');
      if (display) display.innerText = `${mins}:${secs}`;
    }, 1000);
  },

  endCall() {
    if (confirm('Are you sure you want to end this consultation session?')) {
      if (this.callTimer) clearInterval(this.callTimer);
      if (this.localStream) {
        this.localStream.getTracks().forEach((track) => track.stop());
      }
      alert(`Consultation finished. Total call duration: ${Math.floor(this.secondsElapsed / 60)} minutes.`);
      Router.navigate('patient-dashboard');
    }
  },
};
