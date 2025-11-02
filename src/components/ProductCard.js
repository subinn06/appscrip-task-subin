import React from "react";
import { Heart } from "lucide-react";

const ProductCard = ({ product = {} }) => {
    const { id, title, image, price, rating } = product;
    const isOutOfStock = id % 3 === 1;
    const isNew = id % 5 === 0;

    return (
        <article className={`product-card ${isOutOfStock ? "oos" : ""}`}>
            {isNew && <div className="card-badge left">NEW PRODUCT</div>}

            <div className="image-wrap">
                <img src={image || "/assets/placeholder.png"} alt={`Image of ${title}`} loading="lazy" />
                {isOutOfStock && <div className="oos-badge">OUT OF STOCK</div>}
            </div>

            <h3 className="card-title">{title}</h3>

            <div className="meta-row">
                <div className="price-note">Sign in or Create an account to see pricing</div>
                <button className="icon-btn" aria-label="Add to wishlist">
                    <Heart size={20} />
                </button>
            </div>
        </article>
    );
}

export default ProductCard;