import React from "react";

export default function Carousal() {
  return (
    <div>
      <div
        id="carouselExampleControls"
        className="carousel slide"
        data-bs-ride="carousel"
        style={{ objectFit: "contain !important" }}
      >
        <div className="carousel-inner" id="carousel">
          <div className="carousel-Caption" style={{ zIndex: "10" }}>
            <form className="d-flex">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button
                className="btn btn-outline-success text-white bg=successful"
                type="submit"
              >
                Search
              </button>
            </form>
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
  );
}
