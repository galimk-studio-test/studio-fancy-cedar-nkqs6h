import './styles.css';

const panels = Object.fromEntries(
    [...document.querySelectorAll('[data-state]')].map((panel) => [panel.dataset.state, panel]),
);

function showState(state) {
    for (const [name, panel] of Object.entries(panels)) {
        panel.classList.toggle('is-visible', name === state);
    }
}

const heading = document.querySelector('#heading');
const root = document.documentElement;

function applyThemeColor() {
    heading.style.color = getComputedStyle(root).getPropertyValue('--color-destructive').trim();
}

showState('loading');
showState('data');
applyThemeColor();

const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
colorScheme.addEventListener?.('change', applyThemeColor);
new MutationObserver(applyThemeColor).observe(root, {
    attributes: true,
    attributeFilter: ['data-theme'],
});

let currentTicker = null;

function initFdc3() {
    if (typeof window.fdc3 === 'undefined') return;

    try {
        Promise.resolve(window.fdc3.addContextListener('fdc3.instrument', (context) => {
            try {
                const ticker = context?.id?.ticker;
                if (typeof ticker !== 'string' || !ticker.trim() || ticker.length > 32 || ticker === currentTicker) return;
                currentTicker = ticker;
                heading.title = `Current instrument: ${ticker}`;
            } catch {
                // Ignore malformed context; the widget remains usable.
            }
        })).catch(() => {
            // Interop may not be available in preview or standalone mode.
        });
    } catch {
        // Interop may not be available in preview or standalone mode.
    }
}

initFdc3();
