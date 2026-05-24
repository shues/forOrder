import type { IButtonSet } from "../../types/components";
import "./ButtonSet.css";

const ButtonSet: React.FC<IButtonSet> = ({ children, underline = false, direction = "row" }) => {
    return (
        <div className={`button-set ${underline ? "button-set_underline" : ""} button-set_${direction}`}>
            {children}
        </div>
    );
}

export default ButtonSet;