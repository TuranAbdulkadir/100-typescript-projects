interface Message { text: string; sent: boolean; }
const msgs: Message[] = [{ text: 'Hello! How can I help you today?', sent: false }];
const replies = ['Interesting!', 'Tell me more...', 'I see!', 'That makes sense.', 'Got it!'];

function render(): void {
    document.getElementById('messages')!.innerHTML = msgs.map(m => `<div class="msg ${m.sent ? 'sent' : 'received'}">${m.text}</div>`).join('');
    document.getElementById('messages')!.scrollTop = document.getElementById('messages')!.scrollHeight;
}

function send(): void {
    const input = document.getElementById('input') as HTMLInputElement;
    const text = input.value.trim();
    if (!text) return;
    msgs.push({ text, sent: true });
    input.value = '';
    render();
    setTimeout(() => { msgs.push({ text: replies[Math.floor(Math.random() * replies.length)], sent: false }); render(); }, 1000);
}
render();
