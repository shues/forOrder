import type { ILink } from "../../types/components";
import "./Link.css";

const Link: React.FC<ILink> = ({ caption, action, disabled = false }) => {

    function runAction() {
        if (!disabled) {
            action();
        }
    }

    return (
        <div className={"link" + (disabled ? " link_disabled" : "")} onClick={runAction}>{caption}</div>
    )
}

export default Link;