import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import styled, { useTheme } from "styled-components";
import { media } from "../../styles/media";
import { Row } from "../ui";

const Head = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  z-index: 2;
  gap: 1.5rem;
  background: ${({ theme }) => theme.colors.bgBlack};
  padding: 1.25rem var(--gutter);
  ${media.mobile} {
    gap: 0.5rem;
    padding-block: 0.8rem;
  }
`;

const Logo = styled(Link)`
  font: 400 clamp(1rem, 2vw, 1.4rem) ${({ theme }) => theme.fonts.title};
  text-transform: uppercase;
  white-space: nowrap;
`;

const Controls = styled(Row)`
  flex-wrap: nowrap;
  margin-left: auto;
  gap: 0.6rem;
  font-size: 0.9rem;
  ${media.mobile} {
    gap: 0.35rem;
  }
`;

const Language = styled.button`
  min-height: 2.5rem;
  color: var(--muted);
  &[aria-pressed="true"] {
    color: inherit;
    text-decoration: underline var(--highlight) 2px;
    text-underline-offset: 5px;
  }
  &:hover {
    color: var(--highlight);
  }
`;

const Switch = styled.button`
  font: 1.45rem/1 sans-serif;
  min-width: 2rem;
  min-height: 2.5rem;
  &:hover {
    color: var(--highlight);
  }
`;

const Burger = styled(Switch)`
  display: none;
  ${media.mobile} {
    display: block;
  }
`;

const Navigation = styled.nav<{ $open: boolean }>`
  display: flex;
  gap: clamp(1rem, 2vw, 2.5rem);
  ${media.mobile} {
    display: ${({ $open }) => ($open ? "flex" : "none")};
    position: absolute;
    inset: 100% 0 auto;
    flex-direction: column;
    padding: 1rem var(--gutter) 1.5rem;
    background: ${({ theme }) => theme.colors.bgBlack};
    border-bottom: 1px solid var(--border);
  }
`;

const Header = ({ toggleTheme }: { toggleTheme: () => void }) => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const dark = useTheme().type === "dark";
  return (
    <Head
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <Logo to="/" onClick={() => setOpen(false)}>
        Annetka.Hair
      </Logo>
      <Controls>
        {["ru", "en"].map((lang) => (
          <Language
            key={lang}
            aria-pressed={i18n.language === lang}
            onClick={() => i18n.changeLanguage(lang)}
          >
            {lang.toUpperCase()}
          </Language>
        ))}
        <Switch
          id="theme-toggle-btn"
          aria-label={t(dark ? "header.light" : "header.dark")}
          onClick={toggleTheme}
        >
          {dark ? "☼" : "☾"}
        </Switch>
      </Controls>
      <Burger
        aria-label={t("header.menu")}
        aria-expanded={open}
        aria-controls="menu-overlay"
        onClick={() => setOpen(!open)}
      >
        {open ? "×" : "☰"}
      </Burger>
      <Navigation id="menu-overlay" $open={open} onClick={() => setOpen(false)}>
        <Link to="/#favor">{t("header.services")}</Link>
        <Link to="/#master">{t("header.masters")}</Link>
        <Link to="/">{t("header.main")}</Link>
        <Link to="/orders">{t("header.history")}</Link>
      </Navigation>
    </Head>
  );
};

export default Header;
