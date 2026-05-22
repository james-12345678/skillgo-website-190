import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Building2,
  HelpCircle,
  Mail,
  Menu,
  LogIn,
  Newspaper,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

interface PublicNavigationProps {
  onToggleSidebar?: () => void;
}

const PublicNavigation = ({ onToggleSidebar }: PublicNavigationProps) => {
  const location = useLocation();
  const { user } = useAuth();
  const isActive = (href: string) => location.pathname === href;

  const publicNavItems = [
    { name: "About", href: "/about", icon: Building2 },
    { name: "How it Works", href: "/how-it-works", icon: Building2 },
    { name: "Non Coders", href: "/non-coders", icon: Building2 },
    { name: "FAQs", href: "/faqs", icon: HelpCircle },
    { name: "Blog", href: "/blog", icon: Newspaper },
    { name: "Contact", href: "/contact", icon: Mail },
  ];

  return (
    <nav className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur-md">
      <div className="w-full px-4 sm:px-6">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          {/* Mobile Sidebar Toggle - Integrated into Nav */}
          <div className="md:hidden flex items-center pr-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleSidebar}
              className="text-logo-blue hover:bg-logo-blue/5"
              aria-label="Toggle menu"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>

          {/* Logo Section */}
          <Link to="/home" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img
              src="/skillgo-logo.svg"
              alt="SkillGo"
              className="h-16 sm:h-20 object-contain"
            />
          </Link>

          {/* Desktop Navigation Items */}
          <div className="hidden md:flex items-center gap-1 lg:gap-4 mx-4">
            {publicNavItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);


              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                    active
                      ? "bg-logo-blue/10 text-logo-blue font-bold"
                      : "text-foreground/70 hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex-1 md:hidden" />

          <div className="flex items-center gap-1.5 sm:gap-3">
            {user ? (
              <div className="px-3 sm:px-4 py-2 text-[12px] sm:text-sm font-bold text-logo-blue">
                {user.email}
              </div>
            ) : (
              <Button
                asChild
                size="sm"
                variant="ghost"
                className="text-[12px] sm:text-sm px-3 sm:px-4 font-bold h-9 sm:h-10 text-logo-blue hover:bg-logo-blue/5 hover:text-logo-blue"
              >
                <Link to="/signin">
                  <LogIn className="h-4 w-4" />
                  <span>Sign in</span>
                </Link>
              </Button>
            )}


          </div>
        </div>
      </div>
    </nav>
  );
};

export default PublicNavigation;
