import type { IContent } from "../../types/components";
import "./Content.css";

const Content: React.FC<IContent> = ({ children, position }) => {
    return (
        <div className={"content content_" + position}>
            {children}
        </div>
    );
}

export default Content;