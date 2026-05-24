import React from "react";
import PageWrapper from "../../widgets/pageWrapper/PageWrapper";
import "./OrderWait.css";
import { AppContext } from "../../contexts/AppContext";
import Link from "../../entyties/link/Link";
import Button from "../../entyties/button/Button";
import Start from "../start/Start";
import Api from "../../api/Api";

const OrderWait: React.FC = () => {

    const context = React.useContext(AppContext);
    if (context === undefined) {
        throw new Error("badContext");
    }

    const { order, statuses, updateCurrentPage, resetOrder, updateOrder } = context;

    function compliteOrder() {
        resetOrder();
        updateCurrentPage(<Start />);
    }

    function updateOrderPayStatus() {
        const updatedOrder = Object.assign({}, order, { status_of_payment: 12 });
        Api.Orders.update(updatedOrder, res => {
            if (res.ok) {
                updateOrder(res.data);
            }
        })
    }

    const footerContent = (
        <Link caption="Готово" action={compliteOrder} />
    )

    const status = statuses.find(status => status.id === order.status_of_payment);

    let button = <Button caption="OK" action={compliteOrder} filled={true} />;

    if (order.status_of_payment === 11 && order.method_of_payment === "transfer") {
        button = (
            <a style={{ color: "black" }} href="https://qr.nspk.ru/BS1A005RLGSBFOM0980QE7B6NQJQ4VL5?type=01&bank=100000000004&crc=5F10" target="blank">
                <Button caption="Оплатить" action={updateOrderPayStatus} filled={true} />
            </a>
        )
    }


    return (
        <PageWrapper
            position="center"
            footerContent={order.status === "ready" ? footerContent : null}
        >
            <div className="order-wait">
                <div className="order-wait__label">{`Ваш заказ № ${order.number}`}</div>
                <div className="order-wait__status">{status?.name}</div>
                {button}
            </div>
        </PageWrapper>

    );
}

export default OrderWait;