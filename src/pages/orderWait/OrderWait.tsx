import React from "react";
import PageWrapper from "../../widgets/pageWrapper/PageWrapper";
import "./OrderWait.css";
import { AppContext } from "../../contexts/AppContext";
import Api from "../../api/Api";
import Link from "../../entyties/link/Link";
import type { TOrderStatus } from "../../types/types";
import { clearOrderIdFromLocaleStorage } from "../../service";
import Menu from "../menu/Menu";

const OrderWait: React.FC = () => {

    const context = React.useContext(AppContext);
    if (context === undefined) {
        throw new Error("badContext");
    }

    const { order, updateCurrentPage, updateOrderStatus, resetOrder } = context;

    const statuses: TOrderStatus[] = ["init", "wait", "progress", "ready", "complite", "archive"];

    const timer = React.useRef(0);

    React.useEffect(() => {

        let isMounted = true;
        const abortController = new AbortController();
        let shouldContinue = true;

        const getStatus = () => {


            Api.Orders.getStatus(order.id, res => {
                if (!isMounted) return;
                if (res.ok) {
                    updateOrderStatus(statuses[res.data]);
                    if (res.data === 3) {
                        shouldContinue = false;
                        return;
                    }
                }
                if (shouldContinue && isMounted) {
                    timer.current = setTimeout(getStatus, 5000);
                }
            })

        }

        getStatus();

        return () => {
            isMounted = false;
            abortController.abort();
            console.log("unmount");
            if (timer.current) {
                clearTimeout(timer.current)
            }
        }

    }, [])

    let statusText = "";
    switch (order.status) {
        case "init":
            statusText = "формируется";
            break;
        case "wait":
            statusText = "в очереди";
            break;
        case "progress":
            statusText = "готовится";
            break;
        case "ready":
            statusText = "готов, можно забирать";
            if (Notification.permission === "granted") {
                navigator.serviceWorker.ready.then(registration => {
                    registration.showNotification('Ваш заказ готов', {
                        body: `Ваш заказ № ${order.number} готов, можно забирать.`,
                    })
                })
            } else {
                navigator.vibrate([400]);
            }
            break;
        case "complite":
            statusText = "завершен";
            break;
        case "archive":
            statusText = "архивный";
            break;
        default:
            break;
    }

    function compliteOrder() {
        clearOrderIdFromLocaleStorage();
        resetOrder();
        updateCurrentPage(<Menu />);
    }

    const footerContent = (
        <Link caption="Готово" action={compliteOrder} />
    )



    return (
        <PageWrapper
            footerContent={order.status === "ready" ? footerContent : null}
        >
            <div className="order-wait">
                {`Ваш заказ №${order.number} ${statusText} `}

            </div>
        </PageWrapper>

    );
}

export default OrderWait;