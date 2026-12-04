import { ArrowUpRight, KeyRound, CreditCard, ShieldCheck } from "lucide-react";
import Link from "next/link";

const questions = [
  {
    question: "Where is Lux Liquor delivering?",
    answer:
      "We're starting in Ruwa, with more areas across Harare & Beyond going live next. Check your address and delivery fee before placing your order.",
    href: "/delivery-fee",
    label: "Check delivery fee",
  },
  {
    question: "How can I pay?",
    answer:
      "Pay with EcoCash, Swipe (Visa & Mastercard), or cash at the gate. EcoCash uses a prompt on your phone. Follow the available payment options in your order.",
  },
  {
    question: "What should I have ready at the gate?",
    answer:
      "Have your valid photo ID and the 4-digit code from your order ready. You must be 18 or older to order and receive alcohol.",
  },
  {
    question: "Can I use an iPhone?",
    answer:
      "Yes. Join the Lux Liquor iPhone beta through Apple TestFlight. Android customers can get the app on Google Play.",
    href: "/download",
    label: "Get the installation guide",
  },
];

export function DeliveryNotes() {
  return (
    <section
      className="delivery-notes"
      aria-labelledby="delivery-notes-heading"
    >
      <div className="delivery-notes-inner">
        <div className="delivery-notes-heading">
          <h2 id="delivery-notes-heading">Before the knock at your gate.</h2>
          <p>
            A few details, sorted.
            <br />
            Then it&apos;s back to your evening.
          </p>
          <div className="delivery-notes-ticket" aria-hidden="true">
            <span>LUX DELIVERY CHECKLIST</span>
            <div>
              <CreditCard /> Choose how you pay.
            </div>
            <div>
              <ShieldCheck /> Keep your photo ID ready.
            </div>
            <div>
              <KeyRound /> Find your 4-digit code.
            </div>
            <span>18+ ONLY • ENJOY RESPONSIBLY</span>
          </div>
        </div>
        <div className="delivery-questions">
          {questions.map((item, i) => (
            <details key={item.question}>
              <summary>
                <span>0{i + 1}</span>
                {item.question}
                <span className="question-plus" aria-hidden="true" />
              </summary>
              <div>
                <p>{item.answer}</p>
                {item.href && (
                  <Link href={item.href}>
                    {item.label}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
