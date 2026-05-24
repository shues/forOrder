import type { IButton } from "../../types/components";
import "./Button.css";

const Button: React.FC<IButton> = ({ filled = false, caption, action, disabled = false, border = true, size = "normal" }) => {

    function hendleClick(e: React.MouseEvent) {
        e.stopPropagation();
        if (disabled) {
            return;
        }
        action();
    }

    return (
        <div className={`button button_${filled ? "filled" : "blank"} button_${border ? "border" : "no-border"} button_${size}`} onClick={hendleClick}>
            {caption}
        </div>
    );
}

export default Button;