import { modalProps } from "../types";
import Layout from "./common/layout";

import { InputComponent, SelectComponent } from "../components/Tags/input";
import { ButtonComponent } from "../components/Tags/button";
import { useState, useEffect, useContext } from "react";
import { useModal } from "../context/modal";
import { Context } from "../context/UserDetails";

type valueProps = {
  [key: string]: string;
};

const Booking: React.FC<modalProps> = ({ open, name, text }): JSX.Element => {
  const { initialState, setModalToggle } = useModal();
  const contextValue = useContext(Context);
  const { user, locations } = contextValue;

  const bookingValues = {
    firstName: user?.fullName as string,
    email: user?.email as string,
    phone: user?.phone as string,
    phone2: "",
    address: "",
  };

  const VerifyBooking = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setModalToggle({ ...initialState, reviewOpen: true });
  };

  const [values, setValues] = useState<valueProps>(bookingValues);
  const [selectedLocation, setSelectedLocation] = useState<string>(locations[0].id);
  const [pickUpTimeOne, setPickUpTimeOne] = useState<string>('');
  const [pickUpTimeTwo, setPickUpTimeTwo] = useState<string>('');
  return (
    <Layout width="min-w-[60vw]" name={name} open={open} text={text}>
      <form>
        <section>
          <h2 className="text-2xl capitalize text-primary font-gsans-light">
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
              name=" phone2"
              type="text"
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
          <h2 className="text-2xl capitalize text-primary font-gsans-light">
            Pick Up details
          </h2>
          <div className="grid md:grid-cols-2 md:gap-10 gap-1">
            <InputComponent
              name="address"
              values={values}
              setValues={setValues}
              label="Pick Up Address"
            />
              <div className="flex my-3 flex-col">
                <label className="pb-3 text-sm" htmlFor={'language'}>
                Select pick up location
                </label>
                <select
                  className='undefined text-sm outline-none p-2 shadow-md'
                  name='location'
                  onChange={(e)=>{
                    setSelectedLocation(e.currentTarget.value)
                  }}
                >
                  {locations.map((item,index) => (
                    <option value={item.id} key={index}>{item.name}</option>
                  ))}
                </select>
              </div>
          </div>
          <h3 className="text-primary my-3 font-semibold text-sm">
            Pickup time range is between pickup time one and pickup time two
          </h3>
          <div className="grid md:grid-cols-2 md:gap-10 gap-1">
            <div className="flex my-3 flex-col">
              <label className="pb-3 text-sm" htmlFor='pickUpTimeOne'>
              PickUp Time One
              </label>
              <input
                className={`text-sm outline-none p-2 shadow-md`}
                type='time'
                value={pickUpTimeOne}
                onChange={(e) => setPickUpTimeOne(e.currentTarget.value)}
              />
            </div>
            <div className="flex my-3 flex-col">
              <label className="pb-3 text-sm" htmlFor='pickUpTimeOne'>
              PickUp Time Two
              </label>
              <input
                className={`text-sm outline-none p-2 shadow-md`}
                type='time'
                value={pickUpTimeTwo}
                onChange={(e) => setPickUpTimeTwo(e.currentTarget.value)}
              />
            </div>
          </div>
          <div className="grid md:grid-cols-2 md:gap-10 gap-1">
            <InputComponent
              name="phone"
              values={values}
              type="date"
              setValues={setValues}
              label="Pick Up Date"
            />
          </div>
        </section>
        <div className="flex my-3 items-center justify-center">
          <ButtonComponent
            _style="w-48 font-gsans-light"
            type="dark"
            title="Verify Booking"
            clickHandler={VerifyBooking}
          />
        </div>
      </form>
    </Layout>
  );
};

export default Booking;
