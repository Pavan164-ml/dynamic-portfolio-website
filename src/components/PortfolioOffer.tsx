import "./styles/PortfolioOffer.css";

const inquiryMessage =
  "Hi Pavan! I came across your portfolio website and I'm interested in getting one built for myself. Can we discuss my idea?";

const PortfolioOffer = () => {
  const whatsappUrl = `https://wa.me/919035526622?text=${encodeURIComponent(inquiryMessage)}`;

  return (
    <section className="portfolio-offer" aria-labelledby="portfolio-offer-title">
      <div className="portfolio-offer-topline">
        <p>A little side quest</p>
        <span>Open for projects</span>
      </div>
      <h2 id="portfolio-offer-title">
        Like this website?{" "}
        <span>I can build yours too.</span>
      </h2>
      <p className="portfolio-offer-description">
        Need a portfolio that feels like you? I can help turn your ideas into a
        polished, personalised website with creative design, thoughtful details
        and AI-assisted workflows. You bring the ideas; I'll bring them to life.
      </p>
      <p className="portfolio-offer-promise">
        No big-agency price tag. Just a website that feels like you.
      </p>
      <div className="portfolio-offer-actions">
        <a
          className="portfolio-offer-primary"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Let’s build yours <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
};

export default PortfolioOffer;
