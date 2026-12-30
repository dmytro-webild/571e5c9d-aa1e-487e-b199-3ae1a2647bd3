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
              imageSrc: "https://img.b2bpic.net/free-photo/shirtless-muscular-man-blue-shoes-holds-barbell_613910-15682.jpg",
              imageAlt: "athlete lifting barbell dark gym"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/rough-metallic-surface-texture_23-2148953936.jpg",
              imageAlt: "iron weight plates stacked floor"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-stylish-young-african-man-standing-against-city-skyline_23-2148151906.jpg",
              imageAlt: "man wearing oversized hoodie alley"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-smiley-woman-wearing-black-hoodie_23-2149359803.jpg",
              imageAlt: "woman wearing oversized hoodie gym"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-man-training-with-weightlifting_23-2148603848.jpg",
              imageAlt: "chalky hands gripping steel barbell"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-black-man-posing_23-2149028775.jpg",
              imageAlt: "model in baggy sweatpants concrete"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/3d-gym-equipment_23-2151114194.jpg",
              imageAlt: "dark underground gym dumbbells"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-posing-with-dumbbells-gym_651396-274.jpg",
              imageAlt: "woman athlete training dark studio"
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
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-man-is-engaged-gym_1157-32157.jpg",
              imageAlt: "man in black t-shirt gym"
            },
            {
              title: "LYFE Oversized Blank Hoodie",
              date: "$45",
              imageSrc: "https://img.b2bpic.net/free-photo/person-using-eco-transport-new-york_23-2149219987.jpg",
              imageAlt: "woman wearing oversized hoodie concrete"
            },
            {
              title: "LYFE Oversized Baggy Sweatpants",
              date: "$35",
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-expressive-woman-posing-studio_23-2149429024.jpg",
              imageAlt: "baggy sweatpants"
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
              imageSrc: "https://img.b2bpic.net/free-photo/young-sportsman-exercising-park_1303-11514.jpg",
              imageAlt: "male athlete in hoodie portrait"
            },
            {
              title: "Women",
              description: "Tees, Hoodies, Sweatpants",
              tags: [
                "Tees",
                "Hoodies",
                "Sweatpants"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/girl-gym_1157-4992.jpg",
              imageAlt: "female athlete in hoodie gym"
            },
            {
              title: "New In",
              description: "Latest drops",
              tags: [
                "Men",
                "Women"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/fashion-clothing-shop-boutique-concept_53876-31870.jpg",
              imageAlt: "clothing rack in industrial studio"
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
          imageSrc="https://img.b2bpic.net/free-photo/woman-fitness-home_1384-248.jpg"
          imageAlt="underground gym barbell racks"
        />
      </div>
    </>
  );
}
