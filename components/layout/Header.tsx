"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown, ArrowRight } from "lucide-react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { services } from "@/content/services";
import { mainPhone } from "@/content/locations";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollProgress(latest);
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: "Startseite" },
    { href: "/standorte", label: "Standorte" },
    { href: "/ueber-uns", label: "Über uns" },
    { href: "/kontakt", label: "Kontakt" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-2xl shadow-2xl border-b border-slate-200/50"
            : "bg-white/80 backdrop-blur-xl border-b border-slate-200/30"
        }`}
      >
        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 origin-left"
          style={{ scaleX: scrollProgress }}
        />

        <div className="container-custom">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-4 group relative z-10">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Image
                  src="/svbo-logo.svg"
                  alt="SVBO Kfz-Sachverständige Logo"
                  width={180}
                  height={70}
                  className="h-12 w-auto md:h-16 md:w-auto"
                  priority
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-blue-500/0 to-purple-500/0 group-hover:from-emerald-500/10 group-hover:via-blue-500/10 group-hover:to-purple-500/10 rounded-lg transition-all duration-500"
                />
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="relative px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:text-emerald-600 rounded-xl group"
                  >
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl"
                        layoutId="activeTab"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      {item.label}
                      {isActive && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="h-2 w-2 rounded-full bg-emerald-500"
                        />
                      )}
                    </span>
                    <motion.span
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </Link>
                );
              })}

              {/* Leistungen Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setIsMegaMenuOpen(true)}
                onMouseLeave={() => setIsMegaMenuOpen(false)}
              >
                <button
                  className={`relative px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:text-emerald-600 rounded-xl flex items-center gap-1 ${
                    pathname.startsWith("/leistungen") ? "text-emerald-600" : ""
                  }`}
                >
                  <span>Leistungen</span>
                  <motion.div
                    animate={{ rotate: isMegaMenuOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.div>
                  {pathname.startsWith("/leistungen") && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl"
                      layoutId="activeTab"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>

                <AnimatePresence>
                  {isMegaMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full mt-2 w-[650px] rounded-3xl border-2 border-slate-200 bg-white/95 backdrop-blur-2xl p-6 shadow-2xl ring-1 ring-slate-200/50"
                    >
                      <div className="grid grid-cols-2 gap-4">
                        {services.map((service, index) => (
                          <motion.div
                            key={service.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <Link
                              href={`/leistungen/${service.slug}`}
                              className="group flex items-start space-x-4 rounded-2xl p-4 transition-all hover:bg-gradient-to-br hover:from-emerald-50 hover:to-blue-50 hover:shadow-lg border-2 border-transparent hover:border-emerald-200"
                            >
                              <motion.div
                                className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform"
                              >
                                <service.icon className="h-6 w-6" />
                              </motion.div>
                              <div className="flex-1 min-w-0">
                                <div className="font-bold text-base text-slate-900 group-hover:text-emerald-600 transition-colors mb-1">
                                  {service.title}
                                </div>
                                <div className="text-xs text-slate-500 line-clamp-2 font-medium">
                                  {service.description}
                                </div>
                              </div>
                              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* CTA Button + Mobile Menu */}
            <div className="flex items-center space-x-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden lg:block"
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-blue-600 text-white shadow-xl shadow-emerald-500/40 hover:shadow-emerald-500/60 hover:scale-105 transition-all font-black rounded-2xl px-6 py-6"
                >
                  <a href={`tel:${mainPhone.replace(/\s/g, "")}`}>
                    <Phone className="mr-2 h-5 w-5" />
                    Jetzt anrufen
                  </a>
                </Button>
              </motion.div>

              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild className="lg:hidden">
                  <Button variant="ghost" size="icon" className="lg:hidden rounded-xl">
                    <motion.div
                      animate={isOpen ? { rotate: 90 } : { rotate: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </motion.div>
                    <span className="sr-only">Menü öffnen</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[350px] sm:w-[400px] bg-white/95 backdrop-blur-2xl border-l-2 border-slate-200">
                  <nav className="flex flex-col space-y-2 mt-8">
                    {navItems.map((item) => {
                      const isActive = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className={`relative px-6 py-4 text-lg font-bold rounded-2xl transition-all ${
                            isActive
                              ? "bg-gradient-to-r from-emerald-50 to-blue-50 text-emerald-600"
                              : "text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          {item.label}
                          {isActive && (
                            <motion.div
                              className="absolute right-4 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-emerald-500"
                              layoutId="mobileActiveTab"
                            />
                          )}
                        </Link>
                      );
                    })}
                    <div className="pt-4 border-t border-slate-200">
                      <div className="px-6 py-2 text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">
                        Leistungen
                      </div>
                      {services.map((service) => (
                        <Link
                          key={service.id}
                          href={`/leistungen/${service.slug}`}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-3 px-6 py-3 text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all font-semibold"
                        >
                          <service.icon className="h-5 w-5 text-emerald-600" />
                          {service.title}
                        </Link>
                      ))}
                    </div>
                    <motion.div
                      className="pt-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <Button
                        asChild
                        className="w-full bg-gradient-to-r from-emerald-600 to-blue-600 text-white shadow-xl font-black rounded-2xl py-6 text-lg"
                      >
                        <a href={`tel:${mainPhone.replace(/\s/g, "")}`}>
                          <Phone className="mr-2 h-5 w-5" />
                          Jetzt anrufen
                        </a>
                      </Button>
                    </motion.div>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
      {/* Spacer for fixed header */}
      <div className="h-20" />
    </>
  );
}
