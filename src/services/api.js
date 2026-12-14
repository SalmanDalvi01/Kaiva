const BASE_URL = "https://dummyjson.com";

async function getProductsByCategory(category)
{
    const response = await fetch(`${BASE_URL}/products/category/${category}`);

    const data = await response.json();

    return data.products
}

async function getSingleProduct(id)
{
    const response = await fetch(`https://dummyjson.com/products/${id}`);

    const data = await response.json();

    return data
}

const check = getProductsByCategory();

export { BASE_URL , getProductsByCategory , getSingleProduct};