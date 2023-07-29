import { modalProps } from "../types";
import Layout from "./common/layout";

import { InputComponent, SelectComponent } from "../components/Tags/input";
import { ButtonComponent } from "../components/Tags/button";
import { useState, useContext } from "react";
import { useModal } from "../context/modal";

import { WasteComponent } from "../components/wasteComponent";

import { DoneComponent } from "./subModal";

import { WastesData } from "../data";
import { useNavigate } from "react-router";
import { Context } from "../context/UserDetails";

type valueProps = {
  [key: string]: string;
};

const Review: React.FC<modalProps> = ({ open, name, text }): JSX.Element => {
  const { initialState, setModalToggle } = useModal();
  const contextValue = useContext(Context);
  const { user, setUser, items, selectedItems, values, setValues,locations } = contextValue;
  const navigate = useNavigate();

  const [action, setAction] = useState<boolean>(false);

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.preventDefault();
    setModalToggle({ ...initialState, otpOpen: true });
    setAction(true);
    navigate("/dashboard/bookings");
  };

  return (
    <>
      <DoneComponent open={action} setOpen={setAction} />
      <Layout width="min-w-[60vw]" name={name} open={open} text={text}>
        <h2 className="text-primary tracking-wider text-base">
          Selected pick Up waste items
        </h2>
        <WasteComponent
          Data={WastesData.slice(3, 5)}
          items={selectedItems}
          _style="grid lg:grid-cols-4 my-2 gap-3 md:grid-cols-3 grid-cols-2 review"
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
                disabled
              />
              <InputComponent
                name="email"
                type="email"
                values={values}
                setValues={setValues}
                label="Email Adress"
                disabled
              />
            </div>
            <div className="grid md:grid-cols-2 md:gap-10 gap-1">
              <div className="flex my-3 flex-col">
              <label className="pb-3 text-sm" htmlFor='phone'>
                Phone Number
              </label>
              <input
                className='text-sm outline-none p-2 shadow-md'
                type='text'
                value={user?.phone}
                disabled
              />
            </div>

              <InputComponent
                name="phone"
                type="text"
                values={values}
                setValues={setValues}
                label="Additional Phone Number"
                disabled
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
                disabled
              />
              
            <div className="flex my-3 flex-col">
              <label className="pb-3 text-sm" htmlFor='Area'>
                Area
              </label>
              <input
                className={`text-sm outline-none p-2 shadow-md`}
                type='text'
                value={locations.filter(i => i.id == values?.location)[0].name}
                name='location'
                disabled
              />
            </div>
            </div>
            <div className="grid md:grid-cols-2 md:gap-10 gap-1">
              <InputComponent
                name="pickUpDate"
                values={values}
                type="date"
                setValues={setValues}
                label="Pick Up Date"
                disabled
              />
              <div className="flex my-3 flex-col">
              <label className="pb-3 text-sm" htmlFor='Area'>
                Pick up time range
              </label>
              <input
                className={`text-sm outline-none p-2 shadow-md`}
                type='text'
                value={`${values?.pickUpTimeOne} - ${values?.pickUpTimeTwo}`}
                name='pick up time'
                disabled
              />
            </div>
            </div>
          </section>
          <div className="flex my-3 items-center justify-center">
            <ButtonComponent
              _style="w-48 font-gsans-light"
              type="dark"
              title="Submit"
              clickHandler={handleSubmit}
            />
          </div>
        </form>
      </Layout>
    </>
  );
};

export default Review;
