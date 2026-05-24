import React from "react";
import PageWrapper from "../../widgets/pageWrapper/PageWrapper";
import "./OrderHistory.css";
import Api from "../../api/Api";
import { getOrdersIdFromLocaleStorage } from "../../service";
import type { IOrderInfo } from "../../types/data";
import Link from "../../entyties/link/Link";
import { AppContext } from "../../contexts/AppContext";
import OrderCard from "../../entyties/orderCard/OrderCard";
import Start from "../start/Start";


const OrderHistory: React.FC = () => {

    const [orders, setOrders] = React.useState<IOrderInfo[] | []>([]);

    React.useEffect(() => {
        const ids = getOrdersIdFromLocaleStorage();
        Api.Orders.loadHistory(ids, res => {
            if (res.ok) {
                setOrders(res.data);
            }
        })
    }, []);

    const context = React.useContext(AppContext);

    if (context === undefined) {
        throw new Error("bed context");
    }

    const { updateCurrentPage } = context;

    const orderList = orders.sort((a, b) => b.id - a.id).map(order => <OrderCard key={order.id} order={order} />);

    return (
        <PageWrapper footerContent={<Link caption="Назад" action={() => updateCurrentPage(<Start />)} />} >
            {orderList}
        </PageWrapper>
    )
}

export default OrderHistory;