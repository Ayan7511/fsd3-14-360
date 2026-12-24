
import { useState } from "react";
import SeriesList from "./components/SeriesList.jsx";
import Mybutton from "./components/Mybutton.jsx";
import Products from "./components/Products.jsx";


export default function App() {
  // let counter = 1;
  // const [counter, setCounter] = useState(10);

  // function handleClick() {
  //   counter++;
  //   setCounter(counter + 1);
  //   console.log("Counter: ", counter);
  // }

  return (
    <>
      <Mybutton />
      <Mybutton />
      <Mybutton />
      <Mybutton />
      <Products/>
    </>
  );
}
