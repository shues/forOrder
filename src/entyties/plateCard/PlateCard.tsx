import React from "react";
import type { IPlateCard } from "../../types/components";
import ImageButton from "../imageButton/ImageButton";
import "./PlateCard.css";
import { AppContext } from "../../contexts/AppContext";

const PlateCard: React.FC<IPlateCard> = ({ info }) => {

    const [opened, setOpened] = React.useState<boolean>(false);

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


    function openPlate() {
        setOpened(prev => {
            if (counter === 0) {
                return !prev;
            }
            return prev;
        });
    }

    return (
        <>
            <div className="plate-card" onClick={openPlate}>
                <div className="plate-card__info">
                    <div className="plate-card__name">
                        {info.name}
                    </div>

                    <div className="plate-card__price">{info.price}р.</div>
                </div>
                {
                    (counter > 0 || opened) ?
                        <div className="plate-card__order">
                            <div className="plate-card__counter">{counter}</div>
                            <ImageButton type="remove" action={() => updateOrderPlate(info.id, info.price, "decr")} disabled={counter === 0} mr={10} />
                            <ImageButton type="add" action={() => updateOrderPlate(info.id, info.price, "incr")} />
                        </div> :
                        null
                }
            </div>
        </>
    );
}

export default PlateCard;