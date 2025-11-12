import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../css_folder/floating_carts.css";
import "../css_folder/styles_home.css";

function SPCHeader() {
  return (
    <header>
      {/* 🔸 Scrolling text banner */}
      <div id="scrolling_text" className="bg-warning py-2 fixed-top">
        <marquee
          behavior="scroll"
          direction="left"
          scrollAmount="5"
          x
          className="px-3"
        >
          Welcome to SPC Computer Hardware — My First Website! This project
          highlights my growing skills in HTML, CSS, JavaScript, UI design, and
          responsive front-end development. Dive into a clean and interactive
          layout where you can explore PC parts, search products, and enjoy
          smooth animations. More features coming soon!
        </marquee>
      </div>

      {/* 🔹 Navigation Bar */}
      <nav id="navbar1" className="navbar navbar-expand-md bg-light mt-5">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">
            <img
              src={new URL("../image/SPC-Logo.png", import.meta.url).href}
              alt="Logo"
              className="img-fluid ps-3"
              style={{ height: "35px" }}
            />
          </a>

          <button
            className="navbar-toggler me-3"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent1"
          >
            <span className="navbar-toggler-icon" id="navbar1_toggler"></span>
          </button>

          <div className="collapse navbar-collapse pt-2" id="navbarContent1">
            {/* 🔍 Search Form */}
            <form
              className="search-container d-flex justify-content-center mb-lg-2 mt-0 mb-0 mx-auto flex-wrap"
              role="search"
            >
              <input
                className="form-control w-100 w-md-50"
                type="text"
                id="search"
                placeholder="Search..."
              />
              <ul id="itemList" className="list-unstyled">
                <li>
                  <a href="#">CPU Cooling Fan</a>
                </li>
                <li>
                  <a href="#">Graphics Card</a>
                </li>
                <li>
                  <a href="#">Hard Disk</a>
                </li>
                <li>
                  <a href="#">Memory</a>
                </li>
                <li>
                  <a href="#">Motherboard</a>
                </li>
                <li>
                  <a href="#">PC Case</a>
                </li>
                <li>
                  <a href="#">Power Supply</a>
                </li>
                <li>
                  <a href="#">Processor AMD</a>
                </li>
                <li>
                  <a href="#">Processor INTEL</a>
                </li>
                <li>
                  <a href="#">Laptops</a>
                </li>
                <li>
                  <a href="#">Mobile Phone</a>
                </li>
                <li>
                  <a href="#">Tablet</a>
                </li>
                <li>
                  <a href="#">Desktop</a>
                </li>
                <li>
                  <a href="#">RAKK</a>
                </li>
                <li id="noResults" style={{ display: "none", color: "gray" }}>
                  No results found
                </li>
              </ul>
              <button
                className="mx-1 btn btn-outline-dark"
                type="submit"
                id="search-button"
              >
                Search
              </button>
            </form>

            {/* 🔸 Navbar Icons */}
            <ul className="navbar gap-lg-3 gap-sm-2 pt-3 pb-0 flex-nowrap justify-content-evenly list-unstyled">
              <li className="nav-item mx-1 gap-sm-2">
                <a href="#">
                  <img
                    src={new URL("../icons/about.png", import.meta.url).href}
                    className="img-fluid nav-icon"
                    alt="About"
                  />
                </a>
              </li>

              <li className="nav-item mx-1">
                <a href="#">
                  <img
                    className="img-fluid nav-icon"
                    title="Track your order"
                    src={
                      new URL("../icons/track_your_order.png", import.meta.url)
                        .href
                    }
                    alt="Track order"
                  />
                </a>
              </li>

              <li className="nav-item mx-1">
                <a href="#">
                  <img
                    className="img-fluid nav-icon"
                    title="Comment Page"
                    src={
                      new URL("../icons/comment_icon.png", import.meta.url).href
                    }
                    alt="Comment"
                  />
                </a>
              </li>

              <li className="nav-item mx-1" id="loginBtn">
                <a href="#">
                  <img
                    className="img-fluid nav-icon"
                    title="Log-in"
                    src={new URL("../icons/log_in.png", import.meta.url).href}
                    alt="Login"
                  />
                </a>
              </li>

              <li className="nav-item mx-1" id="signUpBtn">
                <a href="#">
                  <img
                    className="img-fluid nav-icon"
                    title="Sign-up"
                    src={new URL("../icons/sign_up.png", import.meta.url).href}
                    alt="Signup"
                  />
                </a>
              </li>

              <li className="nav-item mx-1">
                <a href="#" className="position-relative">
                  <img
                    className="wishlist_cart_button img-fluid nav-icon"
                    title="Wishlist"
                    src={new URL("../icons/wishlist.png", import.meta.url).href}
                    alt="Wishlist"
                  />
                  <span
                    id="wishlistCartCount"
                    className="position-absolute top-1 start-100 translate-middle badge rounded-pill bg-danger"
                  >
                    0
                  </span>
                </a>
              </li>

              <li className="nav-item mx-1">
                <a href="#" className="position-relative">
                  <img
                    className="cart_button img-fluid nav-icon"
                    title="Cart"
                    src={new URL("../icons/cart.png", import.meta.url).href}
                    alt="Cart"
                  />
                  <span
                    id="cartCount"
                    className="position-absolute top-1 start-100 translate-middle badge rounded-pill bg-danger"
                  >
                    0
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* 🔹 Navigation Bar 2 */}

      <nav id="navbar2" className="navbar navbar-expand-md">
        <div className="container-fluid">
          <button
            className="navbar-toggler me-3"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent2"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse position-relative"
            id="navbarContent2"
          >
            <ul className="navbar-nav nav-link2 w-100 gap-lg-5 gap-md-3 pt-md-3 pt-lg-2 flex-md-row flex-column justify-content-center">
              <li className="#">
                <a className="nav-link" href="#">
                  Home
                </a>
              </li>

              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Products
                </a>
                <ul className="dropdown-menu mt-1" style={{ width: "400px" }}>
                  <li>
                    <div className="row gap-1">
                      <div className="col-auto col-md-4 col-sm-3 mb-2">
                        <ul className="list-unstyled">
                          <li>
                            <a
                              className="dropdown-item fs-6"
                              href="#"
                              onClick={() => closeDropdown()}
                            >
                              <b className="text-success">Components</b>
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item fs-6"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              CPU Cooling
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item fs-6"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              Graphics Card
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item fs-6"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              Hard Disk
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item fs-6"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              Memory
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item fs-6"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              Motherboard
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item fs-6"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              PC Case
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item fs-6"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              Power Supply
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item fs-6"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              Processor AMD
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item fs-6"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              Processor INTEL
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item fs-6"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              Processor Tray
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item fs-6"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              Solid State Drive
                            </a>
                          </li>
                        </ul>
                      </div>

                      <div className="col-12 col-md-4 mb-2">
                        <ul className="list-unstyled">
                          <li>
                            <a
                              className="nav-link dropdown-item fs-6"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              <b className="text-success">
                                Laptop & Mobile Devices
                              </b>
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item fs-6"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              Chromebook
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item fs-6"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              Laptops
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item fs-6"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              Mobile Phone
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item fs-6 fs-sm-8"
                              href="items_page_folder/items_selection_page_sample.html"
                            >
                              Tablet
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <a
                  className="nav-link"
                  href="items_page_folder/desktop_page.html"
                >
                  Desktop
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="items_page_folder/laptop_page.html"
                >
                  Laptop
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="items_page_folder/powerd_by_msi.html"
                >
                  Powered by MSI
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="items_page_folder/build_a_pc_page.html"
                >
                  Build a PC
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="items_page_folder/rakk_page.html">
                  RAKK
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="items_page_folder/shopmate_page.html"
                >
                  SPC
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="items_page_folder/rewards_page.html"
                >
                  Rewards
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="items_page_folder/brands_page.html"
                >
                  Brands
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default SPCHeader;
