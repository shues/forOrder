import type React from "react";
import type { ICategoryInfo, IPlateInfo } from "./data";
import type { ReactNode } from "react";

export interface IPageWrapper {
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
}

export interface IMenu {

}

export interface IMenuCategory {
    info: ICategoryInfo,
    children: React.ReactNode,
}

export interface IPlateCard {
    info: IPlateInfo;
}

export interface IImageButton {
    type: "add" | "remove";
    action: () => void;
    disabled?: boolean;
    size?: "normal" | "small";
    ml?: number;
    mr?: number;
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