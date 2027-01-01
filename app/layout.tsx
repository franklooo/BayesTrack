import "@fontsource-variable/inter";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

export const metadata = { title: "BayesTrack" };

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f4" },
    { media: "(prefers-color-scheme: dark)", color: "#08090a" },
  ],
};

// Applied before the first paint, so a light theme never flashes dark.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");var light=t==="light"||(t==="system"&&window.matchMedia("(prefers-color-scheme: light)").matches);if(light)document.documentElement.classList.add("light");if(localStorage.getItem("lang")==="zh")document.documentElement.lang="zh-CN"}catch(e){}})()`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><TooltipProvider>{children}</TooltipProvider></body>
    </html>
  );
}
