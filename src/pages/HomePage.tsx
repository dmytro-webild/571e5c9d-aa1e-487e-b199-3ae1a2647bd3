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
          rotatingWords={[
            "brands",
            "websites",
            "campaigns"
          ]}
          rotateIn="middle"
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
              imageSrc: "https://img.b2bpic.net/free-photo/tailoring-items-arrangement-still-life_23-2149647260.jpg",
              imageAlt: "tailoring items arranged on table"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/geometric-shape-background-white-grey-studio-room-minimalist-mockup-podium-display_1258-112743.jpg",
              imageAlt: "minimalist white studio podium"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/teenager-boy-stylish-clothes-posing_23-2149085228.jpg",
              imageAlt: "teenager boy posing in clothes"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-wearing-white-blank-t-shirt-standing_273609-13666.jpg",
              imageAlt: "Woman wearing white blank t-shirt standing"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/fashion-style-beauty-concept-attractive-young-dark-skinned-female-model-wearing-casual-clothes-posing-indoors-white-blank-wall_273609-2010.jpg",
              imageAlt: "woman standing against white wall"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/teenager-boy-stylish-clothes-posing_23-2149085194.jpg?_wi=1",
              imageAlt: "Teenager boy in stylish clothes posing"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/teenager-boy-stylish-clothes-posing_23-2149085187.jpg",
              imageAlt: "Teenager boy in stylish clothes posing"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/indoor-shot-beautiful-young-woman-stylish-clothing-posing-isolated-against-white-studio-wall_273609-9267.jpg",
              imageAlt: "Indoor shot of beautiful young woman in stylish clothing posing isolated against white studio wall"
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
              imageSrc: "https://img.b2bpic.net/free-photo/teenager-boy-stylish-clothes-posing_23-2149085194.jpg?_wi=2",
              imageAlt: "Teenager boy in stylish clothes posing"
            },
            {
              title: "LYFE Oversized Blank Hoodie",
              date: "$45",
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-woman-posing-floor-with-hoodie_23-2149359835.jpg",
              imageAlt: "Full shot woman posing on floor with hoodie"
            },
            {
              title: "LYFE Oversized Baggy Sweatpants",
              date: "$35",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-model-demonstrating-cloths_1303-30781.jpg",
              imageAlt: "Woman model demonstrating cloths"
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
              imageSrc: "https://img.b2bpic.net/free-photo/white-hoodie-with-cookies-plate_23-2148528021.jpg",
              imageAlt: "White hoodie with cookies plate"
            },
            {
              title: "Women",
              description: "Tees, Hoodies, Sweatpants",
              tags: [
                "Tees",
                "Hoodies",
                "Sweatpants"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/young-stylish-woman-looking-her-shoulder-smiling-happy-standing-beige-hoodie-white-background-copy-space_176420-48504.jpg",
              imageAlt: "Young stylish woman looking behind her shoulder and smiling happy standing in beige hoodie over white background Copy space"
            },
            {
              title: "New In",
              description: "Latest drops",
              tags: [
                "Men",
                "Women"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/hot-drink-present-warm-clothes_23-2147936933.jpg",
              imageAlt: "Hot drink and present on warm clothes"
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
        />
      </div>
    </>
  );
}
