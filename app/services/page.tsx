import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import {
  JsonLd,
  breadcrumbJsonLd,
  webPageJsonLd,
} from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteName } from "@/lib/site";
import { services } from "@/lib/services";

const title = "IT Services";
const description =
  "Explore ConOps Tech services: website development, web apps, custom IT products, cloud, automation, IT strategy, ERP, support, and AI.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <SiteShell>
      <JsonLd
        data={webPageJsonLd({
          path: "/services",
          name: `${title} | ${siteName}`,
          description,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <p className="text-sm font-medium text-accent">
            Our services
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Complete IT solutions for ambitious teams
          </h1>
          <p className="text-lg leading-relaxed text-slate-600">
            From website creation and web application development to custom IT
            products, cloud platforms, automation, ERP, support, and AI,{" "}
            {siteName} delivers services designed for measurable outcomes—not
            one-off projects that fade after launch.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.slug}
              className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-accent/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-[#f5f7fa] text-2xl">
                {service.icon}
              </div>
              <h2 className="text-xl font-semibold text-slate-900">
                <Link
                  href={`/services/${service.slug}`}
                  className="transition hover:text-accent"
                >
                  {service.title}
                </Link>
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {service.shortDescription}
              </p>
              <p className="text-sm leading-relaxed text-slate-500 line-clamp-4">
                {service.description}
              </p>
              <Link
                href={`/services/${service.slug}`}
                className="mt-auto text-sm font-medium text-accent hover:underline"
              >
                View {service.title} →
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-slate-200 bg-white p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Not sure where to start?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Tell us about your stack, constraints, and goals. We will recommend
            a practical first step—strategy, delivery, or support.
          </p>
          <Link
            href="/contact"
            className="btn-primary mt-8 px-8 py-4 text-base"
          >
            Contact us
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
