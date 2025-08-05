import React, { useEffect } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Formik, Form } from "formik";
import { m } from "framer-motion";
import * as Yup from "yup";
import { Checkbox, Input } from "../../Components/Form/Form";
import Buttons from "../../Components/Button/Buttons";
import { fadeIn } from "../../Functions/GlobalAnimations";
import SideButtons from "../../Components/SideButtons";
import usePublicHttp from "../../hooks/usePublicHttp";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Spinner from "../../Components/Spinner";

const LoginPage = () => {
  const publicHttp = usePublicHttp();
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.token && user.role === "GlobalAdmin") {
      navigate("/admin/appointment");
    }
  }, [navigate]);

  return (
    <div>
      {/* Header End */}
      <SideButtons animation={false} />

      {/* Section Start */}
      <section className="bg-gray-50 h-[100vh]">
        <m.section
          className="py-[130px] overflow-hidden lg:py-[130px] md:py-[130px] sm:py-[130px]"
          {...fadeIn}
        >
          <Container>
            <Row className="justify-center items-center">
              <Col xl={5} md={6} className="lg:px-[30px] md:px-[30px] ">
                <h6 className="font-serif font-normal text-white text-center">
                  Login
                </h6>
                <div className="p-16 border border-mediumgray lg:mt-[35px] md:p-10 bg-white rounded-lg">
                  <Formik
                    initialValues={{
                      Email: "",
                      Password: "",
                      rememberMe: false,
                    }}
                    validationSchema={Yup.object().shape({
                      Email: Yup.string()
                        .email("Invalid email.")
                        .required("Email is required."),
                      Password: Yup.string()
                        .min(6, "Password must be at least 6 characters.")
                        .required("Password is required."),
                    })}
                    onSubmit={async (values, actions) => {
                      try {
                        const { data } = await publicHttp.post(
                          "/Account/auth_login",
                          values
                        );
                        if (data?.response.status === "Success") {
                          toast.success(data?.response.message);
                          localStorage.setItem(
                            "user",
                            JSON.stringify(data.userProfile)
                          );
                          navigate("/admin/appointment");
                        }
                        actions.resetForm();
                      } catch (error) {
                        toast.error(error.response?.data?.message);
                        toast.error(error.response?.data?.title);
                      }
                      actions.setSubmitting(false);
                    }}
                  >
                    {({ isSubmitting }) => (
                      <Form className="space-y-5">
                        <Input
                          name="Email"
                          type="email"
                          label="Email"
                          className="py-[13px] px-[15px] w-full border-[1px] border-solid border-[#dfdfdf] text-md leading-[initial]"
                          placeholder="Enter your email"
                        />
                        <Input
                          name="Password"
                          type="password"
                          label="Password"
                          className="py-[13px] px-[15px] w-full border-[1px] border-solid border-[#dfdfdf] text-md leading-[initial]"
                          placeholder="Enter your password"
                        />
                        <Checkbox
                          type="checkbox"
                          name="rememberMe"
                          className="inline-block"
                          labelClass="flex items-center mb-[25px]"
                        >
                          <span className="ml-[10px] text-base">
                            Remember me
                          </span>
                        </Checkbox>

                        <Buttons
                          ariaLabel="submit"
                          type="submit"
                          disabled={isSubmitting}
                          className="btn-fill btn-fancy w-full font-medium font-serif rounded-none uppercase md:mb-[15px] sm:mb-0
                          transition duration-300 
transform active:scale-95 ease-in-out"
                          themeColor="#232323"
                          color="#fff"
                          size="md"
                          title={isSubmitting ? <Spinner /> : "Login"}
                        />
                      </Form>
                    )}
                  </Formik>
                </div>
              </Col>
            </Row>
          </Container>
        </m.section>
        <br />
        <br />
      </section>
      {/* Section End */}
    </div>
  );
};

export default LoginPage;
