// A filtered noise envelope for paper, with a second short impact for the press.
export function playTurn(context: AudioContext, press: boolean) {
  const buffer = context.createBuffer(1, Math.floor(context.sampleRate*.52), context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i=0; i<samples.length; i++) samples[i] = Math.random()*2-1;
  const source = context.createBufferSource();
  source.buffer = buffer;
  const filter = context.createBiquadFilter();
  filter.type = "bandpass";
  const gain = context.createGain();
  const t = context.currentTime;
  filter.frequency.setValueAtTime(press ? 500 : 900,t);
  filter.frequency.exponentialRampToValueAtTime(press ? 120 : 4600,t+.24);
  gain.gain.setValueAtTime(0,t);
  gain.gain.linearRampToValueAtTime(.095,t+(press ? .01 : .15));
  gain.gain.exponentialRampToValueAtTime(.001,t+.32);
  if (press) {
    gain.gain.linearRampToValueAtTime(.13,t+.335);
    gain.gain.exponentialRampToValueAtTime(.001,t+.49);
  }
  source.connect(filter).connect(gain).connect(context.destination);
  source.start();
}
