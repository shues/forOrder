import React from "react";
import Api from "../../api/Api";
import { generateDateList, generateTimesList, getTotalOrdersValues, saveOrderIdToLocaleStorage } from "../../service";
import "./OrderPreferences.css";
import { AppContext } from "../../contexts/AppContext";
import Link from "../../entyties/link/Link";
import OrderWait from "../orderWait/OrderWait";
import PageWrapper from "../../widgets/pageWrapper/PageWrapper";
import OrderTable from "../orderTable/OrderTable";
import Button from "../../entyties/button/Button";

const OrderPreferences: React.FC = () => {

    const [agreeForPersonalData, setAgreeForPersonalData] = React.useState<boolean>(false);

    const context = React.useContext(AppContext);

    if (context === undefined) {
        throw new Error("badContext");
    }

    const { updateOrder, updateCurrentPage, order, clientInfo, updateOrderProperty } = context;

    const { totalSum } = getTotalOrdersValues(order);

    function saveOrder() {
        const newOrder = Object.assign({}, order, { sum: totalSum, client_id: clientInfo.id });

        Api.Orders.create(newOrder, res => {
            if (res.ok) {
                saveOrderIdToLocaleStorage(res.data.id);
                updateOrder(res.data);
                updateCurrentPage(<OrderWait />);
            }
        })
    }

    function setReadyEnabled(): boolean {
        if (order.type !== "delivery") {
            return true;
        }
        if (order.address.length < 10) {
            return false;
        }
        if (order.phone === "+7(___)___-__-__") {
            return false;
        }
        if (order.phone.indexOf("_") > -1) {
            return false;
        }
        if (agreeForPersonalData) {
            return true;
        }
        return false;
    }

    const footerContent = (
        <>
            <Link caption="Назад" action={() => updateCurrentPage(<OrderTable />)} />
            <Link caption="Готово" action={saveOrder} disabled={!setReadyEnabled()} />
        </>
    );

    function abortSheduled() {
        updateOrderProperty("sheduled", false);
        updateOrderProperty("for_date", "today");
        updateOrderProperty("for_time", "");
    }

    function updateSheduled(e: React.ChangeEvent<HTMLSelectElement>) {
        updateOrderProperty("for_date", e.target.value);
        updateOrderProperty("for_time", "");
    }

    function setDelivery() {
        abortSheduled();
        updateOrderProperty("type", "delivery");
    }

    function formatPhoneNumber(e: React.KeyboardEvent) {
        e.stopPropagation();
        const key = e.key;
        let res: string = order.phone;

        if (["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "Backspace"].indexOf(key) === -1) {
            return;
        }

        if (key === "Backspace") {
            let index = res.indexOf("_");
            if (index === 3) {
                return;
            }
            if (index === -1) {
                index = res.length;
            }
            index = index - 1;
            if (")-".indexOf(res[index]) > -1) {
                index = index - 1;
            }
            res = res.slice(0, index) + "_" + res.slice(index + 1);
        } else {
            res = res.replace("_", key);
        }


        updateOrderProperty("phone", res);
    }

    return (
        <PageWrapper
            footerContent={footerContent}
        >
            <div className="button-set">
                <Button caption="В зале" action={() => updateOrderProperty("type", "hall")} filled={order.type === "hall"} />
                <Button caption="С собой" action={() => updateOrderProperty("type", "togo")} filled={order.type === "togo"} />
                <Button caption="Доставка" action={setDelivery} filled={order.type === "delivery"} />
            </div>
            {
                (order.type === "hall" || order.type === "togo") ?
                    <div className="button-set">
                        <Button caption="Сейчас" action={abortSheduled} filled={!order.sheduled} />
                        <Button caption="Ко времени" action={() => updateOrderProperty("sheduled", true)} filled={order.sheduled} />
                    </div> : null
            }
            {
                order.sheduled ?
                    (
                        <div className="field-set">
                            <select className="property-field" onChange={updateSheduled} value={order.for_date}>
                                <option value="today">Сегодня</option>
                                {
                                    generateDateList(3).map(dat => <option key={dat} value={dat}>{dat}</option>)
                                }
                            </select>
                            <select className="property-field" onChange={(e) => updateOrderProperty("for_time", e.target.value)} value={order.for_time}>
                                {
                                    generateTimesList(order.for_date === "today").map(t => <option key={t} value={t}>{t}</option>)
                                }
                            </select>
                        </div>
                    )
                    : null
            }
            {
                order.type === "delivery" ?
                    <div className="field-set field-set_column">
                        <textarea className="property-field" placeholder="Адрес доставки" value={order.address} onChange={e => updateOrderProperty("address", e.target.value)} ></textarea>
                        <input className="property-field property-field_tel" type="tel" placeholder="телефон" value={order.phone} onKeyDown={formatPhoneNumber} onChange={() => { }} />
                        {
                            order.phone === "+7(___)___-__-__" ? null :
                                <div className="field-set__row" onClick={() => setAgreeForPersonalData(prev => !prev)}>
                                    <input type="checkbox" className="property-field" checked={agreeForPersonalData} onChange={() => { }} />
                                    <div className="field-set__row-item">
                                        Даю своё согласие на обработку персональных данных
                                    </div>
                                </div>}
                        <textarea className="property-field" placeholder="Комментарий к заказу" value={order.comment} onChange={e => updateOrderProperty("comment", e.target.value)} ></textarea>
                    </div> : null
            }
            <div className="button-set">
                <Button caption="Оплата наличными" action={() => updateOrderProperty("method_of_payment", "cash")} filled={order.method_of_payment === "cash"} />
                <Button caption="Перевод" action={() => updateOrderProperty("method_of_payment", "transfer")} filled={order.method_of_payment === "transfer"} />
            </div>
            {
                order.method_of_payment === "transfer" ?
                    <div className="button-set">
                        <Button caption="Сбербанк" action={() => updateOrderProperty("bank_of_payment", "sber")} filled={order.bank_of_payment === "sber"} />
                        <Button caption="Т-банк" action={() => updateOrderProperty("bank_of_payment", "tbank")} filled={order.bank_of_payment === "tbank"} />
                    </div> : null
            }
        </PageWrapper>
    );
}

export default OrderPreferences;
