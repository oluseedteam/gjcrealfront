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
};

interface ContextValue {
  user: UserInfo | null;
  setUser: (user: UserInfo | null) => void;
}

export const Context = createContext<ContextValue>({
  user: null,
  setUser: () => {} 
});

const AppContext = ({ children }: PropsWithChildren<{}>) => {
  const [user, setUser] = useState<UserInfo | null>({
    status: false,
  });


  const value: ContextValue = {
    user,
    setUser
  };

  useEffect(()=>{
    console.log(user);
    
  })


  return (
    <Context.Provider value={value}>
      {children}
    </Context.Provider>
  );
};

export default AppContext;
