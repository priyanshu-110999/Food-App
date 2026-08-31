/* eslint-disable react/jsx-no-undef */
import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import Card from '../components/Card';

export default function Home() {
  const [search, setSearch] = useState('');
  const [foodCat, setFoodCat] = useState([]);
  const [foodItem, setFoodItem] = useState([]);
  const [loading, setLoading] = useState(true);
  const [carouselDimensions, setCarouselDimensions] = useState({ width: 700, height: 500 });

  useEffect(() => {
    const updateDimensions = () => {
      const screenWidth = window.innerWidth;
      let newWidth = 700; // Default width
      let newHeight = 500; // Default height

      if (screenWidth <= 768) {
        newWidth = 400; // Adjusted width for smaller screens
        newHeight = 300; // Adjusted height for smaller screens
      } else if (screenWidth <= 576) {
        newWidth = 300; // Adjusted width for extra-small screens
        newHeight = 200; // Adjusted height for extra-small screens
      }

      setCarouselDimensions({ width: newWidth, height: newHeight });
    };

    window.addEventListener('resize', updateDimensions);

    return () => {
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);
  const loadData = async () => {
    try {
      let response = await fetch("http://localhost:5000/api/foodData", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        }
      });

      response = await response.json();
      setFoodItem(response[0]);
      setFoodCat(response[1]);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <div> <Navbar /></div>
      <div><div id="carouselExampleFade" className="carousel slide carousel-fade d-flex justify-content-center" data-bs-ride="carousel" style={{ objectFit: "contain !important" }}>
        <div className="carousel-inner" id='carousel' style={{ height: carouselDimensions.height + 'px', width: carouselDimensions.width + 'px' }}>
          <div className="carousel-caption" style={{ zIndex: "10" }}>
            <div className="d-flex justify-content-center">
              <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" value={search} onChange={(e) => { setSearch(e.target.value) }} />
              {/*<button className="btn btn-outline-success text-white bg-sucess" type="submit">Search</button>*/}
            </div>
          </div>

          <div className="carousel-item active">
            <img src="https://source.unsplash.com/random/100×100?burger" className="d-block w-100 " style={{ filter: "brightness(30%)" }} alt="..." />
          </div>
          <div className="carousel-item">
            <img src="https://source.unsplash.com/random/100×100?pastry" className="d-block w-100" style={{ filter: "brightness(30%)" }} alt="..." />
          </div>
          <div className="carousel-item">
            <img src="https://source.unsplash.com/random/100×100?barbeque" className="d-block w-100" style={{ filter: "brightness(30%)" }} alt="..." />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button></div></div>
      <div className='container'>
        {loading ? (
          <div>Loading...</div>
        ) : (
          foodCat.length !== 0 ? (
            foodCat.map((data) => (
              <div key={data._id} className="row m-4">
                <div className="fs-3 m-3">
                  {data.CategoryName}
                  <hr />
                  <div className="fs-3 m-3 d-flex flex-row">

                    {foodItem.length !== 0 ?
                      foodItem
                        .filter((item) => (item.CategoryName === data.CategoryName) && (item.name.toLowerCase().includes(search.toLocaleLowerCase())))
                        .map((filterItems) => (
                          <div key={filterItems._id} className="col-12 col-md-6 col-lg-4 ">
                            <Card foodName={filterItems.name}
                              options={filterItems.options[0]}
                              imgSrc={filterItems.img}></Card>
                          </div>
                        ))
                      : <div>No such Data Found</div>
                    }</div>
                </div>
              </div>
            ))
          ) : (
            <div>No categories found</div>
          )
        )}
      </div>
      <Footer />
    </div>
  );
}