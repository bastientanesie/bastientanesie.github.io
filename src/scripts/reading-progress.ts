const READING_LINE_PX = 140;

export function initReadingProgress(): void {
  const toc = document.querySelector<HTMLElement>("[data-toc]");
  if (!toc) return;

  const progress = toc.querySelector<HTMLElement>("[data-toc-progress]");
  const percentage = toc.querySelector<HTMLElement>("[data-toc-percentage]");
  const formatter = new Intl.NumberFormat(document.documentElement.lang, {
    style: "percent",
  });
  const sections = [...toc.querySelectorAll<HTMLElement>(".toc-item")].flatMap(
    (item) => {
      const link = item.querySelector("a");
      const id = decodeURIComponent(link?.hash.slice(1) ?? "");
      const heading = document.getElementById(id);
      return link && heading ? [{ item, link, heading }] : [];
    },
  );
  const parentIndexes = sections.map((_, index) =>
    sections.findLastIndex(
      ({ item }, candidate) => candidate <= index && item.dataset.depth === "2",
    ),
  );

  const update = () => {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 1;
    if (percentage) percentage.textContent = formatter.format(ratio);
    if (progress) progress.hidden = false;

    const isAtEnd = ratio >= 0.995;
    const lastStarted = sections.findLastIndex(
      ({ heading }) => heading.getBoundingClientRect().top < READING_LINE_PX,
    );
    const current = isAtEnd ? sections.length - 1 : Math.max(0, lastStarted);

    sections.forEach(({ item, link }, index) => {
      item.classList.toggle("is-read", index < current);
      item.classList.toggle(
        "is-open",
        parentIndexes[index] === parentIndexes[current],
      );
      if (index === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  let isUpdateScheduled = false;
  const scheduleUpdate = () => {
    if (isUpdateScheduled) return;
    isUpdateScheduled = true;
    requestAnimationFrame(() => {
      isUpdateScheduled = false;
      update();
    });
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  update();
}
