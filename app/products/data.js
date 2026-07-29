export async function getProducts() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();

    return data.map((user) => ({
        id: String(user.id),
        name: user.name,
    }));
}

export async function getProduct(id) {
    await new Promise(r => setTimeout(r, 2000))
    const products = await getProducts();
    return products.find((p) => p.id === id);
}