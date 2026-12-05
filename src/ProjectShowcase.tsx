function UplinkedPreview() {
  return (
    <a
      className="uplinked-showcase"
      href="/projects/uplinked/showcase.jpeg"
      target="_blank"
      rel="noreferrer"
      aria-label="Open full Uplinked showcase image"
    >
      <img
        src="/projects/uplinked/showcase.jpeg"
        alt="Uplinked creator profiles displayed across a collection of phone mockups"
        loading="lazy"
        width="1536"
        height="864"
      />
      <span className="uplinked-image-caption">
        Uplinked · Creator profiles <span aria-hidden="true">↗</span>
      </span>
    </a>
  );
}
function BrewPreview() {
  return (
    <div className="project-preview brew-screenshots">
      <div className="brew-image-stack">
        <a
          className="brew-shot brew-shot-dashboard"
          href="/projects/brewos/dashboard.png"
          target="_blank"
          rel="noreferrer"
          aria-label="Open full BrewOS brewery dashboard screenshot"
        >
          <img
            src="/projects/brewos/dashboard.png"
            alt="BrewOS brewery dashboard with batches, production volumes, devices and recent brewing activity"
            loading="lazy"
            width="1909"
            height="921"
          />
        </a>
        <a
          className="brew-shot brew-shot-chart"
          href="/projects/brewos/fermentation.png"
          target="_blank"
          rel="noreferrer"
          aria-label="Open full BrewOS fermentation chart screenshot"
        >
          <img
            src="/projects/brewos/fermentation.png"
            alt="BrewOS fermentation chart tracking specific gravity, temperature and ABV over time"
            loading="lazy"
            width="1407"
            height="830"
          />
        </a>
      </div>
      <span className="preview-label">BrewOS · Production & fermentation</span>
    </div>
  );
}
export default function ProjectShowcase() {
  return (
    <section id="projects" className="border-b border-[#c6d2e0] bg-[#eef2f6]">
      <div className="mx-auto w-full max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Selected projects</p>
            <h2 className="mt-3 font-serif text-3xl text-[#14345a] sm:text-4xl">
              Products by Maestral.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#4d6076]">
            A portfolio of digital products and connected systems, developed by
            Maestral Technologies.
          </p>
        </div>
        <article
          id="project-wedding"
          className="featured-project project-card mt-10"
        >
          <div className="loverisse-preview">
            <img
              src="/projects/loverisse/chateau-and-rsvp.webp"
              alt="Loverisse Château invitation for Maya and Leo beside the RSVP demo dashboard"
              width="1200"
              height="960"
              loading="lazy"
            />
          </div>
          <div className="featured-copy">
            <div className="project-index">
              <span>01 / A LITTLE CELEBRATION</span>
              <span>IN DEVELOPMENT</span>
            </div>
            <p className="section-kicker mt-8">Wedding platform</p>
            <h3 className="mt-3 font-serif text-4xl text-[#14345a]">
              Loverisse
            </h3>
            <p className="mt-5 text-[15px] leading-8 text-[#4b5f76]">
              Create a digital wedding invitation and matching website, share
              event details, and manage your guest list and RSVPs in one place.
            </p>
            <ul className="feature-list">
              <li>Digital invitations & wedding websites</li>
              <li>Guest lists & RSVP workflows</li>
              <li>Event information in one place</li>
            </ul>
            <div className="project-tags">
              <span>Web platform</span>
              <span>Planning</span>
              <span>Guest experience</span>
            </div>
          </div>
        </article>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <article id="project-uplinked" className="project-card">
            <UplinkedPreview />
            <div className="p-6 sm:p-8">
              <div className="project-index">
                <span>02 / A PLACE TO SHARE</span>
              </div>
              <h3 className="mt-3 font-serif text-3xl text-[#14345a]">
                Uplinked
              </h3>
              <p className="mt-4 text-[15px] leading-8 text-[#4b5f76]">
                A home for a creator’s links, content, and audience, with a
                product direction spanning publishing, memberships, and profile
                analytics.
              </p>
              <div className="project-tags">
                <span>Creator tools</span>
                <span>Publishing</span>
                <span>Analytics</span>
              </div>
            </div>
          </article>
          <article id="project-brewos" className="project-card">
            <BrewPreview />
            <div className="p-6 sm:p-8">
              <div className="project-index">
                <span>03 / SOMETHING BREWING</span>
              </div>
              <h3 className="mt-3 font-serif text-3xl text-[#14345a]">
                BrewOS
              </h3>
              <p className="mt-4 text-[15px] leading-8 text-[#4b5f76]">
                Brewery management software bringing production workflows, batch
                tracking, and live fermentation monitoring into one operational
                workspace. RAPT Pill integration connects fermentation telemetry
                with the batch it belongs to.
              </p>
              <div className="project-tags">
                <span>Brewery management</span>
                <span>Batch tracking</span>
                <span>RAPT Pill</span>
                <span>Live fermentation</span>
              </div>
            </div>
          </article>
          <article id="project-wearable" className="project-card md:col-span-2">
            <img
              className="wearable-preview"
              src="/projects/wearable/industrial-sunset.webp"
              alt="Woven wearable band beside the iOS app’s sleep, recovery, and strain scores in the Industrial Sunset palette"
              width="1440"
              height="720"
              loading="lazy"
            />
            <div className="p-6 sm:p-8">
              <div className="project-index">
                <span>04 / EVERYDAY SIGNALS</span>
              </div>
              <h3 className="mt-3 font-serif text-3xl text-[#14345a]">
                Industrial Wearable Platform
              </h3>
              <p className="mt-4 text-[15px] leading-8 text-[#4b5f76]">
                A wearable and companion iOS app that bring sleep, recovery, and
                strain into a daily overview so you can see how training and
                rest shape your trends.
              </p>
              <div className="project-tags">
                <span>Sleep</span>
                <span>Recovery</span>
                <span>Strain</span>
              </div>
            </div>
          </article>
        </div>
        <p className="mt-5 text-xs leading-6 text-[#52657a]">
          Loverisse and wearable previews show sample data.
        </p>
      </div>
    </section>
  );
}
