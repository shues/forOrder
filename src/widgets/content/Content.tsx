import type { IContent } from "../../types/components";
import "./Content.css";

const Content: React.FC<IContent> = ({ children }) => {
    return (
        <div className="content">
            {children}
        </div>
    );
}

export default Content;