import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { Link, useRouter } from "@tanstack/react-router";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  Phone,
  UserCircle,
  X,
} from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" as const, ocid: "nav.home_link" },
  { label: "Services", href: "/services" as const, ocid: "nav.services_link" },
  { label: "Book a Service", href: "/book" as const, ocid: "nav.book_link" },
  {
    label: "Events",
    href: "/event-planning" as const,
    ocid: "nav.events_link",
  },
  {
    label: "Franchise",
    href: "/franchise" as const,
    ocid: "nav.franchise_link",
  },
  { label: "Blog", href: "/blog" as const, ocid: "nav.blog_link" },
];

export default function Navbar() {
  const router = useRouter();
  const currentPath = router.state.location.pathname;
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isLoggedIn = !!identity;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img
            src="/assets/generated/mayahans-logo-transparent.dim_400x120.png"
            alt="MAYAHANS Home Health"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              data-ocid={link.ocid}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentPath === link.href
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <a
            href="tel:8171516377"
            className="hidden md:flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>8171516377</span>
          </a>

          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-primary/40 text-primary hover:bg-primary/10"
                >
                  <UserCircle className="h-4 w-4 mr-1.5" />
                  Account
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link to="/my-bookings" className="cursor-pointer">
                    My Bookings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/admin" className="cursor-pointer">
                    <LayoutDashboard className="h-4 w-4 mr-2" />
                    Admin Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={clear}
                  className="text-destructive cursor-pointer"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              size="sm"
              data-ocid="nav.login_button"
              onClick={login}
              disabled={isLoggingIn}
              className="gradient-teal text-white border-0 shadow-teal hover:opacity-90 transition-opacity"
            >
              {isLoggingIn ? "Logging in..." : "Login"}
            </Button>
          )}

          {/* Mobile hamburger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="flex flex-col gap-1 mt-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    data-ocid={link.ocid}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                      currentPath === link.href
                        ? "bg-primary/10 text-primary"
                        : "text-foreground hover:bg-muted/50"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-4 pt-4 border-t border-border">
                  {isLoggedIn ? (
                    <>
                      <Link
                        to="/my-bookings"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center px-4 py-3 text-sm font-medium rounded-lg hover:bg-muted/50"
                      >
                        My Bookings
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          clear();
                          setMobileOpen(false);
                        }}
                        className="w-full text-left flex items-center px-4 py-3 text-sm font-medium rounded-lg text-destructive hover:bg-destructive/10"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Logout
                      </button>
                    </>
                  ) : (
                    <Button
                      className="w-full gradient-teal text-white border-0"
                      onClick={() => {
                        login();
                        setMobileOpen(false);
                      }}
                    >
                      Login
                    </Button>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
