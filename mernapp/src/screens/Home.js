import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Card from "../components/Card";
// import Carousal from "../components/Carousal";

export default function Home() {
  const [Search, setSearch] = useState("");
  const [foodCat, setFoodCat] = useState([]);
  const [foodItem, setFoodItem] = useState([]);

  const loadData = async () => {
    console.log("fetching foodData");
    try {
      // let response1 = await fetch("http://localhost:5002/", {
      // method: "GET",
      // });
      // response1 = await response1.json();
      // console.log("food Cat in Home.js",response1);
      let response = await fetch("http://localhost:5002/apis/foodData", {
        method: "GET",
      });




      response = await response.json();
      console.log("food Cat in Home.js", response);

      setFoodItem(response[0]);
      setFoodCat(response[1]);
      console.log(response[0], response[1]);
    }
    catch (error) {
      console.log("Error in fetching foodData", error);
    }
  };


  useEffect(() => {
    console.log("hi");
    loadData();
  }, []);

  return (
    <div>
      <div>
        <Navbar />
      </div>
      <div>
        <div
          id="carouselExampleControls"
          className="carousel slide"
          data-bs-ride="carousel"
          style={{ objectFit: "contain !important" }}
        >
          <div className="carousel-inner" id="carousel">
            <div className="carousel-Caption" style={{ zIndex: "10" }}>
              <div className="d-flex justify-content-center">
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Search"
                  aria-label="Search" value={Search} onChange={(e) => { setSearch(e.target.value) }}
                />
                {/* <button
                  className="btn btn-outline-success text-white bg=successful"
                  type="submit"
                >
                  Search
                </button> */}
              </div>
              <img
                src="https://www.google.com/imgres?q=burger%20king%5C&imgurl=https%3A%2F%2Fcdn.prod.website-files.com%2F631b4b4e277091ef01450237%2F65947cd2a2c28c35b5ca6fb1_Whopper%2520w%2520Cheese.png&imgrefurl=https%3A%2F%2Fnews.bk.com%2Fmedia-assets%2Fmenu-item-and-campaign-images&docid=LSZ2mY4X4HE02M&tbnid=ak-aus34V01rQM&vet=12ahUKEwjemPfVkPyUAxWxSWwGHSVBDI0QnPAOegQIExAB..i&w=800&h=485&hcb=2&ved=2ahUKEwjemPfVkPyUAxWxSWwGHSVBDI0QnPAOegQIExAB"
                className="d-block w-100"
                style={{ filter: "brightness(30%)" }}
                alt="burger"
              />
            </div>
            <div className="carousel-item">
              <img
                src="https://source.unsplash.com/random/900x700/?pastery"
                className="d-block w-100"
                style={{ filter: "brightness(90%)" }}
                alt="..."
              />
            </div>
            <div className="carousel-item">
              <img
                src="https://source.unsplash.com/random/900x700/?barbeque"
                className="d-block w-100"
                style={{ filter: "brightness(30%)" }}
                alt="..."
              />
              9
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleControls"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next "
            type="button"
            data-bs-target="#carouselExampleControls"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
      <div className="container">
        {
          //spelling mistake
          // category in food items
          // catagory in food category
          // both are not same
          foodCat.length !== 0
            ? foodCat.map((data) => {
              return (
                <div key={data._id} className="row m-3">
                  <div className="fs-3 m-3">
                    {data.CatagoryName}
                  </div>
                  <hr />
                  {foodItem.length !== 0 ? (
                    foodItem
                      .filter(
                        (item) => (item.CategoryName === data.CatagoryName) && (item.name.toLowerCase().includes(Search.toLowerCase())))
                      .map((filterItems) => {
                        return (
                          <div
                            key={filterItems._id}
                            className="col-12 col-md-6 col-lg-3"
                          >
                            <Card
                              food={filterItems}
                            ></Card>
                            {/* <h1>{filterItems.CategoryName}</h1> */}
                          </div>
                        );
                      })
                  ) : (
                    <div> NO such Data Found</div>
                  )}
                </div>
              );
            })
            : []
        }
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
}
