import React from "react";
import { Routes, Route } from "react-router-dom";
import FallBack from "../Pages/FallBack";
import "rsuite/dist/rsuite.min.css";

// Import other admin routes as needed
const PaymentResponseLayout = () => {
  const PaymentPage = React.lazy(() => import("./response"));
  const CancelPayment = React.lazy(() => import("./cancelPayment"));

  return (
    <div>
      {/* Auth layout components */}
      <React.Suspense fallback={<FallBack />}>
        <Routes>
          <Route path="/success" element={<PaymentPage />} />
          <Route path="/cancel" element={<CancelPayment />} />
        </Routes>
      </React.Suspense>
    </div>
  );
};

export default PaymentResponseLayout;
