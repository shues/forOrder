import React from "react";
import type { IImageButton } from "../../types/components";
import "./ImageButton.css";

const ImageButton: React.FC<IImageButton> = ({ type, action, disabled = false, size = "normal", ml = 0, mr = 0, border = true }) => {

    const [rolling, setRolling] = React.useState<"rolling" | "">("");

    function handleClick(e: React.MouseEvent) {
        e.stopPropagation();
        if (disabled) {
            return;
        }
        if (type === "reload") {
            setRolling("rolling");
            setTimeout(() => { setRolling("") }, 4000);
        }
        action();
    }

    return (
        <div
            className={`image-button image-button_${type} image-button_${size} image-button_${border ? 'bordered' : ''} image-button_${rolling}`}
            style={{ marginLeft: `${ml}px`, marginRight: `${mr}px` }}
            onClick={handleClick}
        >
        </div>
    );
}

export default ImageButton;