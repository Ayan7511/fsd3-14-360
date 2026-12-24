import { useState } from "react";
import Book from "./components/Book";
import Fruit from "./components/Fruit";
import Pen from "./components/Pen";
import Event from "./components/Event";
import { Books } from "./data/Books";
import { Pens } from "./data/Pens";

const MyButton = () => {
  const [count, setCount] = useState(0);

  const handleSubmit = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <button
      type="button"
      onClick={handleSubmit}
      className="bg-black text-white text-xl rounded-md m-4 px-4 py-2"
    >
      Submitted ({count})
    </button>
  );
};

export default function App() {
  return (
    <>
      <MyButton />
      <Event />
      <Fruit />
      <div className="cards">
        {Books.map((book, index) => (
          <Book key={`${book.bname}-${index}`} book={book} />
        ))}
      </div>
      <div className="cards">
        {Pens.map((pen, index) => (
          <Pen key={`${pen.company}-${index}`} pen={pen} />
        ))}
      </div>
    </>
  );
}
