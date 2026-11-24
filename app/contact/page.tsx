import ContactForm from "@/components/pages/contact/ContactForm";
import ContactInfo from "@/components/pages/contact/ContactInfo";

export default function ContactPage() {
  return (
    <div className="mx-auto mt-12.5 mb-21.5 flex w-11/12 flex-col items-center justify-center gap-17.5 pt-12.5 sm:mt-20 sm:mb-27.75 sm:flex-row sm:gap-40 sm:pt-27.5">
      <ContactInfo />
      <ContactForm />
    </div>
  );
}
