type EasingFn = (t: number) => number;

const easings: Record<string, EasingFn> = {
    linear: t => t,
    easeIn: t => t * t,
    easeOut: t => t * (2 - t),
    easeInOut: t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
    bounce: t => {
        if (t < 1 / 2.75) return 7.5625 * t * t;
        if (t < 2 / 2.75) return 7.5625 * (t -= 1.5 / 2.75) * t + 0.75;
        if (t < 2.5 / 2.75) return 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375;
        return 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
    }
};

function animateProp(el: HTMLElement, prop: string, from: number, to: number, duration: number, easing: EasingFn): Promise<void> {
    return new Promise(resolve => {
        const start = performance.now();
        function frame(now: number): void {
            const elapsed = now - start;
            const t = Math.min(elapsed / duration, 1);
            const value = from + (to - from) * easing(t);
            el.style[prop as any] = `${value}px`;
            if (t < 1) requestAnimationFrame(frame);
            else resolve();
        }
        requestAnimationFrame(frame);
    });
}

async function animate(): Promise<void> {
    const ball = document.getElementById('ball')!;
    const easing = (document.getElementById('easing') as HTMLSelectElement).value;
    ball.style.left = '50px';
    await animateProp(ball, 'left', 50, 500, 1000, easings[easing]);
    await animateProp(ball, 'left', 500, 50, 1000, easings[easing]);
}
