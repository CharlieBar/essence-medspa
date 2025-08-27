// Load header/footer partials without a build step
document.addEventListener('DOMContentLoaded', async () => {
  const inject = async (selector, file) => {
    const host = document.querySelector(selector);
    if (!host) return;
    try{
      const res = await fetch(file, { cache: 'no-cache' });
      if(!res.ok) throw new Error(`Failed to fetch ${file}`);
      host.innerHTML = await res.text();
    }catch(e){
      console.warn('Include failed:', e.message);
    }
  };
  await inject('[data-include="header"]', '/partials/header.html');
  await inject('[data-include="footer"]', '/partials/footer.html');
});
