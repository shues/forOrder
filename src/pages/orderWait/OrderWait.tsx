import React from "react";
import PageWrapper from "../../widgets/pageWrapper/PageWrapper";
import "./OrderWait.css";
import { AppContext } from "../../contexts/AppContext";
import Link from "../../entyties/link/Link";
import Menu from "../menu/Menu";
import Button from "../../entyties/button/Button";

const OrderWait: React.FC = () => {

    const context = React.useContext(AppContext);
    if (context === undefined) {
        throw new Error("badContext");
    }

    const { order, updateCurrentPage, resetOrder } = context;

    function compliteOrder() {
        resetOrder();
        updateCurrentPage(<Menu />);
    }

    const footerContent = (
        <Link caption="Готово" action={compliteOrder} />
    )

    return (
        <PageWrapper
            position="center"
            footerContent={order.status === "ready" ? footerContent : null}
        >
            <div className="order-wait">
                <div className="order-wait__label">{`Ваш заказ № ${order.number}`}</div>
                <div className="order-wait__status">принят</div>
                <Button caption="OK" action={compliteOrder} filled={true} />
            </div>
        </PageWrapper>

    );
}

export default OrderWait;