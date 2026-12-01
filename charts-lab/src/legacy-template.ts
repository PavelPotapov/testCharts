// Старый адрес страницы ведёт в общую оболочку. Если у старого якоря своя ссылка
// (bars.html#stacks), то по ней
const links = [...document.querySelectorAll<HTMLAnchorElement>('a[data-template-route]')];
const link = links.find((a) => a.dataset.templateRoute === window.location.hash) ?? links[0];
if (link) {
  const target = new URL(link.href);
  target.search = window.location.search;
  window.location.replace(target);
}
