import React, { createContext, useContext, useState } from "react";

type User = {
    name: string,
    email: string
} | null;

type AppContextType = {
    user: User,
    setUser: (u: User) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined);
//this is a context object that will be used to create and consume data

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
    //provider holds data
    const [user, setUser] = useState<User>(null);

    return (
        <AppContext.Provider value={{ user, setUser }}>
            {children}
        </AppContext.Provider>
    )
}

export const useApp = () => {
    const context = useContext(AppContext)//using this useContext hook we can read or modify the data from screens
    if (!context) {
        throw new Error("error came")
    }
    return context
}

/*

AppProvider (global state)
    ↓
NavigationContainer
    ↓
All screens inside navigation can access the global data

*/
