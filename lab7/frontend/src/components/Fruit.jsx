const products = [
  { title: "Cabbage", id: 1, isFruit: false },
  { title: "Potato", id: 2, isFruit: false },
  { title: "Banana", id: 3, isFruit: true },
  { title: "Apple", id: 4, isFruit: true },
];

const Fruit = () => {
  return (
    <ul>
      {products.map((item) => (
        <li key={item.id} style={{ color: item.isFruit ? "red" : "green" }}>
          {item.title}
        </li>
      ))}
    </ul>
  );
};

export default Fruit;
