import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./component/Home";
import Login from "./component/Login";
import Signup from "./component/Signup";
import Track from "./component/Track";
import Insights from "./component/Insights";
import Bmi from "./component/Bmi";
import Remainder from "./component/Remainder";
import Product from "./component/Product";
import Protection from "./component/Protection";
import Sup from "./component/Sup";
import Sup1 from "./component/Sup1";
import Sup2 from "./component/Sup2";
import Review from "./component/Review";
import Buy from "./component/Buy";
import Clean from "./component/Clean";
import Cleanbuy from "./component/Cleanbuy";
import Cle from "./component/Cle";
import Cle2 from "./component/Cle2";
import Awareness from "./component/Awareness";
import Checkout from "./component/Checkout";
import Chatbot from "./component/Chatbot";
import Orders from "./component/Orders";
import Reminder from "./component/Reminder";
import Cancel from "./component/Cancel";




const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/track" element={<Track />} />
        <Route path="/insights" element={<Insights/>}/>
        <Route path="/bmi" element={<Bmi/>}/>
        <Route path="/remainder" element={<Remainder/>}/>
        <Route path="/product" element={<Product/>}/>
        <Route path="/protection" element={<Protection/>}/>
        <Route path="/sup" element={<Sup/>}/>
        <Route path="/sup1" element={<Sup1/>}/>
        <Route path="/sup2" element={<Sup2/>}/>
        <Route path="/review" element={<Review/>}/>
        <Route path="/buy" element={<Buy/>}/>
        <Route path="/clean" element={<Clean/>}/>
        <Route path="/cleanbuy" element={<Cleanbuy/>}/>
        <Route path="/cle" element={<Cle/>}/>
        <Route path="/cle2" element={<Cle2/>}/>
        <Route path="/awareness" element={<Awareness/>}/>
        <Route path="/checkout" element={<Checkout/>}/>
        <Route path="/chatbot" element={<Chatbot/>}/>
        <Route path="/Orders" element={<Orders />} />
        <Route path="/Reminder" element={<Reminder />} />
        <Route path="/Cancel" element={<Cancel />} />







 </Routes>
    </Router>
  );
};

export default App;
