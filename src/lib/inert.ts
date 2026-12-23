/**
 * While the phone menu is open, nothing behind it can be focused or clicked.
 * The menu lives inside the header, so the header's own controls are handled too.
 */
export function setBackgroundInert(open: boolean) {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const behind = [
    ...Array.from(document.body.children).filter((el) => !el.contains(header) && !el.matches("script, nextjs-portal")),
    ...header.querySelectorAll(".site-header__logo, .site-header__cta--tablet, .site-header__toggle"),
  ];
  behind.forEach((el) => el.toggleAttribute("inert", open));
}
