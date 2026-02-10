const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="text-sm font-medium">[YourName]</p>
          <p className="text-xs text-muted-foreground mt-1">
            Building AI-first products.
          </p>
        </div>
        <div className="flex items-center gap-6">
          {["LinkedIn", "GitHub", "Twitter"].map((social) => (
            <a
              key={social}
              href="#"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 link-underline"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
