
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        <p>
          © {new Date().getFullYear()} Study Hub.
          All rights reserved.
        </p>

        <a href="mailto:myworld.intj@gmail.com">
          Ask help at myworld.intj@gmail.com
        </a>

      </div>
    </footer>
  );
}
