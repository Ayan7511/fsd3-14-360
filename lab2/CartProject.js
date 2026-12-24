import readline from "readline/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { stdin, stdout } from "process";
import { readFile, writeFile } from "fs/promises";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Database using file starts
const FILE = path.join(__dirname, "product.json");

const getCart = async () => {
  try {
    const data = await readFile(FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
};

const saveCart = async (cart) => {
  await writeFile(FILE, JSON.stringify(cart, null, 2));
};

const addToCart = async (product) => {
  if (
    !Number.isFinite(product.id) ||
    !product.name ||
    !Number.isFinite(product.price) ||
    product.price < 0 ||
    !Number.isFinite(product.qty) ||
    product.qty <= 0
  ) {
    console.log("Invalid product details. Provide id,name,price(>=0),qty(>0).");
    return;
  }

  const cart = await getCart();
  const isFoundInCart = cart.find((item) => item.id === product.id);

  if (isFoundInCart) {
    isFoundInCart.qty += product.qty;
    console.log(`${isFoundInCart.name} quantity increased by ${product.qty}`);
  } else {
    cart.push(product);
    console.log(`${product.name} added to cart`);
  }

  await saveCart(cart);
};

const displayCart = async () => {
  const cart = await getCart();

  if (cart.length === 0) {
    console.log("🛒 Cart is empty");
    return;
  }

  console.table(cart);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  console.log(`Total payable amount Rs. ${total}`);
};

const removeProduct = async (pid) => {
  const cart = await getCart();
  const isFoundInCart = cart.find((item) => item.id === pid);
  let x = cart.length;
  const newProduct = cart.filter((item) => item.id !== pid);
  let y = newProduct.length;
  if (x > y) {
    console.log(`Product with id ${pid} is removed from cart`);
    await saveCart(newProduct);
  } else {
    console.log(`Product with id ${pid} not found in cart`);
  }
};

const updateQuantity = async (pid, option = "-") => {
  const cart = await getCart();
  const isFoundInCart = cart.find((item) => item.id === pid);

  if (isFoundInCart) {
    if (option === "+") {
      isFoundInCart.qty += 1;
    } else if (option === "-") {
      if (isFoundInCart.qty <= 1) {
        await removeProduct(pid);
        return;
      }
      isFoundInCart.qty -= 1;
    } else {
      console.log("Invalid option. Use '+' or '-'.");
      return;
    }
    await saveCart(cart);
    console.log(`${isFoundInCart.name} quantity updated 🛒`);
  } else {
    console.log(`Product with ID ${pid} not found`);
  }
};

const main = async () => {
  let choice;
  const cin = readline.createInterface({
    input: stdin,
    output: stdout,
  });

  do {
    console.log("\nWelcome to Amazon Shopping 🛒");
    console.log("1. Show Cart");
    console.log("2. Add Product");
    console.log("3. Remove Product");
    console.log("4. Update Quantity");
    console.log("5. Checkout");

    choice = await cin.question("Enter your choice: ");

    switch (Number(choice)) {
      case 1:
        await displayCart();
        break;

      case 2:
        const item = await cin.question("Enter id,name,price,qty: ");
        const [id, name, price, qty] = item.split(",").map((p) => p.trim());

        await addToCart({
          id: Number(id),
          name,
          price: Number(price),
          qty: Number(qty),
        });
        break;

      case 3:
        let pid = await cin.question("Enter product id: ");
        await removeProduct(Number(pid));
        break;

      case 4:
        let pid2 = await cin.question("Enter product id and option(+ or -): ");
        const [pidVal, option] = pid2.split(",").map((p) => p.trim());
        await updateQuantity(Number(pidVal), option);
        break;

      case 5:
        console.log("Checkout");
        break;

      default:
        console.log("Invalid Choice! Try again ⚔️");
    }
  } while (Number(choice) !== 5);

  cin.close();
};

main();
