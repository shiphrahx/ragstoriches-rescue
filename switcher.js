// The small bar at the top of every prototype, for switching between them.
// To add a prototype, add its number to VERSIONS.
{
  const VERSIONS = [1, 2, 3, 4];
  const root = new URL('.', document.currentScript.src);
  const bar = document.createElement('nav');
  bar.className = 'switcher';
  bar.setAttribute('aria-label', 'Prototypes');
  bar.innerHTML = `<style>
    .switcher { display: flex; align-items: center; justify-content: center; gap: 6px; width: auto; margin: 0; padding: 4px 16px; background: #1c1a19; color: #fff; font: 600 15px/1.2 system-ui, sans-serif; }
    .switcher span { margin-right: 6px; }
    .switcher a { display: grid; place-items: center; min-width: 44px; height: 36px; padding: 0; border-radius: 8px; color: #fff; text-decoration: none; }
    .switcher a:hover { background: #45403d; color: #fff; text-decoration: none; }
    .switcher a[aria-current] { background: #fff; color: #1c1a19; text-decoration: none; }
    .switcher a:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
  </style><span>Prototype</span>` + VERSIONS.map((n) => {
    const here = window.location.pathname.includes(`/version-${n}/`);
    return `<a href="${new URL(`version-${n}/index.html`, root)}" aria-label="Prototype ${n}"${here ? ' aria-current="true"' : ''}>${n}</a>`;
  }).join('');
  document.currentScript.before(bar);
}
