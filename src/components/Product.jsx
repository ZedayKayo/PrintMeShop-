import React, { useState } from "react";
import '/src/styles/Product.css';

export default function Product(props) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const totalImages = props.images.length;

    const goToImage = (index) => {
        setCurrentImageIndex(index);
    };

    const goNext = () => goToImage((currentImageIndex + 1) % totalImages);
    const goPrev = () => goToImage((currentImageIndex - 1 + totalImages) % totalImages);

    return (
        <article className="product">
            <div className="productImageWrapper">
    <img
        className="productImage"
        src={props.images[currentImageIndex].image}
        alt="product"
    />
    <div className="imageFadeOverlay">
        <p className="fadeText">Swipe to view more</p>
    </div>
    {
        totalImages > 1 && (
            <>
                <button className="imgNav prev" onClick={goPrev}>‹</button>
                <button className="imgNav next" onClick={goNext}>›</button>
                <div className="dots">
                    {props.images.map((_, i) => (
                        <span
                            key={i}
                            className={`product-dot ${i === currentImageIndex ? 'product-dot-active' : ''}`}
                            onClick={() => goToImage(i)}
                        />
                    ))}
                </div>
            </>
        )
    }
</div>

            <section>
                <h2 className="productName">{props.name}</h2>
                <b className="productPrice">{props.price}</b>
                <span className="productCat">{props.category}</span>
                <span className={props.inStock ? 'inStock' : 'outStock'}>
                    {props.inStock ? 'In Stock' : 'Out Of Stock'}
                </span>
            </section>
        </article>
    );
}
