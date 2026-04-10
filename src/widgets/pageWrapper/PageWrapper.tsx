import type { IPageWrapper } from "../../types/components";
import Content from "../content/Content";
import Footer from "../footer/Footer";
import Header from "../header/Header";
import "./PageWrapper.css";

const PageWrapper: React.FC<IPageWrapper> = ({ children, footerContent, position = "top" }) => {
    return (
        <div className="page-wrapper">
            <Header />
            <Content position={position}>
                {children}
            </Content>
            <Footer>
                {footerContent}
            </Footer>
        </div>
    );
}

export default PageWrapper;