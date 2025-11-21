import { useState } from "react";
import UserContext from "./UserContext";

function UserContextProvider({ children }) {
    const [user, setUser] = useState({username: 'Alice', password:'Alice123'})

    let fruit = "Apple";
    let car = "BMW";

    let sharedData = {fruit, car, user, setUser};

    return (
        <UserContext.Provider value={sharedData}>
            {children}
        </UserContext.Provider>
    )
}
export default UserContextProvider