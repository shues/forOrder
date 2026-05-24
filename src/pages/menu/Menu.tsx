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
import Start from "../start/Start";

const Menu: React.FC<IMenu> = () => {

    const [currentPlate, setCurrentPlate] = React.useState<number>(0);

    const context = React.useContext(AppContext);
    if (context === undefined) {
        throw new Error("badContext");
    }

    const { updateCurrentPage, order, plates, categories, appMode } = context;


    const { totalSum } = getTotalOrdersValues(order);


    let footerContent = <></>;



    if (currentPlate > 0) {
        const currentPlateInfo = plates.filter(plate => plate.id === currentPlate)[0];
        if (currentPlateInfo === undefined) {
            return null;
        }

        footerContent = (
            <div>
                <Link caption="Назад" action={() => setCurrentPlate(0)} />
            </div>
        );

        return (
            <PageWrapper
                footerContent={footerContent}
            >
                <div className="info-page">
                    <div className="info-page__row">
                        <div className="info-page__label">Название:</div>
                        <div className="info-page__value">{currentPlateInfo.name}</div>
                    </div>
                    {
                        currentPlateInfo.img === "" ? null :

                            <div className="info-page__row">
                                <div className="info-page__label">Фото:</div>
                                <div
                                    className="info-page__img"
                                    style={{ backgroundImage: `url(${currentPlateInfo.img})` }}
                                ></div>
                            </div>
                    }
                    {
                        currentPlateInfo.description === "" ? null :
                            <div className="info-page__row">
                                <div className="info-page__label">Описание:</div>
                                <div className="info-page__value">{currentPlateInfo.description}</div>
                            </div>
                    }
                    <div className="info-page__row info-page__row_row">
                        <div className="info-page__label">Цена:</div>
                        <div className="info-page__value">{currentPlateInfo.price}</div>
                    </div>
                    <div className="info-page__row info-page__row_row">
                        <div className="info-page__label">Вес:</div>
                        <div className="info-page__value">{currentPlateInfo.weight}</div>
                    </div>
                </div>
            </PageWrapper>
        );
    }


    footerContent =
        <>
            <Link caption="Назад" action={() => updateCurrentPage(<Start />)} />
            {totalSum > 0 ? (<>
                <div className="footer__caption">{`Общая сумма ${totalSum}р.`}</div>
                <Link caption="Далее" action={() => updateCurrentPage(<OrderTable />)} />
            </>
            ) : <></>}
        </>


    return (
        <PageWrapper
            footerContent={footerContent}
        >
            <div className="menu">
                {categories.map(category => {
                    const cateoryPlates = plates
                        .filter(plate => plate.category_id === category.id)
                        .filter(plate => plate.is_busines_lunch && appMode === "busines" || !plate.is_busines_lunch && appMode === "regular")
                        .map(plate => <PlateCard key={plate.category_id + "_" + plate.id} info={plate} showInfo={setCurrentPlate} />);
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