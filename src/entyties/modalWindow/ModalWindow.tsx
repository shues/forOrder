import type { IModalWindow } from "../../types/components";
import "./ModalWindow.css";

const ModalWindow: React.FC<IModalWindow> = ({ onClose, children }) => {
    return (
        <div className="modal-window__wrapper" >
            <div className="modal-window">
                <div className="modal-window__close" onClick={onClose}></div>
                {children}
            </div>
        </div>
    )
}

export default ModalWindow;