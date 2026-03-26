import React from "react";
import type { IPlateCard } from "../../types/components";
import ImageButton from "../imageButton/ImageButton";
import "./PlateCard.css";
import { AppContext } from "../../contexts/AppContext";
import ModalWindow from "../modalWindow/ModalWindow";

const PlateCard: React.FC<IPlateCard> = ({ info }) => {

    const [modalWindowMode, setModalWindowMode] = React.useState<"info" | "img" | "none">("none");

    const context = React.useContext(AppContext);

    if (context === undefined) {
        throw new Error("bedContext");
    }

    const { order, updateOrderPlate } = context;

    const counterMass = order.plates.filter(plate => plate.id === info.id);
    let counter = 0;
    if (counterMass.length > 0) {
        counter = counterMass[0].count;
    }

    const name = info.is_busines_lunch ? info.name + " $" : info.name;


    let modalWindowsContent = <></>;

    function closeModalWindow() {
        setModalWindowMode("none");
    }

    switch (modalWindowMode) {
        case "info":
            modalWindowsContent = (
                <div className="modal-window__info">
                    <div className="modal-window__info-row">
                        <div className="modal-window__lable">Название:</div>
                        <div className="modal-window__value">{info.name}</div>
                    </div>

                    <div className="modal-window__info-row">
                        <div className="modal-window__lable">Описание:</div>
                        <div className="modal-window__value">{info.description}</div>
                    </div>

                    <div className="modal-window__info-row modal-window__info-row_row">
                        <div className="modal-window__lable">Цена:</div>
                        <div className="modal-window__value">{info.price}р.</div>
                    </div>

                    <div className="modal-window__info-row modal-window__info-row_row">
                        <div className="modal-window__lable">Вес:</div>
                        <div className="modal-window__value">{info.weight}г.</div>
                    </div>
                </div>
            );
            break;
        case "img":
            modalWindowsContent = (
                <div
                    style={{ backgroundImage: `url(${info.img})` }}
                    className="modal-window__img"
                >
                </div>
            );
            break;
        case "none":
            modalWindowsContent = <></>;
            break;
        default:
            modalWindowsContent = <></>;
            break;
    }

    return (
        <>
            <div className="plate-card">
                <div className="plate-card__info">
                    <div className="plate-card__name" onClick={() => setModalWindowMode("info")}>
                        {name}
                    </div>
                    <div className="plate-card__middle-info">
                        {/* <div
                            className="plate-card__img"
                            style={{ backgroundImage: `url(${info.img})` }}
                            onClick={() => setModalWindowMode("img")}
                        >
                        </div> */}
                    </div>
                    <div className="plate-card__price">{info.price}р.</div>
                </div>
                <div className="plate-card__order">
                    <div className="plate-card__counter">{counter}</div>
                    <ImageButton type="remove" action={() => updateOrderPlate(info.id, info.price, "decr")} disabled={counter === 0} mr={10} />
                    <ImageButton type="add" action={() => updateOrderPlate(info.id, info.price, "incr")} />
                </div>
            </div>
            {modalWindowMode === "none" ? null : <ModalWindow onClose={closeModalWindow}>{modalWindowsContent}</ModalWindow>}
        </>
    );
}

export default PlateCard;