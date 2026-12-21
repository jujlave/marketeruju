// Show scroll guidance and a keyboard stop only when a table actually overflows.
const articleTables = document.querySelectorAll('.article-table-frame');
const updateArticleTable = (frame) => {
  const scroller = frame.querySelector('.article-table-scroll');
  const hint = frame.querySelector('.article-table-hint');
  if (!scroller || !hint) return;
  const overflowing = scroller.clientWidth > 0 && scroller.scrollWidth > scroller.clientWidth + 1;
  hint.hidden = !overflowing;
  scroller.tabIndex = overflowing ? 0 : -1;
};
if ('ResizeObserver' in window) {
  const observer = new ResizeObserver((entries) => {
    entries.forEach(({ target }) => updateArticleTable(target.closest('.article-table-frame')));
  });
  articleTables.forEach((frame) => {
    observer.observe(frame.querySelector('.article-table-scroll'));
    const table = frame.querySelector('table');
    if (table) observer.observe(table);
  });
}
articleTables.forEach(updateArticleTable);
window.addEventListener('resize', () => articleTables.forEach(updateArticleTable));
document.querySelectorAll('details').forEach((details) => {
  details.addEventListener('toggle', () => {
    details.querySelectorAll('.article-table-frame').forEach(updateArticleTable);
  });
});
