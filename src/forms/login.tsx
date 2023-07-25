import Layout from "./layout";
import { InputComponent } from "../components/Tags/input";
import { ButtonComponent } from "../components/Tags/button";

import { useState, useEffect, useContext } from "react";

import { values } from "../types";

import { RegisterValues } from "../data";
import { useNavigate } from "react-router";
import { NavLink } from "react-router-dom";
import { ResponseBody, loginHandler } from "../api/handlers";
import axios, { AxiosError, AxiosResponse } from "axios";
import { Context } from "../context/UserDetails";

const Login = (): JSX.Element => {
  const [values, setValues] = useState<values>(RegisterValues);
  const contextValue = useContext(Context);
  const { user, setUser } = contextValue;
  
  
  const navigate = useNavigate();
  // useEffect(()=>{
  //   console.log(values);
    
  // })
  return (
    <Layout
      title="Welcome back !"
      text="Please enter your usernama and password"
    >
      <div className="">
        <InputComponent
          _style="  border-[1px] rounded-md  shadow-none p-3 border-[#C2C2C2]"
          values={values}
          setValues={setValues}
          name="email"
          label="Email"
          type="email"
          placeholder="gjc@gmail.com"
        />

        <InputComponent
          _style="  border-[1px] rounded-md  shadow-none p-3 border-[#C2C2C2]"
          values={values}
          setValues={setValues}
          name="password"
          label="Password"
          type="password"
          placeholder="*******"
        />
        <div className="flex justify-end">
          <NavLink className="text-red-700 self-end text-end " to="/reset">
            Forgotten Password?
          </NavLink>
        </div>
        <div className="my-5 gap-5 flex flex-col">
          <ButtonComponent
            clickHandler={async () => {
              try {
                console.log('loading');
                
                const response : ResponseBody = await loginHandler(values.email, values.password);
                if(response.status == 201){
                  localStorage.setItem('user', JSON.stringify(response?.data));
                  setUser(response?.data);
                  console.log(response);
                }
                
              } catch (error) {
                console.log(error);
                
              }
            }}
            _style="py-4 my-2"
            type="dark"
            title="Sign In"
          />
          <ButtonComponent
            clickHandler={() => navigate("/register")}
            _style="py-3 my-2 border-2"
            title="Create Account"
          />
        </div>
      </div>
    </Layout>
  );
};

export default Login;
