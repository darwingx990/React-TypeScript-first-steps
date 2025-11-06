import ItemsCounter from "./ItemsCounter";

export default function ShoppingCart() {
    return (
        <>
            <h1 style={{
                marginLeft: 200,
                display: "flex",
            }}>Shopping Cart</h1>

            <ItemsCounter name="Nike Sneakers" quantity={5} />
            <ItemsCounter name="Green Deportive Shorts" quantity={8} />
            <ItemsCounter name="Sun Glasses" quantity={2} />
            <ItemsCounter name="White T-Shirt" quantity={8} />
            <ItemsCounter name=" SMall SchoolBag" quantity={1} />
            <ItemsCounter name="Play Station 4" quantity={1} />
        </>
    )
}