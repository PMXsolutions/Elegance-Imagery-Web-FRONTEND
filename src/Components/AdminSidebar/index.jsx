import React, { useEffect, useRef } from "react";
import {
  MdCalendarMonth,
  MdOutlineEventAvailable,
  MdOutlinePriceChange,
  MdCreditCard,
  MdCamera,
} from "react-icons/md";
import { Link } from "react-router-dom";
import AdminLink from "../Link/AdminLink";
import logo from "../../Assets/img/bg/e.jpg";
import SidebarLinkGroup from "./SidebarLinkGroup";
import MainLink from "./MainLink";
import SubLink from "./SubLink";

const AdminSidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const trigger = useRef(null);
  const sidebar = useRef(null);

  // close on click outside
  useEffect(() => {
    const clickHandler = ({ target }) => {
      if (!sidebar.current || !trigger.current) return;
      if (
        !sidebarOpen ||
        sidebar.current.contains(target) ||
        trigger.current.contains(target)
      )
        return;
      setSidebarOpen(false);
    };
    document.addEventListener("click", clickHandler);
    return () => document.removeEventListener("click", clickHandler);
  });

  // close if the esc key is pressed
  useEffect(() => {
    const keyHandler = ({ keyCode }) => {
      if (!sidebarOpen || keyCode !== 27) return;
      setSidebarOpen(false);
    };
    document.addEventListener("keydown", keyHandler);
    return () => document.removeEventListener("keydown", keyHandler);
  });

  return (
    <>
      <aside
        ref={sidebar}
        className={`md:absolute left-0 top-0 !z-50 md:py-10
                md:!z-50 lg:!z-50 xl:!z-50  flex h-screen w-64 flex-col overflow-y-hidden bg-white text-black 
                shadow-md duration-300 ease-linear dark:bg-slate-900 xl:static xl:translate-x-0
                no-underline hover:no-underline ${
                  sidebarOpen ? "flex" : "md:hidden "
                }`}
      >
        {/* <!-- SIDEBAR HEADER --> */}
        <div className="items-center justify-between gap-2 hidden px-6  py-5 xl:py-6">
          <button
            ref={trigger}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-controls="sidebar"
            aria-expanded={sidebarOpen}
            className="block xl:hidden"
          >
            {sidebarOpen ? (
              <XIcon className="w-5 h-5" />
            ) : (
              <svg
                className="fill-black"
                width="20"
                height="18"
                viewBox="0 0 20 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19 8.175H2.98748L9.36248 1.6875C9.69998 1.35 9.69998 0.825 9.36248 0.4875C9.02498 0.15 8.49998 0.15 8.16248 0.4875L0.399976 8.3625C0.0624756 8.7 0.0624756 9.225 0.399976 9.5625L8.16248 17.4375C8.31248 17.5875 8.53748 17.7 8.76248 17.7C8.98748 17.7 9.17498 17.625 9.36248 17.475C9.69998 17.1375 9.69998 16.6125 9.36248 16.275L3.02498 9.8625H19C19.45 9.8625 19.825 9.4875 19.825 9.0375C19.825 8.55 19.45 8.175 19 8.175Z"
                  fill=""
                />
              </svg>
            )}
          </button>
        </div>

        {/* <!-- SIDEBAR HEADER --> */}

        <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
          {/* <!-- Sidebar Menu --> */}
          <nav>
            <div className="px-4 mt-4 h-16">
              <Link href={"/admin/appointment"}>
                <img
                  src={`${logo}`}
                  alt=""
                  // className="w-[50%] rounded-full mt-4"
                  className="w-32"
                />
              </Link>
            </div>
            {/* <!-- Menu Group --> */}
            <div>
              ``
              <ul className="mb-6 flex space-y-2 flex-col mt-10 text-white">
                {/* <!-- Menu Item Dashboard --> */}
                {/* <AdminLink
                  icon={<MdDashboard className="text-xl" />}
                  pathName="dashboard"
                  setSidebarOpen={setSidebarOpen}
                  title="Dashboard"
                  url="/admin/dashboard"
                /> */}

                {/* <SidebarLinkGroup>
                  {(handleClick, subOpen) => (
                    <>
                      <MainLink
                        icon={<MdPerson className="text-xl" />}
                        title="Doctors"
                        url="/admin/doctors"
                        pathName="doctors"
                        setSidebarOpen={setSidebarOpen}
                        subOpen={subOpen}
                        handleClick={handleClick}
                      />
                      <span
                        className={`translate transform overflow-hidden ${
                          !subOpen && "hidden"
                        }`}
                      >
                        <ul className=" flex flex-col pl-6 mt-1 border shadow-inner">
                          <SubLink
                            link="/admin/doctors/pending_approval"
                            title="Pending Approval"
                          />
                        </ul>
                      </span>
                    </>
                  )}
                </SidebarLinkGroup> */}

                <AdminLink
                  icon={<MdCalendarMonth className="text-xl" />}
                  pathName="appointment"
                  setSidebarOpen={setSidebarOpen}
                  title="Appointment"
                  url="/admin/appointment"
                />

                <AdminLink
                  icon={<MdOutlineEventAvailable className="text-xl" />}
                  pathName="availability"
                  setSidebarOpen={setSidebarOpen}
                  title="Availability"
                  url="/admin/availability"
                />

                <SidebarLinkGroup>
                  {(handleClick, subOpen) => (
                    <>
                      <MainLink
                        icon={<MdCamera className="text-xl" />}
                        title="Upload Images"
                        url="/admin/front/images"
                        pathName="images"
                        setSidebarOpen={setSidebarOpen}
                        subOpen={subOpen}
                        handleClick={handleClick}
                      />
                      <span
                        className={`translate transform overflow-hidden ${
                          !subOpen && "hidden"
                        }`}
                      >
                        <ul className=" flex flex-col pl-6 mt-1 border shadow-inner">
                          <SubLink
                            link="/admin/front/images"
                            title="Front Images"
                          />
                          <SubLink
                            link="/admin/gallery/images"
                            title="Gallery Images"
                          />
                          {/* <SubLink
                            link="/admin/doctors/verified_doctors"
                            title="Verified"
                          /> */}
                        </ul>
                      </span>
                    </>
                  )}
                </SidebarLinkGroup>

                {/* <AdminLink
                  icon={<MdCamera className="text-xl" />}
                  pathName="images"
                  setSidebarOpen={setSidebarOpen}
                  title="Upload Images"
                  url="/admin/images"
                /> */}
                <AdminLink
                  icon={<MdOutlinePriceChange className="text-xl" />}
                  pathName="price"
                  setSidebarOpen={setSidebarOpen}
                  title="Service Price"
                  url="/admin/price"
                />
                <AdminLink
                  icon={<MdCreditCard className="text-xl" />}
                  pathName="payment"
                  setSidebarOpen={setSidebarOpen}
                  title="Payment"
                  url="/admin/payment"
                />
              </ul>
            </div>

            {/* <!-- Others Group --> */}
            <div>
              <ul className="mb-6 flex flex-col gap-1.5"></ul>
            </div>
          </nav>
          {/* <!-- Sidebar Menu --> */}
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
function XIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
