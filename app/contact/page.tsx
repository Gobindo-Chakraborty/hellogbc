import ContactForm from "@/components/pages/contact/ContactForm";
import ContactInfo from "@/components/pages/contact/ContactInfo";

export default function ContactPage() {
  return (
    <div className="mx-auto mt-12.5 mb-21.5 flex w-11/12 scroll-mt-25 flex-col items-center justify-center gap-17.5 pt-12.5 max-lg:max-w-190 sm:mb-27.75 sm:w-10/12 md:mt-15 lg:mt-17 xl:flex-row xl:max-2xl:items-start 2xl:mt-20 2xl:gap-40 2xl:pt-27.5">
      <ContactInfo />
      <ContactForm />
    </div>
  );
}
