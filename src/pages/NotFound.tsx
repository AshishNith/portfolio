import { Link } from "react-router-dom";
import Page from "@/components/Page";

const NotFound = () => (
  <Page>
    <h1 className="display max-w-[12ch]">This page has blown away.</h1>
    <p className="lede mt-8 text-muted-foreground">The link may be old or mistyped.</p>
    <Link to="/" className="btn mt-10">
      Go to the homepage
    </Link>
  </Page>
);

export default NotFound;
