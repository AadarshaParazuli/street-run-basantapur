// Runs immediately after the YouTube SDK, before the rendering library.
const playHost = (() => {
  const api = window.ytgame;
  const loading = document.getElementById('loading');
  const stage = document.getElementById('gameStage');
  if (!api || !api.game || !api.system) {
    loading.querySelector('span').textContent = 'YouTube could not connect. Please reopen the game.';
    return null;
  }
  const host = {
    api, paused:false, ready:false, audio:api.system.isAudioEnabled(),
    onPause:null, onResume:null, onAudio:null, boot:null
  };
  api.system.onPause(() => {
    if (host.paused) return;
    host.paused = true;
    stage.inert = true;
    document.documentElement.classList.add('suspended');
    host.onPause?.();
  });
  api.system.onResume(() => {
    if (!host.paused) return;
    host.paused = false;
    host.audio = api.system.isAudioEnabled();
    document.documentElement.classList.remove('suspended');
    if (host.ready) {
      stage.inert = false;
      host.onResume?.();
    } else if (host.boot) host.boot();
  });
  api.system.onAudioEnabledChange(enabled => {
    host.audio = !!enabled;
    if (!host.paused && host.ready) host.onAudio?.();
  });
  api.game.firstFrameReady();
  return host;
})();
