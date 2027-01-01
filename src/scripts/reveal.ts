/** Títulos que asoman al llegar. Se mide el padre porque el título empieza recortado y desplazado. */
export function initReveal() {
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((title) => {
    const io = new IntersectionObserver(
      () => {
        if (title.getBoundingClientRect().top >= innerHeight * 0.86) return;
        title.classList.add('on');
        io.disconnect();
      },
      { threshold: Array.from({ length: 41 }, (_, i) => i / 40) },
    );
    io.observe(title.parentElement!);
  });
}
