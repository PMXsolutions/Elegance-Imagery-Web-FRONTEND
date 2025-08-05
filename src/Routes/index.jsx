import React from "react";
import AppointmentComp from "../Pages/Admin/Appointment";
import AvailableHoursForm from "../Pages/Admin/Availability";
import Dashboard from "../Pages/Admin/dashboard/index";
import PaymentHistory from "../Pages/Admin/PaymentHistory";
import ServicePrice from "../Pages/Admin/ServicePrice";
import Index from "../Pages/Admin/images";
import Gallery from "../Pages/Admin/images/gallery";

const routes = [
  {
    layout: "/app",
    path: "/dashboard",
    component: <Dashboard />,
  },
  {
    layout: "/app",
    path: "/availability",
    component: <AvailableHoursForm />,
  },
  {
    layout: "/app",
    path: "/front/images",
    component: <Index />,
  },
  {
    layout: "/app",
    path: "/gallery/images",
    component: <Gallery />,
  },
  {
    layout: "/app",
    path: "/price",
    component: <ServicePrice />,
  },
  {
    layout: "/app",
    path: "/appointment",
    component: <AppointmentComp />,
  },
  {
    layout: "/app",
    path: "/payment",
    component: <PaymentHistory />,
  },
];

export default routes;
