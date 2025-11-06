interface Props {
    name: string,
    quantity?: number;
};

export default function ItemsCounter({ name, quantity }: Props) {
    return (
        <section style={{
            display: "flex",
            gap: 20,
            margin: 20,
            // border: "red, solid"
        }}>
            <span style={{
                width: 300
            }}> {name} </span>
            <button
                onClick={() => {
                    console.log("Click Button! " + name);
           
                }}
            >-1</button>
            <span> {quantity} </span>
            <button>+1</button>
        </section >
    )
}