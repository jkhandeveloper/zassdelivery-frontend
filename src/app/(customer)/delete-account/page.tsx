import { DeleteAccountForm } from "@/components/account/delete-account-form";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export const metadata = {
  title: "Delete your account",
  description: "How to permanently delete your ZassFood account and what happens to your data.",
};

const REMOVED = [
  "Your name, phone number, email, password and profile photo",
  "Your saved addresses, favourites, cart and notifications",
  "Rider details: CNIC, licence, uploaded documents, bank details and location",
  "Business listings you own, which stop appearing and stop taking orders",
];

const KEPT = [
  "Order and payment records, which we keep for accounting without your name, phone or address",
  "Reviews you wrote and support conversations, shown under “Deleted user”",
];

/**
 * The public address the Play Console asks for: anyone can reach it without the
 * app, and it says what happens before asking them to sign in.
 */
export default function Page() {
  return (
    <div className="container-zass max-w-3xl py-8 lg:py-10">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Delete your account" }]} />

      <header className="mb-7 mt-4 flex flex-col gap-2">
        <h1 className="text-3xl sm:text-4xl">Delete your ZassFood account</h1>
        <p className="text-secondary">
          For customers, businesses and riders. You can do this here, or in the app under Profile →
          Delete account. It happens straight away and cannot be undone.
        </p>
      </header>

      <div className="flex flex-col gap-6">
        <section className="flex flex-col gap-2">
          <h2 className="text-xl">What we delete</h2>
          <ul className="list-disc space-y-1 pl-5 text-secondary">
            {REMOVED.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-xl">What we keep</h2>
          <ul className="list-disc space-y-1 pl-5 text-secondary">
            {KEPT.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <DeleteAccountForm />
      </div>
    </div>
  );
}
