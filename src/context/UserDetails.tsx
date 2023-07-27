import React, { createContext, useState, PropsWithChildren, useEffect } from 'react';

export type UserInfo = {
  id?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  accessToken?: string;
  userId?: number;
  roles?: string;
  photo?: string;
  status?: boolean;
  loggedIn?: boolean;
};

interface ContextValue {
  user: UserInfo | null;
  setUser: (user: UserInfo | null) => void;
}
export function getUser(): UserInfo{
  const user : UserInfo = JSON.parse(localStorage?.getItem('user') || "{}") as UserInfo ;
  if( !user?.id || !user?.accessToken || !user?.fullName || !user?.photo || !user?.roles){
    console.log('not logged in');
    localStorage.removeItem('user');
    return {
      loggedIn : false
    }
  }else{
    return {...user,loggedIn: true}
  }
}
export const Context = createContext<ContextValue>({
  user: null,
  setUser: () => {} 
});

const AppContext = ({ children }: PropsWithChildren<{}>) => {
  const [user, setUser] = useState<UserInfo | null>(getUser());


  const value: ContextValue = {
    user,
    setUser
  };

  

  return (
    <Context.Provider value={value}>
      {children}
    </Context.Provider>
  );
};

export default AppContext;
