import type { IMenuCategory } from "../../types/components";
import "./MenuCategory.css";

const MenuCategory: React.FC<IMenuCategory> = ({ info, children }) => {

    return (
        <div className="menu__category">
            <div className="menu__category-name">{info.name}</div>
            <div className="menu__plates">
                {children}
            </div>
        </div>
    );
}

export default MenuCategory;