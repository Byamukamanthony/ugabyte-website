import React, { useState, useEffect, useRef } from "react";
import { BRAND_CONFIG, GOBASH_WEB_APP_URL } from "../config/brand";
import { CATEGORY_PAGE_LIST, CategoryRouteSlug } from "../data/seoPages";
import { GoBashLogo } from "./UgaByteLogo";
import {
  Download,
  Globe,
  Menu,
  X,
  Sun,
  Moon,
  Flame,
  Store,
  HelpCircle,
  ChevronRight,
  ChevronDown,
  BookOpen,
  ArrowRight,
  Compass,
} from "lucide-react";

interface NavbarProps {
  onInstallApp: (e?: React.MouseEvent) => void;
  isInstalled?: boolean;
  onOpenWebApp: (e?: React.MouseEvent) => void;
  onNavigateHome?: (e?: React.MouseEvent, skipScrollTop?: boolean) => void;
  onNavigateCategory?: (slug: CategoryRouteSlug, e?: React.MouseEvent) => void;
  activeRoute?: string;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onInstallApp,
  isInstalled = false,
  onOpenWebApp,
  onNavigateHome,
  onNavigateCategory,
  activeRoute = "/",
  theme,
  onToggleTheme,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [guidesMenuOpen, setGuidesMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const headerRef = useRef<HTMLElement>(null);

  const isHome = activeRoute === "/";
  const isGuideActive = CATEGORY_PAGE_LIST.some((cat) => cat.path === activeRoute);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 160) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }
    const sectionIds = ["features", "how-it-works", "sellers", "download", "faq"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    const handleDrawerEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      setGuidesMenuOpen(false);
      window.addEventListener("keydown", handleDrawerEscape);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleDrawerEscape);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!guidesMenuOpen) return;
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setGuidesMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setGuidesMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [guidesMenuOpen]);

  const navLinks = [
    { id: "features", label: "Pillars", href: isHome ? "#features" : "/#features", icon: Flame },
    { id: "how-it-works", label: "How It Works", href: isHome ? "#how-it-works" : "/#how-it-works", icon: Compass },
    { id: "sellers", label: "Sell", href: isHome ? "#sellers" : "/#sellers", icon: Store },
    { id: "faq", label: "FAQ", href: isHome ? "#faq" : "/#faq", icon: HelpCircle },
  ];

  const handleSectionClick = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isHome && href.startsWith("/#") && onNavigateHome) {
      e.preventDefault();
      const targetId = href.slice(2);
      onNavigateHome(undefined, true);
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-200 ${
          scrolled
            ? "bg-[#080808]/92 backdrop-blur-md border-b border-[#242424]"
            : "bg-[#080808]/75 backdrop-blur-sm border-b border-[#242424]/60"
        }`}
      >
        <div className="max-w-7xl mx-auto h-14 sm:h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Zone 1: Official GoBash Brand Mark */}
          <a
            href="/"
            onClick={(e) => {
              setGuidesMenuOpen(false);
              if (onNavigateHome) {
                onNavigateHome(e);
              }
            }}
            className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7B050] rounded min-h-[44px] shrink-0"
            aria-label={`${BRAND_CONFIG.brandName} Home`}
          >
            <GoBashLogo
              showWordmark={true}
              wordmarkClassName="text-base sm:text-lg font-black tracking-tight"
              className="h-8 sm:h-9 hover:brightness-110 transition-all"
            />
          </a>

          {/* Zone 2: Centered Navigation */}
          <div className="hidden md:flex flex-1 items-center justify-center">
            <nav
              className="flex items-center justify-center gap-6 lg:gap-8 text-xs font-medium tracking-wide text-[#A1A1AA] whitespace-nowrap"
              aria-label="Primary Navigation"
            >
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = isHome && activeSection === link.id;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      setGuidesMenuOpen(false);
                      handleSectionClick(link.href, e);
                    }}
                    aria-current={isActive ? "location" : undefined}
                    className={`group/nav inline-flex items-center gap-1.5 transition-colors focus:outline-none focus-visible:text-[#D7B050] py-1 border-b-2 ${
                      isActive
                        ? "text-[#FFFFFF] border-[#D7B050]"
                        : "border-transparent hover:text-[#FFFFFF]"
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 transition-colors shrink-0 ${
                        isActive
                          ? "text-[#D7B050]"
                          : "text-[#D7B050]/75 group-hover/nav:text-[#D7B050]"
                      }`}
                    />
                    <span>{link.label}</span>
                  </a>
                );
              })}

              {/* Accessible Guides Gateway Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setGuidesMenuOpen((prev) => !prev)}
                  aria-haspopup="menu"
                  aria-expanded={guidesMenuOpen}
                  className={`group/nav inline-flex items-center gap-1.5 transition-colors focus:outline-none focus-visible:text-[#D7B050] py-1 ${
                    isGuideActive || guidesMenuOpen
                      ? "text-[#D7B050]"
                      : "text-[#E4E4E7] hover:text-[#FFFFFF]"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#D7B050] shrink-0" />
                  <span>Guides</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      guidesMenuOpen ? "rotate-180 text-[#D7B050]" : "opacity-75"
                    }`}
                  />
                </button>

                {guidesMenuOpen && (
                  <div
                    role="menu"
                    aria-label="Uganda Guides"
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-72 rounded-2xl bg-[#141414] border border-[#242424] shadow-elegant p-2 z-50"
                  >
                    <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#A1A1AA]">
                      Uganda Guides
                    </div>
                    <div className="flex flex-col gap-0.5">
                      {CATEGORY_PAGE_LIST.map((cat) => {
                        const isActive = activeRoute === cat.path;
                        return (
                          <a
                            key={cat.slug}
                            role="menuitem"
                            href={cat.path}
                            onClick={(e) => {
                              setGuidesMenuOpen(false);
                              if (onNavigateCategory) onNavigateCategory(cat.slug, e);
                            }}
                            className={`group/item px-3 py-2.5 rounded-xl transition-colors flex items-center justify-between gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7B050] ${
                              isActive
                                ? "bg-[#1B1B1B] text-[#D7B050]"
                                : "hover:bg-[#1B1B1B] text-[#FFFFFF]"
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-semibold truncate group-hover/item:text-[#D7B050] transition-colors">
                                {cat.navLabel} Guide
                              </div>
                              <div className="text-[11px] text-[#A1A1AA] truncate">
                                {cat.shortBadge}
                              </div>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-[#D7B050] shrink-0 opacity-75 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 transition-all" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* Zone 3: Theme Switcher & Action Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Light / Dark Mode Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="w-9 h-9 rounded-full border border-[#242424] hover:border-[#363636] bg-[#141414] hover:bg-[#1B1B1B] text-[#E4E4E7] transition-all active:scale-95 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7B050]"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-[#D7B050]" />
              ) : (
                <Moon className="w-4 h-4 text-[#121210]" />
              )}
            </button>

            {/* Desktop secondary Install App button (auto-hidden when already installed) */}
            {!isInstalled && (
              <button
                type="button"
                onClick={onInstallApp}
                title={`Install ${BRAND_CONFIG.brandName} App to your device`}
                className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[36px] rounded-full border border-[#242424] hover:border-[#363636] bg-transparent hover:bg-[#141414] text-[#A1A1AA] hover:text-[#FFFFFF] text-xs font-semibold transition-all active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7B050]"
              >
                <Download className="w-3.5 h-3.5 text-[#D7B050]" />
                <span>Install App</span>
              </button>
            )}

            {/* Primary Action in Top Right: Open Web App */}
            <a
              href={GOBASH_WEB_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onOpenWebApp}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 min-h-[36px] sm:min-h-[38px] rounded-full bg-[#D7B050] text-[#080808] text-xs font-bold tracking-tight hover:brightness-105 active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7B050]"
              title={`Open ${BRAND_CONFIG.brandName} Web App`}
            >
              <Globe className="w-3.5 h-3.5 stroke-[2.25]" />
              <span className="hidden xs:inline">Open Web App</span>
              <span className="xs:hidden">Web App</span>
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden w-10 h-10 rounded-lg text-[#A1A1AA] hover:text-[#D7B050] hover:bg-[#141414] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7B050]"
              aria-label="Open mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Top Icon + Label Strip for Narrow / Mobile Viewports (Centered) */}
        <nav
          className="md:hidden border-t border-[#242424]/70 px-3.5 py-2 flex items-center justify-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar text-[11px] font-medium tracking-wide text-[#A1A1AA] whitespace-nowrap"
          aria-label="Quick Top Navigation"
        >
          {navLinks
            .filter((link) => link.id !== "how-it-works")
            .map((link) => {
            const Icon = link.icon;
            const isActive = isHome && activeSection === link.id;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  setGuidesMenuOpen(false);
                  handleSectionClick(link.href, e);
                }}
                aria-current={isActive ? "location" : undefined}
                className={`inline-flex items-center gap-1.5 transition-colors shrink-0 ${
                  isActive ? "text-[#FFFFFF] font-semibold" : "hover:text-[#FFFFFF]"
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-[#D7B050]/80 shrink-0" />
                <span>{link.label}</span>
              </a>
            );
          })}

          <button
            type="button"
            onClick={() => setGuidesMenuOpen((prev) => !prev)}
            aria-haspopup="menu"
            aria-expanded={guidesMenuOpen}
            className={`inline-flex items-center gap-1 transition-colors shrink-0 focus:outline-none ${
              isGuideActive || guidesMenuOpen
                ? "text-[#D7B050] font-semibold"
                : "text-[#E4E4E7] hover:text-[#FFFFFF]"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-[#D7B050] shrink-0" />
            <span>Guides</span>
            <ChevronDown
              className={`w-3 h-3 transition-transform duration-200 ${
                guidesMenuOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </nav>

        {/* Mobile Quick-Access Guides Panel */}
        {guidesMenuOpen && (
          <div
            role="menu"
            aria-label="Mobile Uganda Guides"
            className="md:hidden border-t border-[#242424] bg-[#141414] px-4 py-3 shadow-elegant"
          >
            <div className="max-w-lg mx-auto grid grid-cols-2 gap-2">
              {CATEGORY_PAGE_LIST.map((cat) => {
                const isActive = activeRoute === cat.path;
                return (
                  <a
                    key={cat.slug}
                    role="menuitem"
                    href={cat.path}
                    onClick={(e) => {
                      setGuidesMenuOpen(false);
                      if (onNavigateCategory) onNavigateCategory(cat.slug, e);
                    }}
                    className={`px-3 py-2.5 rounded-xl border transition-colors flex items-center justify-between gap-2 ${
                      isActive
                        ? "bg-[#1B1B1B] border-[#D7B050]/40 text-[#D7B050]"
                        : "bg-[#080808] border-[#242424] hover:border-[#363636] text-[#FFFFFF]"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate">
                        {cat.navLabel} Guide
                      </div>
                      <div className="text-[10px] text-[#A1A1AA] truncate">
                        {cat.shortBadge}
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D7B050] shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 md:hidden transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      <aside
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className={`fixed inset-y-0 right-0 z-50 w-72 max-w-[84vw] bg-[#141414] border-l border-[#242424] shadow-2xl p-5 sm:p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out md:hidden overflow-y-auto ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#242424]">
            <a
              href="/"
              onClick={(e) => {
                setMobileMenuOpen(false);
                if (onNavigateHome) onNavigateHome(e);
              }}
            >
              <GoBashLogo className="h-7" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-9 h-9 flex items-center justify-center text-[#A1A1AA] hover:text-[#FFFFFF] rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7B050]"
              aria-label="Close mobile menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-0.5 mt-4" aria-label="Homepage Sections">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    handleSectionClick(link.href, e);
                  }}
                  className="px-3 py-2.5 min-h-[42px] rounded-xl text-[#E4E4E7] hover:bg-[#1B1B1B] hover:text-[#D7B050] text-sm font-semibold transition-colors flex items-center gap-2.5 active:bg-[#1B1B1B]"
                >
                  <Icon className="w-4 h-4 text-[#D7B050]" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Crawlable Category Landing Pages */}
          <div className="mt-4 pt-4 border-t border-[#242424]">
            <div className="px-3 mb-1.5 text-[10px] font-black uppercase tracking-wider text-[#A1A1AA]">
              Uganda Guides
            </div>
            <div className="flex flex-col gap-0.5">
              {CATEGORY_PAGE_LIST.map((cat) => (
                <a
                  key={cat.slug}
                  href={cat.path}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    if (onNavigateCategory) onNavigateCategory(cat.slug, e);
                  }}
                  className="px-3 py-2 min-h-[40px] rounded-xl text-[#E4E4E7] hover:bg-[#1B1B1B] hover:text-[#D7B050] text-xs font-semibold transition-colors flex items-center justify-between"
                >
                  <span>{cat.navLabel} Guide</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#D7B050]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-5 mt-4 border-t border-[#242424] space-y-2.5 pb-safe">
          <a
            href={GOBASH_WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              setMobileMenuOpen(false);
              onOpenWebApp(e);
            }}
            className="w-full py-3 min-h-[46px] rounded-full bg-[#D7B050] text-[#080808] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all"
          >
            <Globe className="w-4 h-4 stroke-[2.5]" />
            <span>Open Web App</span>
          </a>

          {!isInstalled && (
            <button
              type="button"
              onClick={(e) => {
                setMobileMenuOpen(false);
                onInstallApp(e);
              }}
              className="w-full py-3 min-h-[46px] rounded-full bg-[#1B1B1B] border border-[#242424] text-[#E4E4E7] text-xs font-bold tracking-wide flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <Download className="w-4 h-4 text-[#D7B050]" />
              <span>Install App</span>
            </button>
          )}
        </div>
      </aside>
    </>
  );
};
