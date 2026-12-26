import { portfolioData } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          &copy; {new Date().getFullYear()} {portfolioData.hero.name}. All rights
          reserved.
        </p>
        <a href="#home">Back to top</a>
      </div>
    </footer>
  );
}
