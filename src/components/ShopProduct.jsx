import productsData from "../data/productsData"
import { useEffect, useState } from "react"
export default function ShopProduct (){
    const [isHover,setIsHover] = useState(false)
    const imageBackground_1 = productsData.map(product => product.images[0])
    const imageBackground_2 = productsData.map(product => product.images[0])
    return (
        <div 
            className="shopProduct"
            onMouseEnter={()=> setIsHover(true)} 
            onMouseLeave={()=> setIsHover(false)}  
        >
            <div 
                className="bc_image"
                style={{
                    backgroundImage : `url(${isHover ? imageBackground_2 : imageBackground_1})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    width: '100%',
                    height: '100%',
                }} 
                >

            </div>
        </div>
    )
}