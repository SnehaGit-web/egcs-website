import { Helmet } from 'react-helmet-async';

interface Props {
  title?: string;
  description?: string;
}

export const SEO = ({
  title = 'Envision Global Consultancy Services Inc.',
  description = 'International-grade consulting for businesses ready to reach the world. Based in Toronto, Canada.',
}: Props) => (
  <Helmet>
    <title>{title} | EGCS</title>
    <meta name="description" content={description} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://www.egcsgroup.com" />
    <meta name="twitter:card" content="summary_large_image" />
  </Helmet>
);