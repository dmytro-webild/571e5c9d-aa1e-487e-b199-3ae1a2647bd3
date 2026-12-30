import { Outlet } from "react-router-dom";
import NavbarCrossMenu from "@/components/navbars/NavbarCrossMenu";
import FooterNewsletterReveal from "@/components/sections/footer/FooterNewsletterReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="square" data-card="default" data-pattern="grid">
      <div className="grunge-grain" aria-hidden="true" />
      <header data-webild-section="Header">
        <NavbarCrossMenu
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
              href: "#gallery"
            }
          ]}
          contactLabel="hello@example.com"
          contactHref="#contact-arch-window"
          socials={[
            {
              label: "Instagram",
              href: "#"
            },
            {
              label: "TikTok",
              href: "#"
            },
            {
              label: "YouTube",
              href: "#"
            }
          ]}
          introDelay={1.2}
          logoSrc="https://i.imgur.com/your-provided-logo-url-here.png"
        />
      </header>
      <main className="flex-grow" data-button="square" data-card="default" data-pattern="grid">
        <div className="kit-pattern" aria-hidden="true" />
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer" className="relative z-10 flex min-h-svh flex-col justify-end border-t border-border bg-card pt-[clamp(4rem,9svh,6rem)]">
        <FooterNewsletterReveal
          brand="LYFE"
          socials={[
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "Twitter",
              href: "#"
            }
          ]}
          message="Questions about fit or an order?"
          messageMuted="Reach out anytime and our team will respond."
          email="hello@example.com"
          newsletterTitle="Newsletter"
          newsletterDescription="Sign up for early access to new drops."
          submitText="Subscribe"
          links={[
            {
              text: "Shop Men",
              href: "#services"
            },
            {
              text: "Shop Women",
              href: "#services"
            },
            {
              text: "Shop All",
              href: "#gallery"
            },
            {
              text: "Help",
              href: "#"
            },
            {
              text: "Privacy",
              href: "#"
            }
          ]}
          copyright="© 2026 LYFE"
          namePlaceholder="Name"
          emailPlaceholder="Email"
          successText="You're on the list for upcoming drops."
          sendingText="Sending..."
          errorText="Could not subscribe. Please try again."
          logoSrc="https://i.imgur.com/your-provided-logo-url-here.png"
        />
      </footer>
    </div>
  );
}
