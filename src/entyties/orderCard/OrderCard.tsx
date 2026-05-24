import React from "react";
import { formatDate } from "../../service";
import type { IOrderCard } from "../../types/components";
import "./OrderCard.css";
import { AppContext } from "../../contexts/AppContext";

const OrderCard: React.FC<IOrderCard> = ({ order }) => {

    const context = React.useContext(AppContext);

    if (context === undefined) {
        throw new Error("bed context");
    }

    const { statuses } = context;

    let orderDate = "";
    if (order.data !== undefined) {
        const date = new Date(order.data)
        orderDate = formatDate(date)
    }

    const orderStatus = statuses.find(status => status.id === order.status_id);
    const orderStatusOfPayment = statuses.find(status => status.id === order.status_of_payment);

    return (
        <div className="order-card">
            <div className="order-card__header">{`№ ${order.number} от ${orderDate} ${order.sum}р.`}</div>
            <div className="order-card__info">
                <div className="order-card__status">{orderStatusOfPayment?.name}</div>
                <div className="order-card__status">{orderStatus?.name}</div>
            </div>
        </div>
    )
}

export default OrderCard;