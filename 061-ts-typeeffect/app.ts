const phrases = ['Hello, World!', 'TypeScript is awesome!', 'Learn by building!', 'Keep coding...'];
let phraseIndex = 0, charIndex = 0, isDeleting = false;

function type(): void {
    const phrase = phrases[phraseIndex];
    document.getElementById('text')!.textContent = phrase.substring(0, charIndex);

    if (!isDeleting && charIndex < phrase.length) { charIndex++; setTimeout(type, 100); }
    else if (!isDeleting && charIndex === phrase.length) { setTimeout(() => { isDeleting = true; type(); }, 2000); }
    else if (isDeleting && charIndex > 0) { charIndex--; setTimeout(type, 50); }
    else { isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; setTimeout(type, 500); }
}
type();
