import Product from "./Product"
import products from '/src/data/productsData.js'
import '/src/styles/Product.css'

function ProductList() {
    
    const productList = products.map((product)=>{
        return (
            <Product 
                key={product.id}
                {...product}
            />
        )
    })

    return (
        <main className='Products'>
            {productList}
        </main>
    )
}







export default ProductList