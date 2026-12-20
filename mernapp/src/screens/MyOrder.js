import React, { useEffect, useState } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function MyOrders() {
  const [orderData, setOrderData] = useState([]);

  const fetchMyOrder = async () => {
    console.log(localStorage.getItem("userEmail"), "in MyOrder.js");
    try {
      await fetch("http://localhost:5002/api/myorderData", {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: localStorage.getItem("userEmail")
      })


      }).then(async (res) => {
        let response = await res.json();

        console.log("Response in My Orders : ", response);
        setOrderData(response.orderData.order_data);
        console.log("User order list in My Orders : ", orderData);
      });
      // await fetch("http://localhost:5002/api/myorders", {
      //   method: "GET"
      // }).then(async (res) => {
      //   let response = await res.json();
      //   console.log("Response in My Orders : ", response);
      //   // setOrderData(response.orders);
      //   // console.log("User order list in My Orders : ", orderData);
      // })


    } catch (error) {
      console.log("Error in fetching order data:", error);
    }
  }

  useEffect(() => {
    fetchMyOrder();

  }, []);
  useEffect(() => {
    console.log("Updated orderData:", orderData);
  }, [orderData]);

  return (
    <>
      <div>
        <Navbar />
      </div>
      {/*
      <div className="container">
        <div className="row">
          {orderData.length > 0
            ? orderData.map((data) => {
                return data.orderData
                  ? data.orderData.order_data
                      .slice(0)
                      .reverse()
                      .map((item) => {
                        return item.map((arrayData) => {
                          return (
                            <div>
                              {arrayData.Order_data ? (
                                <div className="m-auto mt-5">
                                  {(data = arrayData.Order_data)}
                                  <hr />
                                </div>
                              ) : (
                                <div className="col-12 col-md-6 col-lg-3">
                                  <div
                                    className="card mt-3"
                                    style={{
                                      width: "16rem",
                                      maxHeight: "360px",
                                    }}
                                  >
                                     <img src={arrayData.img} className="card-img-top" alt="..." style={{height:"120px"}}></img> 
                                    <div className="card-body">
                                      <h5 className="card-title">
                                        {arrayData.name}
                                      </h5>
                                      <div
                                        className="container w-100 p-0"
                                        style={{ height: "38px" }}
                                      >
                                        <span className="m-1">
                                          {arrayData.qty}
                                        </span>
                                        <span className="m-1">
                                          {arrayData.size}
                                        </span>
                                        <span className="m-1">{data}</span>
                                        <div className="d-inline ms-2 h-100 w-20 fs-5">
                                          ₹{arrayData.price}/-
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        });
                      })
                  : null;
              })
            : <h1>Orders list is empty</h1>}
        </div>
      </div> */}
      <div className="container mt-4">
        {orderData.map((order, index) => {
          // Skip anything that isn't an array
          if (!Array.isArray(order)) return null;

          return (
            <div key={index} className="mb-5">
              <h5>Order {index}</h5>

              <table className="table table-bordered table-striped">
                <thead className="table-dark">
                  <tr>
                    <th>Name</th>
                    <th>Quantity</th>
                    <th>Size</th>
                    <th>Price</th>
                  </tr>
                </thead>

                <tbody>
                  {order.map((item, i) => (
                    <tr key={i}>
                      <td>{item.name}</td>
                      <td>{item.qty}</td>
                      <td>{item.size}</td>
                      <td>₹{item.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>

      <div>
        <Footer />
      </div>
    </>
  );
}
