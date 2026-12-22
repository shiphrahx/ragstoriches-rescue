// The small bar at the top of every prototype, for switching between them
// and for going back to the main page.
// To add a prototype, add its number to VERSIONS.
{
  const VERSIONS = [1, 2, 3, 4];
  const root = new URL('.', document.currentScript.src);
  const bar = document.createElement('nav');
  bar.className = 'switcher';
  bar.setAttribute('aria-label', 'Prototypes');
  bar.innerHTML = `<style>
    .switcher { display: flex; align-items: center; justify-content: center; gap: 6px; width: auto; margin: 0; padding: 4px 8px; background: #1c1a19; color: #fff; font: 600 15px/1.2 system-ui, sans-serif; }
    .switcher a { display: grid; place-items: center; min-width: 44px; height: 36px; padding: 0; border-radius: 8px; color: #fff; text-decoration: none; }
    .switcher .all { margin-right: 6px; padding: 0 12px; text-decoration: underline; text-underline-offset: 4px; }
    .switcher a:hover { background: #45403d; color: #fff; text-decoration: none; }
    .switcher a[aria-current] { background: #fff; color: #1c1a19; text-decoration: none; }
    .switcher a:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
    @media (max-width: 380px) { .switcher { flex-wrap: nowrap; gap: 2px; } .switcher a { min-width: 40px; } .switcher .all { margin: 0; padding: 0 8px; white-space: nowrap; } }
  </style><a class="all" href="${new URL('index.html', root)}">All prototypes</a>` + VERSIONS.map((n) => {
    const here = window.location.pathname.includes(`/version-${n}/`);
    return `<a href="${new URL(`version-${n}/index.html`, root)}" aria-label="Prototype ${n}"${here ? ' aria-current="true"' : ''}>${n}</a>`;
  }).join('');
  document.currentScript.before(bar);
}
