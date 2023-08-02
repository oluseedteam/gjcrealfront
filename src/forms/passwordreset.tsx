import { PropsWithChildren, useState } from "react";
import Layout from "./layout";

import { ButtonComponent } from "../components/Tags/button";

import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import "swiper/css";
import ResetPassword from "./resetPassword";
import RequestTokenComponent from "./requestToken";
import { InputComponent } from "../components/Tags/input";
import { NavLink, useNavigate } from "react-router-dom";
import {useEffect} from 'react'
import { getUser } from "../context/UserDetails";
import { ButtonType } from "../data";
const PasswordReset = (): JSX.Element => {
  const [loggedIn, setLoggedIn] = useState<Boolean>(getUser().loggedIn || false);
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const navigate = useNavigate();
  useEffect(()=>{
    if (loggedIn) {
      navigate('/dashboard');
    }
  },[])
  const [heading, setHeading] = useState({
    title: "Forgot Password",
    text: "Enter the email you used to register on the system",
    subTitile: "",
  });

  const SwiperNextButton = ({ children }: PropsWithChildren) => {
    const swiper = useSwiper();

    const RequestToken = () => {
      setHeading({ ...heading, subTitile: "Create Passowrd" });
      swiper.slideNext();
    };

    return (
      <ButtonComponent
        clickHandler={RequestToken}
        _style="py-4"
        type="dark"
        title="Reset Password"
      />
    );
  };

  const SwiperPrevButton = ({ children }: PropsWithChildren) => {
    const swiper = useSwiper();

    const BackToToken = () => {
      setHeading({ ...heading, subTitile: "Create Password" });
      swiper.slidePrev();
    };

    return (
      <ButtonComponent clickHandler={BackToToken} _style="py-4" title="Back" />
    );
  };

  const swiperProps = {
    autoHeight: false,
    allowTouchMove: false,
    slidesPerView: 1,
    spaceBetween: 20,
  };

  return (
    <>
      {!loggedIn && <Layout
        subTitle={heading.subTitile}
        title={heading.title}
        text={heading.text}
      >
        <Swiper className="max-w-[95vw] md:max-w-[35vw]" {...swiperProps}>
          <SwiperSlide>
            <div className="">
                <div className="flex my-3 flex-col">
                    <label className="pb-3 text-sm" htmlFor="password">
                        Create Password
                    </label>
                    <input
                        className={`  border-[1px] rounded-md  shadow-none p-3 border-[#C2C2C2] text-sm outline-none p-2 shadow-md`}
                        type='password'
                        value={password}
                        onChange={(e)=>setPassword(e.currentTarget.value)}
                    />
                </div>
                <div className="flex my-3 flex-col">
                    <label className="pb-3 text-sm" htmlFor="password">
                        Confirm Password
                    </label>
                    <input
                        className={`  border-[1px] rounded-md  shadow-none p-3 border-[#C2C2C2] text-sm outline-none p-2 shadow-md`}
                        type='password'
                        value={confirmPassword}
                        onChange={(e)=>setConfirmPassword(e.currentTarget.value)}
                    />
                </div>
                <div className="my-5 gap-5 flex flex-col">
                    <button
                    className={`${ButtonType['dark']} font-light text-base text-light font-gsans-light px-5 py-2 rounded-md py-4`}
                    >
                    Create Password
                    </button>
                </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </Layout>}
    </>
  );
};

export default PasswordReset;
