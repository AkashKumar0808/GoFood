import React, { Children, createContext, useContext, useReducer } from "react";

//creating a global cart state using React Context and useReducer
const CartStateConext = createContext();
const CartDispatchContext = createContext();
//state = current cart data, dispatch = function used to update the cart
const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        {
          id: action.id,
          name: action.name,
          price: action.price,
          qty: action.qty,
          size: action.size,
          img: action.img,
        },
      ];
    //...state Copies all existing cart items.
    case "REMOVE":
      let newArr = [...state];
      newArr.splice(action.index, 1);
      return newArr;
    case "UPDATE":
      let arr = [...state];
      console.log("STATE IN CONTEXT REDUCER ",state);
      arr.find((food, index) => {
        if (food.id === action.id) {
          console.log(food.qty,parseInt(action.qty),action.price,food.price);
          arr[index]={...food,qty: parseInt(action.qty)+food.qty,price: action.price + food.price};
        }
        return arr;
      });
      return arr;
    case "DROP":
      let emptyArray = [];
      return emptyArray;

    default:
      console.log("error in Reduser from ContextReducer.js");

  }
  return state;
};

export const Cartprovider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, []);
  //useReducer returns array
  return (
    <CartDispatchContext.Provider value={dispatch}>
      <CartStateConext.Provider value={state}>
        {children}
      </CartStateConext.Provider>
    </CartDispatchContext.Provider>
  );
};

export const useCart = () => useContext(CartStateConext);
export const useDispatchCart = () => useContext(CartDispatchContext);
