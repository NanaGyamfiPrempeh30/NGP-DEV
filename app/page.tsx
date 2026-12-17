import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BankFlowDiagram } from "@/components/BankFlowDiagram";
import { IonosDiagram } from "@/components/IonosDiagram";
import { ProjectCard } from "@/components/ProjectCard";
import { Testimonials } from "@/components/Testimonials";
import { SocialRow } from "@/components/SocialRow";
import { headline } from "@/content/experience";
import { cvPdf, location, proofStrip, roleLine, tagline } from "@/content/home";
import { getArticles, getJobs, getTestimonials } from "@/lib/content";
import { formatDate, formatRange } from "@/lib/dates";
import { heroPhoto } from "@/lib/hero";
import { jsonLdScript, personJsonLd } from "@/lib/jsonld";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const typeLabel = { "full-time": "Full-time", "part-time": "Part-time", contract: "Contract" } as const;

export default async function Home() {
  const projects = getProjects();
  const slugs = new Set(projects.map((p) => p.slug));
  const proof = proofStrip.filter((item) => slugs.has(item.project));
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const articles = (await getArticles()).slice(0, 3);
  const jobs = getJobs();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(personJsonLd()) }} />
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-text">
          <p className="eyebrow" style={{ "--i": 0 } as React.CSSProperties}>
            {roleLine}
            <br />
            {location}
          </p>
          <h1 style={{ "--i": 1 } as React.CSSProperties}>Yaw Nana Gyamfi Prempeh</h1>
          <p className="lede" style={{ "--i": 2 } as React.CSSProperties}>
            {headline}
          </p>
          <p className="tagline" style={{ "--i": 3 } as React.CSSProperties}>
            {tagline}
          </p>
          <div className="actions" style={{ "--i": 4 } as React.CSSProperties}>
            <Link className="btn primary" href="/projects">
              View projects
            </Link>
            <a className="btn" href={cvPdf}>
              Download CV
            </a>
          </div>
          <div style={{ "--i": 5 } as React.CSSProperties}>
            <SocialRow label="Profiles" />
          </div>
        </div>
        {/* Photo slot. Falls back to a monogram tile if the photo file is missing. */}
        {heroPhoto ? (
          <div className="portrait-wrap" style={{ "--i": 3 } as React.CSSProperties}>
          <div className="portrait photo">
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              width={heroPhoto.width}
              height={heroPhoto.height}
              sizes="(min-width: 60rem) 400px, 260px"
              priority
              fetchPriority="high"
            />
          </div>
          {/* From 1024px: a tilted card on the photo's corner that leads to a case study.
              The bank portal when it is published, otherwise the IONOS cluster. */}
          {slugs.has("rural-bank-staff-portal") ? (
            <Link className="hero-card" href="/projects/rural-bank-staff-portal">
              <BankFlowDiagram />
              <span>Case study</span>
              <span className="sr-only">: Abokobi Rural Bank staff portal</span>
            </Link>
          ) : slugs.has("eu-health-kubernetes-ionos") ? (
            <Link className="hero-card" href="/projects/eu-health-kubernetes-ionos">
              <IonosDiagram thumbnail />
              <span>Case study</span>
              <span className="sr-only">: Kubernetes on IONOS for an EU public-health agency</span>
            </Link>
          ) : null}
          </div>
        ) : (
          <div className="portrait" role="img" aria-label="Monogram: NGP" style={{ "--i": 3 } as React.CSSProperties}>
            <span aria-hidden="true">NGP</span>
            <small aria-hidden="true">{location}</small>
          </div>
        )}
      </section>

      {proof.length > 0 ? (
        <section aria-labelledby="proof-title">
          <h2 id="proof-title">Check these first</h2>
          <ul role="list" className="bento">
            {proof.map((item) => (
              <li key={item.label} className={`tile ${item.size}`} data-reveal>
                {/* No aria-label, so the link's name is its visible text (WCAG 2.5.3). The animated digits are
                    hidden from screen readers; the sr-only copy gives them the final figure instead. */}
                <a href={item.url}>
                  <span className="label">
                    {item.label}
                    <span className="sr-only">
                      {" "}
                      {item.count}
                      {item.suffix ?? ""}{" "}
                    </span>
                  </span>
                  <span className="figure" aria-hidden="true">
                    <span data-count={item.count}>{item.count}</span>
                    {item.suffix ? <small>{item.suffix}</small> : null}
                  </span>
                  <span className="what">{item.what}</span>
                  <span className="see">{item.internal ? "Private work: see why" : "See proof"}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {featured.length > 0 ? (
        <section aria-labelledby="featured-title">
          <h2 id="featured-title">Featured projects</h2>
          <ul role="list" className="cards featured">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </ul>
          <p className="more">
            <Link href="/projects">See all projects</Link>
          </p>
        </section>
      ) : null}

      <Testimonials items={getTestimonials()} />

      <section aria-labelledby="jobs-title">
        <h2 id="jobs-title">Experience</h2>
        <ol role="list" className="timeline" data-reveal>
          {jobs.map((job) => (
            <li key={`${job.company}-${job.start}`}>
              <p className="label">{formatRange(job.start, job.end)}</p>
              <h3>{job.title}</h3>
              <p className="meta">
                {[job.company, job.country, job.type ? typeLabel[job.type] : null].filter(Boolean).join(", ")}
              </p>
            </li>
          ))}
        </ol>
        <p className="more">
          <Link href="/experience">See the full experience, with proof for each claim</Link>
        </p>
      </section>

      <section aria-labelledby="writing-title">
        <h2 id="writing-title">Latest writing</h2>
        <ul role="list" className="cards writing">
          {articles.map((article) => (
            <li key={article.url} className="card-slot" data-reveal>
              <article className="card">
                <p className="label">{formatDate(article.date)}</p>
                <h3>
                  <a className="card-link" href={article.url}>
                    {article.title}
                  </a>
                </h3>
                <div className="card-foot">
                  <span className="go" aria-hidden="true">
                    Read on Medium
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <p className="more">
          <Link href="/writing">See all articles</Link>
        </p>
      </section>
    </>
  );
}
