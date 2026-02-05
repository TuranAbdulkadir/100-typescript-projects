const synth = window.speechSynthesis;
let voices: SpeechSynthesisVoice[] = [];

function loadVoices(): void {
    voices = synth.getVoices();
    const select = document.getElementById('voice') as HTMLSelectElement;
    select.innerHTML = voices.map((v, i) => `<option value="${i}">${v.name} (${v.lang})</option>`).join('');
}

synth.onvoiceschanged = loadVoices;
loadVoices();

function speak(): void {
    const text = (document.getElementById('text') as HTMLTextAreaElement).value;
    const voiceIndex = parseInt((document.getElementById('voice') as HTMLSelectElement).value);
    const utterance = new SpeechSynthesisUtterance(text);
    if (voices[voiceIndex]) utterance.voice = voices[voiceIndex];
    synth.speak(utterance);
}

function stop(): void { synth.cancel(); }
