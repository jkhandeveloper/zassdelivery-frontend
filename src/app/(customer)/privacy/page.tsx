import Link from "next/link";
import type { ReactNode } from "react";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export const metadata = {
  title: "Privacy policy",
  description: "What ZassFood collects, why, who sees it and how to delete it.",
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-xl">{title}</h2>
      <div className="flex flex-col gap-2 text-secondary">{children}</div>
    </section>
  );
}

function List({ items }: { items: readonly string[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const linkClass = "font-semibold text-brand";

/**
 * The policy the Play Console and the apps link to. Every statement here has to
 * stay true of the code: change this page when what the apps collect changes.
 */
export default function Page() {
  return (
    <div className="container-zass max-w-3xl py-8 lg:py-10">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy policy" }]} />

      <header className="mb-7 mt-4 flex flex-col gap-2">
        <h1 className="text-3xl sm:text-4xl">Privacy policy</h1>
        <p className="text-secondary">Last updated 1 November 2026</p>
        <p className="text-secondary">
          ZassFood connects customers with food businesses and delivery riders in Pakistan. This
          policy covers our website and our Android and iOS apps, and explains what we collect, why,
          who sees it and how you can delete it.
        </p>
      </header>

      <div className="flex flex-col gap-7">
        <Section title="What we collect">
          <p>From everyone with an account:</p>
          <List
            items={[
              "Your phone number, which is how you sign in, and your name",
              "Your email address and profile photo, if you add them",
              "Your password, stored only in scrambled (hashed) form",
              "A device identifier for sending push notifications",
            ]}
          />
          <p>From customers:</p>
          <List
            items={[
              "Delivery addresses, including their map position",
              "Orders, reviews, favourites and support requests",
            ]}
          />
          <p>From food businesses:</p>
          <List
            items={[
              "Business details, opening hours, menus and photos",
              "Payment QR codes you publish for customers",
              "Platform subscription records, including transaction IDs and any proof of payment you upload",
            ]}
          />
          <p>From riders:</p>
          <List
            items={[
              "CNIC and driving licence numbers, and vehicle details",
              "Photos of the documents you upload for approval",
              "Bank details and payment QR codes used to pay you",
              "Your location, as described below",
            ]}
          />
        </Section>

        <Section title="Location">
          <p>
            <strong>Customers and businesses.</strong> We use your location only when you ask us to,
            such as pinning an address, sorting businesses by distance or placing your shop on the
            map. We do not track you in the background.
          </p>
          <p>
            <strong>Riders.</strong> We collect your precise location when you go online, so we can
            offer you deliveries nearby. While you are carrying an order we also collect it in the
            background, even when the app is closed or not in use, so the customer can follow the
            delivery on a map. The app asks your permission first and shows a notification while this
            is happening. Background collection stops when the delivery ends. We keep your most recent
            position, not a history of where you have been.
          </p>
        </Section>

        <Section title="Camera, photos and notifications">
          <p>
            <strong>Camera.</strong> Used to scan payment QR codes when you choose to. Nothing the
            camera sees is stored or sent to us.
          </p>
          <p>
            <strong>Photos and files.</strong> We receive only the images you pick, such as a profile
            picture, menu photos, rider documents or proof of a payment.
          </p>
          <p>
            <strong>Push notifications.</strong> Used for order updates, delivery offers, billing
            reminders and support replies. You can turn them off in the app or in your phone&apos;s
            settings.
          </p>
        </Section>

        <Section title="How we use it">
          <List
            items={[
              "To create your account and confirm your phone number",
              "To place, prepare, deliver and track orders",
              "To approve riders and businesses and keep the platform safe",
              "To bill businesses for their subscription",
              "To answer support requests and send service messages",
            ]}
          />
          <p>We do not show ads and we do not sell your data.</p>
        </Section>

        <Section title="Who sees your information">
          <List
            items={[
              "The business receives your name, phone number, delivery address and order",
              "The rider receives your name, phone number and delivery address",
              "Customers see the rider's name and, during a delivery, their live position",
              "Our administrators can see account records to run the service and resolve problems",
            ]}
          />
          <p>We also use service providers who handle data for us:</p>
          <List
            items={[
              "Google Firebase to deliver push notifications",
              "An SMS gateway to send verification codes",
              "DigitalOcean and Cloudflare to host and protect the service",
              "OpenFreeMap to display maps, which receives the map area being viewed",
            ]}
          />
          <p>We may also share information where the law requires it.</p>
        </Section>

        <Section title="Payments">
          <p>
            Customers pay the business directly, in cash or by transfer. We do not collect or store
            card numbers or wallet passwords.
          </p>
        </Section>

        <Section title="How long we keep it">
          <p>
            We keep your information while your account exists. When you delete your account we erase
            your personal details straight away. Order and payment records stay for accounting without
            your name, phone number or address. Reviews you wrote and support conversations stay under
            &ldquo;Deleted user&rdquo;.
          </p>
        </Section>

        <Section title="Deleting your account">
          <p>
            In the app, go to Profile → Delete account, or use our{" "}
            <Link href="/delete-account" className={linkClass}>
              account deletion page
            </Link>
            . You will need to wait for any order in progress to finish.
          </p>
        </Section>

        <Section title="Security">
          <p>
            Information travels over encrypted connections and passwords are never stored in readable
            form. No service can promise perfect security, so please keep your password private.
          </p>
        </Section>

        <Section title="Age">
          <p>ZassFood is for people aged 18 and over, and we do not knowingly collect children&apos;s data.</p>
        </Section>

        <Section title="Changes">
          <p>
            If this policy changes we will update this page and its date. We will tell you in the app
            if a change is significant.
          </p>
        </Section>

        <Section title="Contact us">
          <p>
            For any privacy question, use{" "}
            <Link href="/support" className={linkClass}>
              Help &amp; support
            </Link>{" "}
            or our{" "}
            <Link href="/contact" className={linkClass}>
              contact page
            </Link>
            .
          </p>
        </Section>
      </div>
    </div>
  );
}
