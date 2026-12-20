import React from "react";
import { useCart, useDispatchCart } from "../components/ContextReducer";
// import trash from "../trash.svg";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  let data = useCart();
  let dispatch = useDispatchCart();
  const navigate = useNavigate();
  if (data.length === 0) {
    return (
      <div>
        <div className="m-5 w-100 text-center fs-3" >Your Cart is Empty!</div>
        <button className="btn btn-empty-cart bg-success w-5 h-2 m-5" onClick={() => navigate("/")} style={{ color: 'red', width: '800px', height: '50px', fontSize: '20px', margin: '300px', display: 'block' }}>
          Go to Home Page
        </button>
      </div>

    );
  }

  const handleCheckOut = async () => {
    let userEmail = localStorage.getItem("userEmail");

    // console.log("User Email: ", userEmail);
    console.log("Local Storage email: ", localStorage.getItem("userEmail"));
    let response = await fetch("http://localhost:5002/api/orderData", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        order_data: data,
        email: userEmail,
        order_date: new Date().toDateString(),
      }),
    });
    console.log("Order Response in Cart.js: ", response.status);
    if (response.status === 200) {
      dispatch({ type: "DROP" });
    }
  };

  let totalPrice = data.reduce((total, food) => total + food.price, 0);

  return (
    <div>
      <div className="container m-auto mt-5 table-responsive table-responsive-sm table-reaponsive-md ">
        <table className="table table-hover ">
          <thead className=" text-success fs-4">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Name</th>
              <th scope="col">Quantity</th>
              <th scope="col">Option</th>
              <th scope="col">Amount</th>
              <th scope="col"></th>
            </tr>
            {/* tr-tabel row, th-tabel header, td-tabel data */}
          </thead>
          <tbody>
            {data.map((food, index) => (
              <tr>
                <th scope="row">{index + 1}</th>
                <td>{food.name}</td>
                <td>{food.qty}</td>
                <td>{food.size}</td>
                <td>{food.price}</td>
                <td>
                  <button type="button" className="btn p-0">
                    <i
                      className="bi bi-trash-fill"
                      onClick={() => {
                        dispatch({ type: "REMOVE", index: index });
                      }}
                    ></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div>
          <h1 className="fs-2">Total Price: {totalPrice}/-</h1>
        </div>
        <div>
          <button className="btn bg-success mt-5" onClick={handleCheckOut}>
            {" "}
            Check Out
          </button>
        </div>
      </div>
    </div>
  );
}

// export default Cart;
