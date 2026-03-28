import { Menu, X } from "lucide-react";
import { useState } from "react";
import type { View } from "../App";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface HeaderProps {
  currentView: View;
  onNavigate: (view: View) => void;
}

const navLinks: { label: string; view: View }[] = [
  { label: "Exercises", view: "exercises" },
  { label: "Routines", view: "routines" },
  { label: "Skills", view: "skills" },
  { label: "Nutrition", view: "nutrition" },
  { label: "Timer", view: "workout" },
  { label: "Tracker", view: "progress" },
];

export default function Header({ currentView, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const isAuthenticated = !!identity;

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md border-b border-white/5"
      style={{ background: "rgba(10,15,20,0.95)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            data-ocid="nav.dashboard.link"
            onClick={() => onNavigate("dashboard")}
            className="flex items-center font-display font-black text-xl tracking-tight"
          >
            <span className="text-white">CALI</span>
            <span className="text-brand">-X</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.view}
                data-ocid={`nav.${link.view}.link`}
                onClick={() => onNavigate(link.view)}
                className={`font-body text-sm font-semibold tracking-wide transition-colors ${
                  currentView === link.view
                    ? "text-white"
                    : "text-[#A7B2BE] hover:text-white"
                }`}
              >
                {link.label}
                {currentView === link.view && (
                  <span className="block h-0.5 bg-brand mt-0.5 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Auth */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full border border-brand/40 flex items-center justify-center text-brand text-xs font-bold"
                  style={{ background: "rgba(200,255,46,0.1)" }}
                >
                  {identity.getPrincipal().toString().slice(0, 2).toUpperCase()}
                </div>
                <button
                  type="button"
                  data-ocid="nav.logout.button"
                  onClick={clear}
                  className="text-sm text-[#A7B2BE] hover:text-white transition-colors font-medium"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  data-ocid="nav.login.button"
                  onClick={() => login()}
                  disabled={loginStatus === "logging-in"}
                  className="text-sm text-[#A7B2BE] hover:text-white transition-colors font-medium"
                >
                  Log In
                </button>
                <button
                  type="button"
                  data-ocid="nav.start_free.button"
                  onClick={() => onNavigate("routines")}
                  className="bg-brand hover:bg-brand-hover text-brand-dark text-sm font-bold tracking-wide px-5 py-2 rounded-lg transition-all hover:shadow-glow"
                >
                  Start Free
                </button>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            data-ocid="nav.mobile_menu.button"
            className="md:hidden text-[#A7B2BE]"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t border-white/5 px-4 py-4 space-y-3"
          style={{ background: "#0F151C" }}
        >
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.view}
              data-ocid={`nav.mobile.${link.view}.link`}
              onClick={() => {
                onNavigate(link.view);
                setMobileOpen(false);
              }}
              className={`block w-full text-left font-semibold text-sm py-2 ${
                currentView === link.view ? "text-brand" : "text-[#A7B2BE]"
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-white/5 flex gap-3">
            {isAuthenticated ? (
              <button
                type="button"
                data-ocid="nav.mobile.logout.button"
                onClick={clear}
                className="text-sm text-[#A7B2BE]"
              >
                Sign Out
              </button>
            ) : (
              <>
                <button
                  type="button"
                  data-ocid="nav.mobile.login.button"
                  onClick={() => login()}
                  className="text-sm text-[#A7B2BE] font-medium"
                >
                  Log In
                </button>
                <button
                  type="button"
                  data-ocid="nav.mobile.start_free.button"
                  onClick={() => {
                    onNavigate("routines");
                    setMobileOpen(false);
                  }}
                  className="bg-brand text-brand-dark text-sm font-bold px-5 py-2 rounded-lg flex-1"
                >
                  Start Free
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
