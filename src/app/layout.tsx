import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "./fonts";
import { site } from "@/lib/site";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppSidebar } from "@/components/sidebar";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import styles from "./layout.module.css";

// Defaults for every page; the values are in src/lib/site.ts. A page that exports
// metadata = { title: "About" } gets "About | <site name>".
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  // "./" is the page's own path, so each page is its own canonical URL
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: site.name, url: "./" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fontVariables} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <SidebarProvider className={styles.provider}>
              <AppSidebar collapsible="none" />
              <SidebarInset className={styles.inset}>{children}</SidebarInset>
            </SidebarProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
