import type { IPageWrapper } from "../../types/components";
import Content from "../content/Content";
import Footer from "../footer/Footer";
import Header from "../header/Header";
import "./PageWrapper.css";

const PageWrapper: React.FC<IPageWrapper> = ({ children, footerContent }) => {
    return (
        <div className="page-wrapper">
            <Header />
            <Content>
                {children}
            </Content>
            <Footer>
                {footerContent}
            </Footer>
        </div>
    );
}

export default PageWrapper;