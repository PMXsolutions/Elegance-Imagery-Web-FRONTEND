import { Helmet } from "react-helmet";
import NewHome from "./HomePage/Home";

const HomePage = (props) => {
  return (
    <>
      <Helmet>
        <title>
          Elegance Imagery | Capturing Timeless Moments Through Photography
        </title>
        <meta
          name="description"
          content="Elegance Imagery offers stunning photography services that capture the essence of every moment. Explore our portfolio and discover how we turn memories into art."
        />
        <meta
          name="keywords"
          content="Photography, professional photographers, event photography, wedding photography, portrait photography, photography services"
        />
        <meta
          property="og:title"
          content="Elegance Imagery | Capturing Timeless Moments Through Photography"
        />
        <meta
          property="og:description"
          content="Discover Elegance Imagery's exceptional photography services, from weddings to portraits. Our goal is to create timeless memories that last a lifetime."
        />
        <meta
          property="og:image"
          content="https://www.eleganceimagery.com.au/assets/images/home-page.jpg"
        />
        <meta property="og:url" content="https://www.eleganceimagery.com.au" />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />{" "}
        {/* Directs search engines to index the page */}
        <meta property="og:site_name" content="Elegance Imagery" />{" "}
        {/* Optional: Adds the site name */}
        <meta property="og:locale" content="en_US" />
      </Helmet>

      <NewHome {...props} />
    </>
  );
};

export default HomePage;
