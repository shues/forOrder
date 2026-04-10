import React from "react";
import type { IPlateCard } from "../../types/components";
import ImageButton from "../imageButton/ImageButton";
import "./PlateCard.css";
import { AppContext } from "../../contexts/AppContext";

const PlateCard: React.FC<IPlateCard> = ({ info, showInfo }) => {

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


    function selectPlate() {
        if (counter === 0) {
            updateOrderPlate(info.id, info.price, "incr");
        }
    }

    return (
        <>
            <div className="plate-card" onClick={selectPlate}>
                <div className="plate-card__info">
                    <div className="plate-card__name">
                        {name}
                    </div>
                    <div className="plate-card__middle-info">
                        <ImageButton type="info" action={() => showInfo(info.id)} size="small" border={false} ml={5} />
                    </div>
                    <div className="plate-card__price">{info.price}р.</div>
                </div>
                {
                    counter > 0 ?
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