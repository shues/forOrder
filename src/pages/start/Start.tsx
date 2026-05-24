import React from "react";
import { AppContext } from "../../contexts/AppContext";
import Button from "../../entyties/button/Button";
import ButtonSet from "../../entyties/buttonSet/ButtonSet";
import PageWrapper from "../../widgets/pageWrapper/PageWrapper";
import "./Start.css";
import Menu from "../menu/Menu";
import type { TAppMode } from "../../types/types";
import Caption from "../../entyties/caption/Caption";

const Start: React.FC = () => {

    const context = React.useContext(AppContext);

    if (context === undefined) {
        throw new Error("badContext");
    }

    const { updateAppMode, updateCurrentPage } = context;

    function drawMenu(m: TAppMode) {
        updateAppMode(m);
        updateCurrentPage(<Menu />);
    }

    return (
        <PageWrapper position="center">

            <Caption value="Добро пожаловать" size="big" />
            <ButtonSet direction="column">
                <Button caption="Бизнес-ланч" action={() => { drawMenu("busines") }} filled={true} size="big" />
                <Button caption="Основное меню" action={() => { drawMenu("regular") }} filled={true} size="big" />
            </ButtonSet>
        </PageWrapper>
    )
}

export default Start;