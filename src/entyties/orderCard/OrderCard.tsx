import { formatDate } from "../../service";
import type { IOrderCard } from "../../types/components";
import "./OrderCard.css";

const OrderCard: React.FC<IOrderCard> = ({ order }) => {
    let orderDate = "";
    if (order.data !== undefined) {
        const date = new Date(order.data)
        orderDate = formatDate(date)
    }

    let orderStatus = "";
    switch (order.status_id) {
        case 1:
            orderStatus = "Готовится";
            break;
        case 2:
            orderStatus = "Готовится";
            break;
        case 3:
            orderStatus = "Готов";
            break;
        default:
            orderStatus = "Готовится";
            break;
    }

    return (
        <div className="order-card">
            <div className="order-card__header">{`№ ${order.number} от ${orderDate}`}</div>
            <div className="order-card__info">
                <div className="order-card__sum">{order.sum}р.</div>
                <div className="order-card__status">{orderStatus}</div>
            </div>
        </div>
    )
}

export default OrderCard;