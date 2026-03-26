import { useContext } from "react";
import type { IHeader } from "../../types/components";
import "./Header.css";
import { AppContext } from "../../contexts/AppContext";

const Header: React.FC<IHeader> = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error("badContext");
    }

    const { clientInfo } = context;

    return (
        <div className="header">
            {clientInfo.name}
        </div>

    );
}

export default Header;