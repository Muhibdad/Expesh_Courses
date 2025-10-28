import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useRouter } from "next/router";

interface ContextAPIProps {
    discordChat: any;
    setDiscordChat: React.Dispatch<React.SetStateAction<any>>;
}

const ContextAPI = createContext<Partial<ContextAPIProps>>({});

export const useContextAPI = () => useContext(ContextAPI);

interface ContextAPIProviderProps {
    children: ReactNode;
}

export const ContextAPIProvider: React.FC<ContextAPIProviderProps> = ({ children }) => {
    const [discordChat, setDiscordChat] = useState<any>(null);
    const router = useRouter();


    useEffect(() => {
        if (discordChat && 
            router?.pathname !== "/topics/programming/[topic]" && 
            router?.pathname !== "/topics/cssexam/[topic]") {
            discordChat.hide();
        }
        
    }, []);

    useEffect(() => {
        if (discordChat && 
            router?.pathname !== "/topics/programming/[topic]" && 
            router?.pathname !== "/topics/cssexam/[topic]") {
            discordChat.hide();
        }
        
    }, [router, discordChat]);

    return (
        <ContextAPI.Provider
            value={{ discordChat, setDiscordChat }}
        >
            {children}
        </ContextAPI.Provider>
    );
};
