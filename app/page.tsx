"use client";
import Header from "@/app/components/Header";
import ContactMatter from "@/app/components/ContactMatter";
import Galary from "@/app/components/Galary";

import Board from "@/app/components/Board";
import Disclaimer from "@/app/components/Disclaimer";
import Footer from "@/app/components/Footer";
import { useTheme } from "next-themes";
import { Toaster } from "react-hot-toast";

export default function Home() {
  const { theme } = useTheme();

  // Define dynamic background and text colors based on theme
  const isDark = theme === "dark";
  const backgroundColor = isDark ? "bg-black" : "bg-gray-50";
  const textColor = isDark ? "text-gray-100" : "text-gray-900";

  return (
    <main
      className={`min-h-screen transition-colors duration-300 ${backgroundColor} ${textColor}`}
    >
      <div className="md:max-w-4xl mx-auto p-4 ">
        <Header />
        <ContactMatter />
        <Galary />
        <Board />
        <Disclaimer />
        <Footer />
      </div>
      <Toaster />
    </main>
  );
}
