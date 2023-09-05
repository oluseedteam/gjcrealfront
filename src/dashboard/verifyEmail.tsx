import Layout from "./common/layout";
import { OverviewComponent } from "./common/overview";
import Charts from "./charts";
import { useEffect, useState, useContext } from "react";
import { Context, UserInfo, getUser } from "../context/UserDetails";
import { useNavigate, useParams } from "react-router";
import { useModal } from "../context/modal";
import { ResponseBody, verifyEmail } from "../api/handlers";
const Index = (): JSX.Element => {
  const [loggedIn, setLoggedIn] = useState<Boolean>(
    getUser().loggedIn || false
  );
  const navigate = useNavigate();
  const contextValue = useContext(Context);
  const { user, setUser, items } = contextValue;
  const { initialState, setModalToggle } = useModal();
  const { token } = useParams();

  useEffect(() => {
    async function verifyUser() {
      if (!token) return false;
      try {
        const response: ResponseBody = await verifyEmail(token as string);
        console.log(response);

        if (response.status == 201 || response.status == 200) {
          setModalToggle({
            ...initialState,
            doneOpen: true,
            detailsModal: true,
            successText: "Account verified successfully",
          });
        } else {
          navigate("/login");
        }
      } catch (error) {
        console.log(error);
      }
    }
    verifyUser();
  }, [token]);
  return (
    <Layout text="Dashboard" user={user as UserInfo}>
      <main className="">
        <h1 className="text-primary font-semibold text-2xl">
          Hey! {user?.fullName}
        </h1>
        <p className="font-light font-gsans-light md:text-xl text-base my-4">
          Convert your waste to money & track your waste record
        </p>
        <h1 className="text-dark text-xl my-3 font-bold">Total Overview</h1>
        <OverviewComponent user={user} items={items} />
        <Charts user={user} />
      </main>
    </Layout>
  );
};

export default Index;
