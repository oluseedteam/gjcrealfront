import React, { createContext, useState, PropsWithChildren, useEffect } from 'react';
import { getAllItems } from '../api/handlers';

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

export type Items = {
  id?: string;
  name?: string;
  photo?: string;
};

interface ContextValue {
  user: UserInfo | null;
  setUser: (user: UserInfo | null) => void;
  items: Array<Items>;
}
export function getUser(): UserInfo{
  const user : UserInfo = JSON.parse(localStorage?.getItem('user') || "{}") as UserInfo ;
  if( !user?.id || !user?.accessToken || !user?.fullName || !user?.photo || !user?.roles){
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
  setUser: () => {} ,
  items: []
});

const AppContext = ({ children }: PropsWithChildren<{}>) => {
  const [user, setUser] = useState<UserInfo | null>(getUser());
  const [items, setItems] = useState<Array<Items>>([]);

  useEffect(()=>{
    async function getAcceptableItems (){
      try {
        const allItems = await getAllItems();      
        setItems(allItems.data);
        console.log(allItems.data);
        console.log(items);
      } catch (error) {
        
      }
      
    }
    getAcceptableItems();
  },[])

  const value: ContextValue = {
    user,
    setUser,
    items
  };

  

  return (
    <Context.Provider value={value}>
      {children}
    </Context.Provider>
  );
};

export default AppContext;
