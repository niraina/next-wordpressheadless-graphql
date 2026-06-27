
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "./ui/drawer";
import { MENU_ITEMS } from "@/shared/constants/url";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Drawer direction="right">
      <header className={` fixed top-0 left-0 w-full z-50 transition-colors duration-300  ${isScrolled ? "bg-white shadow-md text-black" : "bg-transparent text-white"}`} >
        <nav className="container py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            My Website
          </Link>
          <ul className="lg:flex hidden space-x-4">
            {MENU_ITEMS.map((item) => (
              <li key={item.href} className="hover:text-orange-600">
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
          <div className="lg:hidden">
            <DrawerTrigger asChild>
                <Button variant="outline" className="ml-4">
                  <Menu className="w-6 h-6 text-black" />
                </Button>
            </DrawerTrigger>
          </div>
        </nav>
      </header>
      <DrawerContent>
        <div className="p-4">
          <DrawerClose asChild>
            <div className="flex justify-end">
              <Button variant="outline">
                <X className="w-6 h-6 text-black"/>
              </Button>
            </div>
          </DrawerClose>
          <ul className="flex flex-col space-y-4">
            {MENU_ITEMS.map((item) => (
              <li key={item.href} className="hover:text-orange-600">
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </DrawerContent>
    </Drawer>
  )
}

export default Header