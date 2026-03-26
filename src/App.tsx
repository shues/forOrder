import React, { type ReactNode } from 'react'
import './App.css'
import Api from './api/Api';
import type { ICategoryInfo, IClientInfo, IOrderInfo, IPlateInfo } from './types/data';
import { AppContext } from './contexts/AppContext';
import Menu from './pages/menu/Menu';
import type { TDirection, TOrderStatus } from './types/types';
import { getOrderIdFromLocaleStorage } from './service';
import OrderWait from './pages/orderWait/OrderWait';


function App() {

  const [categories, setCatgories] = React.useState<ICategoryInfo[] | []>([]);
  const [plates, setPlates] = React.useState<IPlateInfo[] | []>([]);

  const [clientInfo, setClientInfo] = React.useState<IClientInfo>({ id: 0, name: "" });

  const [order, setOrder] = React.useState<IOrderInfo>({ id: 0, client_id: 0, number: "", sum: 0, plates: [], status: "init", data: "" });

  const [theme, setTheme] = React.useState<string>("");

  const [currentPage, setCurrentPage] = React.useState<ReactNode>(<></>);

  React.useEffect(() => {
    if (document.location.hash !== '') {
      const hash = parseInt(document.location.hash.substring(1));
      if (!isNaN(hash)) {
        Api.Client.read(hash, res => {
          if (res.ok) {
            setClientInfo(res.data);
          }
        })
      }
    }
  }, []);

  React.useEffect(() => {
    if (clientInfo.id !== 0) {
      Api.Categories.load(clientInfo.id, res => {
        if (res.ok) {
          setCatgories(res.data);
        }
      });
      Api.Plates.load(clientInfo.id, res => {
        if (res.ok) {
          setPlates(res.data);
        }
      });
    }
  }, [clientInfo])

  React.useEffect(() => {
    if (categories.length > 0 && plates.length > 0) {
      const orderId = getOrderIdFromLocaleStorage();
      console.log(orderId);
      if (orderId === null || orderId === undefined) {
        setCurrentPage(<Menu />);
      } else {
        Api.Orders.read(parseInt(orderId), res => {
          if (res.ok) {
            setOrder(res.data);
            setCurrentPage(<OrderWait />);
          }
        })
      }
    }
  }, [categories, plates]);



  function updateTheme(s: string) {
    setTheme(s);
  }

  function updateCurrentPage(n: ReactNode) {
    setCurrentPage(n);
  }

  function updateOrderPlate(id: number, price: number, direction: TDirection) {
    setOrder(prev => {
      const mass = prev.plates.filter(plate => plate.id === id);
      console.log(prev, mass);

      if (mass.length > 0) {
        return Object.assign({}, prev, {
          plates: prev.plates.map(plate => {
            if (plate.id === id) {
              if (direction === "incr") {
                return Object.assign({}, plate, { count: ++plate.count });
              }
              return Object.assign({}, plate, { count: --plate.count });
            }
            return plate;
          })
        })
      } else {
        return Object.assign({}, prev, { plates: [...prev.plates, { id, count: 1, price: price }] });
      }
    })
  }

  function updateOrderStatus(status: TOrderStatus) {
    setOrder(prev => Object.assign({}, prev, { status: status }));
  }

  function updateOrder(order: IOrderInfo) {
    setOrder(order);
  }

  function resetOrder() {
    setOrder({ id: 0, client_id: 0, number: "", sum: 0, plates: [], status: "init", data: "" });
  }


  return (
    <>
      <AppContext.Provider value={{ theme, clientInfo, order, plates, categories, updateTheme, updateCurrentPage, updateOrderPlate, updateOrderStatus, updateOrder, resetOrder }}>
        <div className={'app app_' + clientInfo.id}>
          {currentPage}
        </div>
      </AppContext.Provider>
    </>
  )
}

export default App
