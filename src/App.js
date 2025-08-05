import React, { Suspense, useEffect, useState, lazy } from "react";

// Libraries
import { Routes, Route, useLocation } from "react-router-dom";
import retina from "retinajs";
import { AnimatePresence } from "framer-motion";

// Context
import GlobalContext from "./Context/Context";

// Components
import ScrollToTopButton from "./Components/ScrollToTop";
import BookNowButton from "./Components/BookNow";
import FallBack from "./Pages/FallBack";

// Home
const HomePage = lazy(() => import("./Pages/Photography/HomePage"));
const OpenStyle = lazy(() =>
  import("./Pages/Photography/BoothOptions/OpenStyle")
);
const OurServicesComp = lazy(() => import("./Pages/Photography/Ourservices"));
const VideoBooth = lazy(() =>
  import("./Pages/Photography/BoothOptions/VideoBooth")
);
const AboutComp = lazy(() => import("./Pages/Photography/About"));
const LoginPage = lazy(() => import("./Pages/Photography/Login"));
const NotFoundPa = lazy(() => import("./Pages/Photography/404"));
const Details = lazy(() => import("./Pages/Photography/Details"));
const GalleryPage = lazy(() => import("./Pages/Photography/Gallery"));
const BookingComponent = lazy(() => import("./Pages/Photography/Time"));
const AdminLayout = lazy(() => import("./Pages/Admin/adminLayout"));
const PaymentResponseLayout = lazy(() => import("./PaymentResponse"));

const PhotographyPage = lazy(() => import("./Pages/Photography/Photography"));

const NotFoundPage = lazy(() => import("./Pages/404"));
const MaintenancePage = lazy(() =>
  import("./Pages/AdditionalPages/MaintenancePage")
);
const ComingSoonPage = lazy(() =>
  import("./Pages/AdditionalPages/ComingSoonPage")
);
const ComingSoonV2Page = lazy(() =>
  import("./Pages/AdditionalPages/ComingSoonV2Page")
);
const FaqSPage = lazy(() => import("./Pages/AdditionalPages/FaqSPage"));
const SearchResultPage = lazy(() =>
  import("./Pages/AdditionalPages/SearchResultPage")
);

const Privacy = lazy(() => import("./Pages/Privacy"));

function App() {
  const [headerHeight, setHeaderHeight] = useState(0);
  const [footerHeight, setFooterHeight] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customModal, setCustomModal] = useState({
    el: null,
    isOpen: false,
  });
  const location = useLocation();

  // RetinaJS
  useEffect(() => {
    window.addEventListener("load", retina(document.querySelectorAll("img")));
  }, []);

  useEffect(() => {
    setTimeout(() => {
      import("./Functions/Utilities").then((module) => {
        module.SetHeaderMenuPos();
        module.setDocumentFullHeight();
      });
    }, 1000);
  }, [location]);

  useEffect(() => {
    if (isModalOpen === true) {
      document.querySelector("body").classList.add("overflow-hidden");
    } else {
      document.querySelector("body").classList.remove("overflow-hidden");
    }
  }, [isModalOpen]);

  // Get the current location and set the window to top
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
    setFooterHeight(0);
    setCustomModal({
      ...customModal,
      el: null,
      isOpen: false,
    });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  return (
    <GlobalContext.Provider
      value={{
        headerHeight,
        setHeaderHeight,
        footerHeight,
        setFooterHeight,
        isModalOpen,
        setIsModalOpen,
        customModal,
        setCustomModal,
      }}
    >
      <div className="App" style={{ "--header-height": `${headerHeight}px` }}>
        {
          <main style={{ marginTop: headerHeight, marginBottom: footerHeight }}>
            <ScrollToTopButton />
            <BookNowButton />
            <AnimatePresence mode="wait">
              <Suspense fallback={<FallBack />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/openstyle" element={<OpenStyle />} />
                  <Route path="/video-booth" element={<VideoBooth />} />
                  <Route path="/our-services" element={<OurServicesComp />} />
                  <Route path="/about-us" element={<AboutComp />} />
                  <Route path="/admin/*" element={<AdminLayout />} />
                  <Route
                    path="/payment-response/*"
                    element={<PaymentResponseLayout />}
                  />
                  <Route path="/home-gallery" element={<GalleryPage />} />

                  {/* Home Specialized */}

                  <Route
                    path="/home-photography"
                    element={
                      <PhotographyPage style={{ "--base-color": "#c7da26" }} />
                    }
                  />

                  <Route path="/home-booking" element={<BookingComponent />} />
                  <Route path="/home-details" element={<Details />} />
                  <Route path="/admin" element={<LoginPage />} />

                  <Route
                    path="/page/error-404"
                    element={
                      <NotFoundPage style={{ "--base-color": "#0038e3" }} />
                    }
                  />
                  <Route
                    path="/page/maintenance"
                    element={<MaintenancePage />}
                  />
                  <Route
                    path="/page/coming-soon"
                    element={<ComingSoonPage />}
                  />
                  <Route
                    path="/page/coming-soon-V2"
                    element={<ComingSoonV2Page />}
                  />
                  <Route
                    path="/page/faq-s"
                    element={<FaqSPage style={{ "--base-color": "#0038e3" }} />}
                  />
                  <Route
                    path="/page/search-result"
                    element={
                      <SearchResultPage style={{ "--base-color": "#0038e3" }} />
                    }
                  />
                  <Route path="*" element={<NotFoundPa />} />
                  <Route
                    path="/privacy"
                    element={<Privacy style={{ "--base-color": "#0038e3" }} />}
                  />
                </Routes>
              </Suspense>
            </AnimatePresence>
          </main>
        }
      </div>
    </GlobalContext.Provider>
  );
}

export default App;
