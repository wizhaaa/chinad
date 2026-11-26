import React from "react";
import {Route, Switch} from "react-router-dom";

import Home from "./Pages/Home";
import MenuIndex from "./Pages/MenuIndex";
import Menu from "./Pages/Menu";
import Cart from "./Pages/Cart";
import Checkout from "./Pages/Checkout";
import Confirmation from "./Pages/Confirmation";
import Mocks from "./Pages/Mocks";

const Routes = () => {
  return (
    <div>
      <Switch>
        <Route exact path="/">
          <Home />
        </Route>
        <Route exact path="/menu">
          <MenuIndex />
        </Route>
        <Route exact path="/cart">
          <Cart />
        </Route>
        <Route exact path="/checkout">
          <Checkout />
        </Route>
        <Route exact path="/confirmation">
          <Confirmation />
        </Route>
        <Route exact path="/mocks">
          <Mocks />
        </Route>
        {/* dynamic category page — :category gets passed to Menu */}
        <Route exact path="/menu/:category">
          <Menu />
        </Route>

        {/* === BACK-COMPAT — old /v2 URLs redirect-feel by rendering same component === */}
        <Route exact path="/v2"><Home /></Route>
        <Route exact path="/v2/menu"><MenuIndex /></Route>
        <Route exact path="/v2/cart"><Cart /></Route>
        <Route exact path="/v2/checkout"><Checkout /></Route>
        <Route exact path="/v2/confirmation"><Confirmation /></Route>
        <Route exact path="/v2/mocks"><Mocks /></Route>
        <Route exact path="/v2/menu/:category"><Menu /></Route>
      </Switch>
    </div>
  );
};

export default Routes;
