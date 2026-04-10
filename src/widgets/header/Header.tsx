import { useContext } from "react";
import type { IHeader } from "../../types/components";
import "./Header.css";
import { AppContext } from "../../contexts/AppContext";
import ImageButton from "../../entyties/imageButton/ImageButton";
import OrderHistory from "../../pages/orderHistory/OrderHistory";

const Header: React.FC<IHeader> = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error("badContext");
    }

    const { clientInfo, updateCurrentPage } = context;

    return (
        <div className="header">
            <div className="header__name">{clientInfo.name}</div>
            <ImageButton type="user" action={() => updateCurrentPage(<OrderHistory />)} />
        </div>

    );
}

export default Header;