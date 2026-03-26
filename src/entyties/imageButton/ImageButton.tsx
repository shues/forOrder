import type { IImageButton } from "../../types/components";
import "./ImageButton.css";

const ImageButton: React.FC<IImageButton> = ({ type, action, disabled = false, size = "normal", ml = 0, mr = 0 }) => {
    return (
        <div
            className={`image-button image-button_${type} image-button_${size}`}
            style={{ marginLeft: `${ml}px`, marginRight: `${mr}px` }}
            onClick={!disabled ? action : () => { }}
        >
        </div>
    );
}

export default ImageButton;