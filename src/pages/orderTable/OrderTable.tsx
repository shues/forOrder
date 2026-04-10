import React from "react";
import "./OrderTable.css";
import { AppContext } from "../../contexts/AppContext";
import PageWrapper from "../../widgets/pageWrapper/PageWrapper";
import { getTotalOrdersValues } from "../../service";
import ImageButton from "../../entyties/imageButton/ImageButton";
import Link from "../../entyties/link/Link";
import Menu from "../menu/Menu";
import OrdefPreferences from "../orderPreferences/OrderPreferences";

const OrderTable: React.FC = () => {

    const context = React.useContext(AppContext);
    if (context === undefined) {
        throw new Error("bedContext");
    }

    const { order, plates, updateOrderPlate, updateCurrentPage } = context;

    const { totalCount, totalSum, selectedPlates } = getTotalOrdersValues(order);

    const footerContent = (
        <>
            <Link caption="Назад" action={() => updateCurrentPage(<Menu />)} />
            <Link caption="Далее" action={() => updateCurrentPage(<OrdefPreferences />)} disabled={totalCount === 0} />
        </>
    );


    return (
        <PageWrapper
            footerContent={footerContent}
        >
            <table className="order-table">
                <thead>
                    <tr>
                        <th className="order-table-cell order-table-cell_left order-table-cell_50">Название</th>
                        <th className="order-table-cell order-table-cell_center order-table-cell_25">Кол-во</th>
                        <th className="order-table-cell order-table-cell_center order-table-cell_25">Сумма</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        selectedPlates.map(plate => {
                            const plateInfo = plates.filter(pl => pl.id === plate.id)[0];
                            if (plateInfo === undefined) {
                                return null;
                            }
                            const name = plateInfo.name;
                            const sum = plateInfo.price * plate.count;
                            return (
                                <tr key={plate.id}>
                                    <td className="order-table-cell order-table-cell_left">{name}</td>
                                    <td
                                        className="order-table-cell order-table-cell_center"
                                    >
                                        <div className="order-table-cell__content">
                                            <ImageButton type="remove" action={() => updateOrderPlate(plate.id, plate.price, "decr")} size="small" />
                                            {plate.count}
                                            <ImageButton type="add" action={() => updateOrderPlate(plate.id, plate.price, "incr")} size="small" />
                                        </div>
                                    </td>
                                    <td className="order-table-cell order-table-cell_center">{sum}р.</td>
                                </tr>
                            )
                        })
                    }
                    <tr className="order-table-row order-table-row_bold">
                        <td className="order-table-cell order-table-cell_left">Итого:</td>
                        <td className="order-table-cell order-table-cell_center">{totalCount}</td>
                        <td className="order-table-cell order-table-cell_center">{totalSum}р.</td>
                    </tr>
                </tbody>
            </table>
        </PageWrapper>
    );
}

export default OrderTable;