import { modalProps } from "../types";

import Layout from '../booking/common/layout'


import { InputComponent, SelectComponent } from "../components/Tags/input";
import { ButtonComponent } from "../components/Tags/button";
import { useState } from "react";
import { useModal } from "../context/modal";

import { WasteComponent } from "../components/wasteComponent";

import { DeleteComponent, DoneComponent } from "../booking/subModal";

import { Context } from "../context/UserDetails";
import {useContext}from 'react'



import { WastesData } from "../data";
import { useNavigate } from "react-router";

type valueProps = {
  [key: string]: string;
};

const BookingDetails: React.FC<modalProps> = ({ open, name, text }): JSX.Element => {
  const { initialState, setModalToggle } = useModal();
  const navigate = useNavigate();


  const [deleteOpen, setDeleteOpen]= useState(false)
  const contextValue = useContext(Context);
  const { user, setUser,selectedItems, items } = contextValue;

  const bookingValues = {
    firstName: "Ajani Ben Dara",
    email: "gjc@gmail.com",
    phone: "08100000001",
    phone2: "08100000001",
    address: "Ikeja",
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.preventDefault();
    setModalToggle(initialState);
  

  };

  const handleDelete = () =>{
    setModalToggle(initialState);
    setDeleteOpen(true)
  }

  const [values, setValues] = useState<valueProps>(bookingValues);
  return (
    <>

    <DeleteComponent open={deleteOpen} setOpen={setDeleteOpen}/>

      <Layout width="min-w-[60vw]" name={name} open={open} text={text}>
        <h2 className="text-primary tracking-wider text-base">
        Booking Details
        </h2>
        <div className="flex justify-between items-center">
              <InputComponent
                name="id"
                values={values}
                setValues={setValues}
                label="Booking ID"
                disabled ={true}
                
              />
              <button onClick={handleDelete} className="bg-red-400 text-white rounded-md px-4 py-2">Cancel Booking</button>

         
              </div>
              <h2 className="text-primary tracking-wider my-4 text-xs font-medium   ">
              Selected pick Up waste Item’s
        </h2>
        <WasteComponent
          items={items}
          _style="grid lg:grid-cols-4 my-2 gap-3 md:grid-cols-3 grid-cols-2"
        />
        <form>
          <section>
            <h2 className="text-xl capitalize text-primary font-gsans-light">
              Basic Information
            </h2>
            <div className="grid md:grid-cols-2 md:gap-10 gap-1">
              <InputComponent
                name="firstName"
                values={values}
                setValues={setValues}
                label="Full Name"
              
              />
              <InputComponent
                name="email"
                type="email"
                values={values}
                setValues={setValues}
              
                label="Email Adress"
              />
            </div>
            <div className="grid md:grid-cols-2 md:gap-10 gap-1">
              <InputComponent
                name="phone"
                values={values}
                setValues={setValues}
                label="Phone Number"
              />
              <InputComponent
                name=" phone2"
                type="number"
                values={values}
                setValues={setValues}
                label="Additional Phone Number"
              
              />
            </div>
            <h3 className="text-primary my-3 font-semibold text-sm">
              This number will be used for verification
            </h3>
          </section>
          <section>
            <h2 className="text-xl capitalize text-primary font-gsans-light">
              Pick Up details
            </h2>
            <div className="grid md:grid-cols-2 md:gap-10 gap-1">
              <InputComponent
                name="address"
                values={values}
                setValues={setValues}
          
                label="Pick Up Address"
              />
              <InputComponent
                name="email"
                type="email"
                values={values}
                setValues={setValues}
                label="Area"

              />
            </div>
            <div className="grid md:grid-cols-2 md:gap-10 gap-1">
              <InputComponent
                name="date"
                values={values}
                setValues={setValues}
                label="Pick Up Date"

              />
              <InputComponent
                name="time"
                type="number"
                values={values}
                setValues={setValues}

                label="Pick Up Time Range"
                
              />
            </div>
          </section>
          <div className="flex my-3 items-center justify-center">
            <ButtonComponent
              _style="w-48 font-gsans-light"
              type="dark"
              title="Update"
              clickHandler={handleSubmit}
            />
          </div>
        </form>
      </Layout>
    </>
  );
};

export default BookingDetails;