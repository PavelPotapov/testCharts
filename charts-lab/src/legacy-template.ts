const link = document.querySelector<HTMLAnchorElement>('a[data-template-route]');
if (link) {
  const target = new URL(link.href);
  target.search = window.location.search;
  window.location.replace(target);
}
