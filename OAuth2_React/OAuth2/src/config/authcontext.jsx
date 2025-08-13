import toast from "react-hot-toast";
import keycloak from "./keycloak";
import { createContext, useContext, useState, useEffect } from "react";

// creating auth context
const AuthContext = createContext();


// creating auth provider

export const AuthProvider = ({children}) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [keyCloakObject, setkeyCloakObject] = useState(null);
    // on component initialization the user will authenticate

    useEffect(() => {
        keycloak.init({
            onLoad: 'check-sso',
            pkceMethod: 'S256'
        })
        .then((authenticated) => {
            // console.log(authenticated);
            setIsAuthenticated(authenticated);
            setkeyCloakObject(keycloak);
            // console.log(keycloak);
            if (authenticated)
                toast.success("LoggedIn success");
        })
        .catch((error) => {
            toast.error("Login failed");
            console.log(error);
        });
    }, []);
     return (
        <AuthContext.Provider
            value={{
                isAuthenticated: isAuthenticated,
                keycloak: keyCloakObject,
            }}
        >
            {children}
        </AuthContext.Provider>
     );
};

export const useAuth = () => useContext(AuthContext);
