import ContactForm from "../../components/ContactForm";

export const metadata = {
  title: "Contact | Shakil Dev",
};

export default function ContactPage() {
  return (
    <section className="pt-20 bg-gray-50 dark:bg-gray-900">
    <div className="mx-4 md:mx-0 p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-xl">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">Contact Me</h1>
      <p className="text-center text-gray-600 mt-2">
        Feel free to reach out using the form below.
      </p>

      <ContactForm />
    </div>
    </section>
  );
}
