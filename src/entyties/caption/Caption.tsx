import type { ICaption } from "../../types/components";
import "./Caption.css";

const Caption: React.FC<ICaption> = ({ size="normal", value }) => {
    return (
        <div className={`caption caption_${size}`}>
            {value}
        </div>
    );
}

export default Caption;