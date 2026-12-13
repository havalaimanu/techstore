import { Helmet } from "react-helmet-async";

function SEO({ title, description }) {
  const canonicalUrl =
    `${window.location.origin}${window.location.pathname}`;

  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />

      <link rel="canonical" href={canonicalUrl} />
    </Helmet>
  );
}

export default SEO;


//window.location.origin gets your website's domain.
//window.location.pathname gets the current page path.
