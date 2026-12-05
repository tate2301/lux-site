import Image from "next/image";
import { PillButton } from "./LuxPrimitives";

const photos = {
  friends: {
    src: "https://images.pexels.com/photos/6150432/pexels-photo-6150432.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "A group of adults laughing together around a table with pizza",
    credit: "Diva Plavalaguna / Pexels",
    url: "https://www.pexels.com/photo/multiracial-group-of-people-by-the-table-6150432/",
  },
  partner: {
    src: "https://images.pexels.com/photos/12725403/pexels-photo-12725403.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "A smiling delivery worker in a green jacket holding a parcel outdoors",
    credit: "Roman Odintsov / Pexels",
    url: "https://www.pexels.com/photo/smiling-man-with-box-12725403/",
  },
};

export function PeopleSection({ partner = false }: { partner?: boolean }) {
  const photo = partner ? photos.partner : photos.friends;
  return (
    <section
      className={`lux-people ${partner ? "lux-people--partner" : ""}`}
      data-energy="1"
      aria-labelledby={
        partner ? "partner-people-title" : "customer-people-title"
      }
    >
      <div className="lux-container lux-people-grid">
        <figure className="lux-people-photo">
          <div className="lux-people-photo-frame">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 700px) 100vw, 650px"
              unoptimized
            />
          </div>
          <figcaption>
            <a href={photo.url} target="_blank" rel="noopener noreferrer">
              Photo: {photo.credit}
            </a>
            <span>Stock photograph • models pictured</span>
          </figcaption>
        </figure>
        <div className="lux-people-copy">
          <p className="lux-caption">
            {partner ? "PEOPLE MAKE THE DELIVERY" : "MAKE TIME FOR YOUR PEOPLE"}
          </p>
          <h2 id={partner ? "partner-people-title" : "customer-people-title"}>
            {partner
              ? "A person behind every handover."
              : "The best part is the company."}
          </h2>
          <p>
            {partner
              ? "A packed order, a clear gate note, and a customer waiting at home. Bring your bike or vehicle and help us connect the two."
              : "The catch-up around the table. The story that gets everyone laughing. Choose your drinks, then get back to being together."}
          </p>
          <PillButton
            href={
              partner
                ? "mailto:ops@luxliquor.co.zw?subject=Lux%20Partners%20Application"
                : "/shop"
            }
          >
            {partner ? "Ask about becoming a Partner" : "Find your favourites"}
          </PillButton>
          {partner && (
            <small>
              Starting in Ruwa. Contact our operations team about onboarding.
            </small>
          )}
        </div>
      </div>
    </section>
  );
}
