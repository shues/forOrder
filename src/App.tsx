import React, { type ReactNode } from 'react'
import './App.css'
import Api from './api/Api';
import type { ICategoryInfo, IClientInfo, IOrderInfo, IPlateInfo, IStatus } from './types/data';
import { AppContext } from './contexts/AppContext';
import { type TAppMode, type TDirection, type TOrderPayment, type TOrderStatus, type TOrderTime, type TOrderType } from './types/types';
import Start from './pages/start/Start';


function App() {

  const initOrder: IOrderInfo = {
    id: 0,
    client_id: 0,
    number: "",
    sum: 0,
    plates: [],
    status: "init",
    data: "",
    type: "hall",
    for_time: "",
    for_date: "today",
    sheduled: false,
    method_of_payment: "cash",
    status_of_payment: 0,
    phone: "",
    address: "",
    comment: "",
  }

  const [categories, setCatgories] = React.useState<ICategoryInfo[] | []>([]);
  const [plates, setPlates] = React.useState<IPlateInfo[] | []>([]);

  const [clientInfo, setClientInfo] = React.useState<IClientInfo>({ id: 0, name: "" });

  const [order, setOrder] = React.useState<IOrderInfo>(initOrder);

  const [theme, setTheme] = React.useState<string>("");

  const [currentPage, setCurrentPage] = React.useState<ReactNode>(<Start />);

  const [appMode, setAppMode] = React.useState<TAppMode>("init");

  const [statuses, setStatuses] = React.useState<IStatus[] | []>([])

  React.useEffect(() => {

    Api.Statuses.load(res => {
      if (res.ok) {
        setStatuses(res.data);
      } else {
        throw new Error(res.error);
      }
    })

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




  function updateTheme(s: string) {
    setTheme(s);
  }

  function updateCurrentPage(n: ReactNode) {
    setCurrentPage(n);
  }

  function updateOrderPlate(id: number, price: number, direction: TDirection) {
    setOrder(prev => {
      const mass = prev.plates.filter(plate => plate.id === id);
      // console.log(prev, mass, id, direction);
      // debugger;
      if (mass.length > 0) {
        return Object.assign({}, prev, {
          plates: prev.plates.map(plate => {
            if (plate.id === id) {
              if (direction === "incr") {
                return Object.assign({}, plate, { count: plate.count + 1 });
              }
              return Object.assign({}, plate, { count: plate.count - 1 });
            }
            return plate;
          }).filter(plate => plate.count > 0)
        })
      } else {
        return Object.assign({}, prev, { plates: [...prev.plates, { id, count: 1, price: price }] });
      }
    })
  }

  function updateOrderProperty(property: string, value: TOrderStatus | TOrderType | TOrderTime | boolean | TOrderPayment) {
    setOrder(prev => Object.assign({}, prev, { [property]: value }));
  }

  function updateOrder(order: IOrderInfo) {
    setOrder(order);
  }

  function resetOrder() {
    setOrder(initOrder);
  }

  function updateAppMode(m: TAppMode) {
    setAppMode(m);
  }


  return (
    <>
      <AppContext.Provider value={{ theme, clientInfo, order, plates, categories, appMode, statuses, updateTheme, updateCurrentPage, updateOrderPlate, updateOrderProperty, updateOrder, resetOrder, updateAppMode }}>
        <div className={'app app_' + clientInfo.id}>
          {currentPage}
        </div>
      </AppContext.Provider>
    </>
  )
}

export default App
