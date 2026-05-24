import type React from "react";
import type { ICategoryInfo, IOrderInfo, IPlateInfo } from "./data";
import type { ReactNode } from "react";
import type { TButtonSize, TCaptionSize, TImageButton } from "./types";

export interface IPageWrapper {
    position?: "center" | "top";
    children: React.ReactNode;
    footerContent?: React.ReactNode;
}

export interface IHeader {

}

export interface IFooter {
    children?: React.ReactNode;
}

export interface IContent {
    children: React.ReactNode;
    position: "center" | "top";
}

export interface IButtonSet {
    children: React.ReactNode;
    underline?: boolean;
    direction?: "row" | "column";
}

export interface IMenu {

}

export interface IMenuCategory {
    info: ICategoryInfo,
    children: React.ReactNode,
}

export interface IPlateCard {
    info: IPlateInfo;
    showInfo: (id: number) => void;
}

export interface IImageButton {
    type: TImageButton;
    action: () => void;
    disabled?: boolean;
    size?: "normal" | "small";
    ml?: number;
    mr?: number;
    border?: boolean;
}

export interface IButton {
    filled?: boolean;
    caption: string;
    action: () => void;
    disabled?: boolean;
    border?: boolean;
    size?: TButtonSize;
}

export interface IModalWindow {
    onClose: () => void;
    children: ReactNode;
}

export interface ILink {
    caption: string;
    action: () => void;
    disabled?: boolean;
}

export interface ICaption {
    value: string;
    size?: TCaptionSize;
}

export interface IOrderCard {
    order: IOrderInfo;
}