import React from "react";
import type { IMenu } from "../../types/components";
import PageWrapper from "../../widgets/pageWrapper/PageWrapper";
import "./Menu.css";
import { AppContext } from "../../contexts/AppContext";
import MenuCategory from "../../entyties/menuCategory/MenuCategory";
import PlateCard from "../../entyties/plateCard/PlateCard";
import OrderTable from "../orderTable/OrderTable";
import Link from "../../entyties/link/Link";
import { getTotalOrdersValues } from "../../service";

const Menu: React.FC<IMenu> = () => {

    const context = React.useContext(AppContext);
    if (context === undefined) {
        throw new Error("badContext");
    }

    const { updateCurrentPage, order, plates, categories } = context;


    const { totalSum } = getTotalOrdersValues(order);


    const footerContent = totalSum > 0 ? (
        <>
            <div className="footer__caption">{`Общая сумма ${totalSum}р.`}</div>
            <Link caption="Далее" action={() => updateCurrentPage(<OrderTable />)} />
        </>
    ) : null;

    return (
        <PageWrapper
            footerContent={footerContent}
        >
            <div className="menu">
                {categories.map(category => {
                    const cateoryPlates = plates
                        .filter(plate => plate.category_id === category.id)
                        .map(plate => <PlateCard key={plate.category_id + "_" + plate.id} info={plate} />);
                    if (cateoryPlates.length === 0) {
                        return null;
                    }
                    return (
                        <MenuCategory key={category.id} info={category}>
                            {cateoryPlates}
                        </MenuCategory>
                    )
                })}
            </div>
        </PageWrapper>
    );
}

export default Menu;