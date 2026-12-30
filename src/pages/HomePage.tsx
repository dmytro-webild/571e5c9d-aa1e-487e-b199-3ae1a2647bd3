import HeroArchWordmark from "@/components/sections/hero/HeroArchWordmark";
import GalleryArchTrack from "@/components/sections/gallery/GalleryArchTrack";
import ServicesStackCards from "@/components/sections/features/ServicesStackCards";
import PricingPastelPlans from "@/components/sections/pricing/PricingPastelPlans";
import ContactArchWindow from "@/components/sections/contact/ContactArchWindow";
import LoaderArchRise from "@/components/loaders/LoaderArchRise";

export default function HomePage() {
  return (
    <>
      <LoaderArchRise
        label="LYFE Minimal Apparel"
      />

      <div id="hero" data-webild-section="HeroArchWordmark" data-webild-section-id="HeroArchWordmark-1" data-section="hero" data-scene>
        <HeroArchWordmark
          title="Minimal streetwear essentials"
          rotatingWords={[]}
          primaryButton={{
            text: "Shop Now",
            href: "#gallery"
          }}
          secondaryButton={{
            text: "",
            href: ""
          }}
          items={[
            {
              imageSrc: "photo://athlete in oversized black t-shirt lifting barbell in dark concrete gym black and white",
              imageAlt: "Athlete wearing oversized black tee lifting barbell in dark gym"
            },
            {
              imageSrc: "photo://moody black and white gym iron weight plates stacked on floor",
              imageAlt: "Iron weight plates stacked in dark concrete gym"
            },
            {
              imageSrc: "photo://man wearing heavy oversized black hoodie in gritty urban alley black and white",
              imageAlt: "Man wearing oversized black hoodie in gritty concrete alley"
            },
            {
              imageSrc: "photo://woman wearing oversized athletic hoodie resting in dark gym black and white",
              imageAlt: "Woman wearing oversized hoodie inside dark training gym"
            },
            {
              imageSrc: "photo://muscular hands covered in lifting chalk gripping steel barbell black and white",
              imageAlt: "Chalked hands gripping steel barbell in dark gym"
            },
            {
              imageSrc: "photo://streetwear model in baggy sweatpants and black tee concrete wall black and white",
              imageAlt: "Model in oversized tee and baggy sweatpants against concrete wall"
            },
            {
              imageSrc: "photo://dark underground powerlifting gym dumbbells moody lighting black and white",
              imageAlt: "Dumbbells lined up in moody underground gym"
            },
            {
              imageSrc: "photo://woman athlete in oversized black tee training dark studio black and white",
              imageAlt: "Woman athlete wearing oversized tee in dark training studio"
            }
          ]}
          introDelay={1.5}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryArchTrack" data-webild-section-id="GalleryArchTrack-1" data-section="gallery" data-scene data-gallery>
        <GalleryArchTrack
          title="Featured Items"
          label="Essentials"
          items={[
            {
              title: "LYFE Oversized Blank Tee",
              date: "$40",
              imageSrc: "photo://man wearing oversized blank black t-shirt standing in gritty concrete gym black and white",
              imageAlt: "Man wearing oversized blank tee in concrete gym"
            },
            {
              title: "LYFE Oversized Blank Hoodie",
              date: "$45",
              imageSrc: "photo://woman wearing oversized blank hoodie moody dark concrete background black and white",
              imageAlt: "Woman wearing oversized blank hoodie against dark concrete"
            },
            {
              title: "LYFE Oversized Baggy Sweatpants",
              date: "$35",
              imageSrc: "photo://baggy oversized sweatpants streetwear gym floor moody black and white",
              imageAlt: "Baggy oversized sweatpants styled in dark gym"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesStackCards" data-webild-section-id="ServicesStackCards-1" data-section="services" data-scene>
        <ServicesStackCards
          title="Shop by category"
          cta={{
            text: "Shop All",
            href: "#gallery"
          }}
          items={[
            {
              title: "Men",
              description: "Tees, Hoodies, Sweatpants",
              tags: [
                "Tees",
                "Hoodies",
                "Sweatpants"
              ],
              imageSrc: "photo://male athlete in black oversized hoodie moody gym portrait black and white",
              imageAlt: "Male athlete wearing oversized black hoodie in dark gym"
            },
            {
              title: "Women",
              description: "Tees, Hoodies, Sweatpants",
              tags: [
                "Tees",
                "Hoodies",
                "Sweatpants"
              ],
              imageSrc: "photo://female athlete in oversized hoodie dark concrete gym black and white",
              imageAlt: "Female athlete wearing oversized hoodie in concrete gym"
            },
            {
              title: "New In",
              description: "Latest drops",
              tags: [
                "Men",
                "Women"
              ],
              imageSrc: "photo://dark streetwear oversized clothing rack industrial concrete studio black and white",
              imageAlt: "Minimal oversized apparel hanging on rack in concrete studio"
            }
          ]}
        />
      </div>

      <div id="pricing-pastel-plans" data-webild-section="PricingPastelPlans" data-webild-section-id="PricingPastelPlans-1" data-section="pricing-pastel-plans">
        <PricingPastelPlans
          title="Transparent pricing."
          description="Three minimalist blank essentials across Men and Women, offered at clear, straightforward prices."
          items={[
            {
              title: "LYFE Oversized Blank Tee",
              price: "$40",
              period: "Men, Women",
              description: "An oversized blank tee designed for clean, effortless everyday wear.",
              features: [
                "Oversized blank silhouette",
                "Clean crew neckline",
                "Everyday layering staple"
              ],
              cta: {
                text: "View piece",
                href: "#gallery"
              },
              badge: "Tees"
            },
            {
              title: "LYFE Oversized Blank Hoodie",
              price: "$45",
              period: "Men, Women",
              description: "An oversized blank hoodie shaped with a relaxed, structured silhouette.",
              features: [
                "Oversized blank silhouette",
                "Relaxed drop-shoulder cut",
                "Minimal pullover hood"
              ],
              cta: {
                text: "View piece",
                href: "#gallery"
              },
              recommended: true,
              badge: "Hoodies"
            },
            {
              title: "LYFE Oversized Baggy Sweatpants",
              price: "$35",
              period: "Men, Women",
              description: "Oversized baggy sweatpants tailored for an easy, wide-leg drape.",
              features: [
                "Baggy oversized silhouette",
                "Wide-leg relaxed drape",
                "Clean blank finish"
              ],
              cta: {
                text: "View piece",
                href: "#gallery"
              },
              badge: "Sweatpants"
            }
          ]}
        />
      </div>

      <div id="contact-arch-window" data-webild-section="ContactArchWindow" data-webild-section-id="ContactArchWindow-1" data-section="contact-arch-window">
        <ContactArchWindow
          title="Newsletter"
          description="Sign up for early access to new drops."
          projectTypes={[
            "Men",
            "Women",
            "New Drops",
            "All Releases"
          ]}
          submitText="Subscribe"
          successTitle="You're on the list"
          successDescription="We will email you ahead of our next release."
          sendingText="Subscribing..."
          errorText="Not sent, please try again"
          fields={{
            name: "Name",
            email: "Email",
            projectType: "Interest",
            message: "Note"
          }}
          imageSrc="photo://dark underground concrete gym barbell racks dramatic lighting black and white"
          imageAlt="Barbell racks inside a dark concrete gym"
        />
      </div>
    </>
  );
}
