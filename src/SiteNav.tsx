import PillNav from "./rb/PillNav/PillNav";

type NavItem = { label: string; href: string };

export default function SiteNav({
  items,
  active,
  home = false,
}: { items: NavItem[]; active?: string; home?: boolean }) {
  return (
    <header className="nav-wrap">
      <PillNav
        logo={<span className="nav-logo" aria-hidden="true">m<i>.</i></span>}
        logoAlt="m. — Maestral Technologies home"
        logoHref={home ? "#top" : "/"}
        items={items}
        activeHref={active}
        theme="dark"
        layout="split"
        surface="glass"
        itemStyle="pill"
        hoverEffect="fill"
        indicator="dot"
        highlightColor="#f2c230"
        highlightTextColor="#0b1222"
        ariaLabel="Main navigation"
      />
    </header>
  );
}
