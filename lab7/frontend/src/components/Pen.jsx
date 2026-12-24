const Pen = (props) => {
  const { picUrl, company, name, price, quantity, rating } = props.pen;
  return (
    <div>
      <img src={picUrl} alt={name || company} />
      <h2>{name}</h2>
      <h3>{company}</h3>
      <h4>Rs. {price}</h4>
      <p>Quantity: {quantity}</p>
      <p>⭐ {rating}</p>
    </div>
  );
};

export default Pen;
