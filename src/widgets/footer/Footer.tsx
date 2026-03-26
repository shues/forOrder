import React from "react";
import type { IFooter } from "../../types/components";
import "./Footer.css";
// import { AppContext } from "../../contexts/AppContext";
// import Link from "../../entyties/link/Link";

const Footer: React.FC<IFooter> = ({ children }) => {

    // const { order, plates } = context;

    // if (order.status === "init") {
    //     const selectedPlates = order.plates.filter(plate => plate.count > 0);
    //     if (selectedPlates.length > 0) {
            
    //         let totalSum = 0;

    //         selectedPlates.forEach(plate => {
    //             if (plate.count > 0) {
    //                 const needPlate = plates.find(plate_ => plate_.id === plate.id);
    //                 if (needPlate !== undefined) {
    //                     totalSum += needPlate.price * plate.count;
    //                 }
    //             }
    //         });

    //         return (
    //             <div className="footer" >
    //                 <div className="footer__caption">{`Общая сумма ${totalSum}р.`}</div>
    //                 {onCheckOrder !== undefined ?
    //                     <Link caption="Далее" action={onCheckOrder} /> : null
    //                 }
    //             </div>
    //         );
    //     }
    // }


    return (
        <div className="footer">
            {children}
        </div>
    );
}

export default Footer;