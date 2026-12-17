(() => {
  const tools = document.querySelector('.tools');
  if (!tools) return;
  const size = tools.querySelector('#size');
  const copy = tools.querySelector('#copy');
  const status = tools.querySelector('[role="status"]');
  const article = document.querySelector('.prose');
  tools.hidden = false;
  size.addEventListener('click', () => {
    const larger = article.classList.toggle('big');
    size.setAttribute('aria-pressed', String(larger));
    size.textContent = larger ? size.dataset.less : size.dataset.more;
  });
  let reset;
  copy.addEventListener('click', async () => {
    clearTimeout(reset);
    const url = document.querySelector('meta[property="og:url"]').content;
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = copy.dataset.hint;
      reset = setTimeout(() => {status.textContent = '';}, 3200);
    } catch {
      status.textContent = copy.dataset.fail + ' ' + url;
    }
  });
})();
