import { Outlet } from "react-router-dom";
import NavbarYellowTileMedia from "@/components/navbars/NavbarYellowTileMedia";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";
import NameWipeLoader from "@/components/showcase/NameWipeLoader";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="ink" data-card="plain" data-pattern="columns">
      <NameWipeLoader name="LYFE" subtitle="Premium Gym Wear" />
      <header data-webild-section="Header">
        <NavbarYellowTileMedia
          brand="LYFE"
          navItems={[
            {
              name: "Men",
              href: "#services"
            },
            {
              name: "Women",
              href: "#services"
            },
            {
              name: "New In",
              href: "#services"
            },
            {
              name: "Shop All",
              href: "#product-shop-chequer"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          cta={{
            text: "Shop Now",
            href: "#product-shop-chequer"
          }}
          socials={[
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "YouTube",
              href: "#"
            }
          ]}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/571e5c9d-aa1e-487e-b199-3ae1a2647bd3-1798651852852.png"
        />
      </header>
      <main className="flex-grow" data-button="ink" data-card="plain" data-pattern="columns">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="LYFE"
          columns={[
            {
              title: "Shop",
              links: [
                {
                  text: "Men",
                  href: "#services"
                },
                {
                  text: "Women",
                  href: "#services"
                },
                {
                  text: "New In",
                  href: "#services"
                },
                {
                  text: "Shop All",
                  href: "#product-shop-chequer"
                }
              ]
            },
            {
              title: "Help",
              links: [
                {
                  text: "Support",
                  href: "#contact"
                },
                {
                  text: "Shipping",
                  href: "#"
                },
                {
                  text: "Returns",
                  href: "#"
                }
              ]
            },
            {
              title: "Socials",
              links: [
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "YouTube",
                  href: "#"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 LYFE. All rights reserved.",
            href: "#home"
          }}
          legalLinks={[
            {
              text: "Privacy policy",
              href: "#"
            }
          ]}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/571e5c9d-aa1e-487e-b199-3ae1a2647bd3-1798651852852.png"
        />
      </footer>
    </div>
  );
}
