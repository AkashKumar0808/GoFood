import React, { useState, useRef, useEffect } from "react";
// import { data } from "react-router-dom";
import { useDispatchCart, useCart } from "./ContextReducer";

export default function Card(props) {
  let dispatch = useDispatchCart();
  let data = useCart();
  let options = props.food.options[0];
  let priceOptions = Object.keys(options);
  const priceRef = useRef();
  const [qty, setqty] = useState(1);
  const [size, setSize] = useState(" ");
  const handleAddToCArt = async () => {
    let food = [];
    for (const item of data) {
      if (item.id === props.food._id) {
        food = item;
        break;
      }
    }
    if (food !== []) {
      if (food.size === size) {
        await dispatch({
          type: "UPDATE",
          id: props.food._id,
          price: FinalPrice,
          qty: qty});
        return;
      }
    
    else if (food.size !== size){

      await dispatch({
        type: "ADD",
        id: props.food._id,
        name: props.food.name,
        price: FinalPrice,
        qty: qty,
        size: size,
      });
      return;
      
    }
    await dispatch({
      type: "ADD",
      id: props.food._id,
      name: props.food.name,
      price: FinalPrice,
      qty: qty,
      size: size,
    });

    // await console.log(data);
  }
  };
  let FinalPrice = qty * parseInt(options[size]);
  useEffect(() => {
    setSize(priceRef.current.value);
  }, []);

  return (
    <div>
      <div>
        <div
          className="card mt-3"
          style={{ width: "18rem", maxHeight: "360px" }}
        >
          <img
            src={props.food.img}
            className="card-img-top"
            alt="..."
            style={{ height: "10rem", objectFit: "fill" }}
          />
          <div className="card-body">
            <h5 className="card-title">{props.food.name}</h5>
            <div className="container w-100">
              {
                //select required quantity
              }
              <select
                className="m-2 h-100 bg-success rounded"
                onChange={(e) => setqty(e.target.value)}
              >
                {Array.from(Array(6), (e, i) => {
                  return (
                    <option key={i + 1} value={i + 1}>
                      {" "}
                      {i + 1}{" "}
                    </option>
                  );
                })}
              </select>

              <select
                className="m-2 h-100 bg-success rounded"
                ref={priceRef}
                onChange={(e) => setSize(e.target.value)}
              >
                {priceOptions.map((data) => {
                  return (
                    <option key={data} value={data}>
                      {data}
                    </option>
                  );
                })}
              </select>
              <div className="d-inline h-100 fs-4">
                Total Price: ₹{FinalPrice}
              </div>
            </div>
          </div>
          <hr></hr>
          <button
            className={"btn btn-success justify-center ms-2"}
            onClick={handleAddToCArt}
          >
            Add to Cart
          </button>
        </div>
      </div>

      <div></div>
    </div>
  );
}
