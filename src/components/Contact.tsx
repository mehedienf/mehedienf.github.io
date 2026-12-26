import { portfolioData } from "../data/portfolio";

const { email, ...links } = portfolioData.contact;
const socials = [
  { label: "GitHub", icon: "bi-github", href: links.github },
  { label: "LinkedIn", icon: "bi-linkedin", href: links.linkedin },
  { label: "WhatsApp", icon: "bi-whatsapp", href: links.whatsapp },
  { label: "Facebook", icon: "bi-facebook", href: links.facebook },
].filter((s) => s.href && s.href !== "#");

export default function Contact() {
  return (
    <section id="contact" className="sec sec-navy">
      <div className="wrap contact-grid">
        <div>
          <h2>Get in touch</h2>
          <p>
            Have an exciting project, freelance opportunity, or just want to say
            hi? I am always excited to discuss new opportunities and creative
            ideas.
          </p>
          <a className="contact-mail" href={`mailto:${email}`}>
            {email}
          </a>
        </div>
        <ul className="contact-links">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                <i className={`bi ${s.icon}`} aria-hidden="true"></i>
                {s.label}
                <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
