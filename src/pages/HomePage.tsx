import HeroStatsTakeoverMedia from "@/components/sections/hero/HeroStatsTakeoverMedia";
import ScrollPacedVideo from "@/components/animation/ScrollPacedVideo";
import ProductShopChequer from "@/components/sections/product/ProductShopChequer";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import ContactGhostWordCard from "@/components/sections/contact/ContactGhostWordCard";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeoverMedia" data-webild-section-id="HeroStatsTakeoverMedia-1" data-section="home">
        <HeroStatsTakeoverMedia videoSrc="https://storage.googleapis.com/webild/users/user_3CfdzokUBoyEceRoP249RtQN370/generated/videos/first-build-571e5c9d-aa1e-487e-b199-3ae1a2647bd3-1798651813875.mp4"
          title="LYFE"
          description=""
          stats={[]}
          imageSrc="https://img.b2bpic.net/free-photo/light-brown-beige-pants-indoors-still-life_23-2150756306.jpg"
          imageAlt="beige pants draped on chair"
          primaryButton={{
            text: "Shop Now",
            href: "#product-shop-chequer"
          }}
          secondaryButton={{
            text: "",
            href: ""
          }}
          loader={false}
        />
      </div>

      <div id="walkthrough" data-webild-section="ScrollPacedVideo" data-webild-section-id="ScrollPacedVideo-1" data-section="walkthrough">
        <section data-surface="deep" aria-label="Video walkthrough" className="relative bg-deep">
          <ScrollPacedVideo
            videoSrc="https://storage.googleapis.com/webild/default/templates/videos/gym/film.mp4"
            posterSrc="https://storage.googleapis.com/webild/default/templates/videos/gym/poster.webp"
            scrollLength="200vh"
            stillOnReducedMotion
            className="bg-deep"
          />
        </section>
      </div>

      <div id="product-shop-chequer" data-webild-section="ProductShopChequer" data-webild-section-id="ProductShopChequer-1" data-section="product-shop-chequer">
        <ProductShopChequer
          buyText="Ask to buy"
          soldOutText="Sold out"
          title="LYFE ESSENTIALS"
          items={[
            {
              name: "LYFE Oversized Blank Tee",
              price: "$40",
              description: "Tees: Men, Women",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3CfdzokUBoyEceRoP249RtQN370/uploaded-1798653773170-k4hi8ibz.png",
              imageAlt: "Washed black oversized t-shirt with small white chest logo on a gray background",
              href: "#contact"
            },
            {
              name: "LYFE Oversized Blank Hoodie",
              price: "$45",
              description: "Hoodies: Men, Women",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3CfdzokUBoyEceRoP249RtQN370/uploaded-1798654985398-aavqij28.png",
              imageAlt: "Black oversized pullover hoodie with small white chest logo on a white background",
              imageFit: "contain",
              href: "#contact"
            },
            {
              name: "LYFE Oversized Baggy Sweatpants",
              price: "$35",
              description: "Sweatpants: Men, Women",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3CfdzokUBoyEceRoP249RtQN370/uploaded-1798654592256-k6q30bxr.png",
              imageAlt: "Black oversized baggy sweatpants with small white logo on a white background",
              imageFit: "contain",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="services" data-scene>
        <FeaturesRideAlongRows
          title="Shop by department"
          items={[
            {
              title: "Men",
              description: "Tees, hoodies, and sweatpants cut in relaxed everyday fits.",
              meta: "From $35",
              href: "#product-shop-chequer",
              imageSrc: "https://img.b2bpic.net/free-photo/serious-sad-black-guy-wears-blank-grey-jeans-sweatportrait-hoodie-posing-front-white-wall_346278-1066.jpg",
              imageAlt: "Serious sad black guy wears blank grey jeans and sweatportrait hoodie posing in front of white wall"
            },
            {
              title: "Women",
              description: "Tees, hoodies, and sweatpants designed for daily comfort.",
              meta: "From $35",
              href: "#product-shop-chequer",
              imageSrc: "https://img.b2bpic.net/free-photo/young-african-woman-dressed-loose-t-shirt-gray-cotton-pants-standing-cross-legged-against-white-blank-wall-stylish-dark-skinned-student-girl-having-rest-indoors_273609-2012.jpg",
              imageAlt: "young African woman dressed in loose t-shirt and gray cotton pants standing cross-legged against white blank wall. Stylish dark-skinned student girl having rest indoors"
            },
            {
              title: "New In",
              description: "The latest oversized tees, hoodies, and baggy sweatpants.",
              meta: "From $35",
              href: "#product-shop-chequer",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-hoodie-with-cookies_23-2148528028.jpg",
              imageAlt: "Top view hoodie with cookies"
            }
          ]}
          viewText="Shop"
        />
      </div>

      <div id="contact" data-webild-section="ContactGhostWordCard" data-webild-section-id="ContactGhostWordCard-1" data-section="contact">
        <ContactGhostWordCard
          title="Get in touch"
          description="Have a question about sizing, fits, or upcoming drops? Send us a message below."
          ghostWord="Contact"
          labels={{
            firstName: "First name",
            lastName: "Last name",
            email: "Email",
            message: "Message"
          }}
          submitText="Send message"
          successText="Message received. We will follow up soon."
          sendingText="Sending..."
          errorText="Something went wrong. Please try again."
        />
      </div>
    </>
  );
}
