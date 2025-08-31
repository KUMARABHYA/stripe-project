import React from "react";
import { useNavigate } from "react-router-dom";
import "./Product.scss";

const Product = ({ data, id }) => {
    console.log(data, "data", id, "id");
    
    const navigate = useNavigate();
    
    if (!data || !data.img) {
        console.log("abhya");
        
        return null; 
    }
    
    const imgUrl = data.img[0].url;
    
    return (
        <div
            className="product-card"
            onClick={() => navigate("/product/" + id)}
        >
            <div className="thumbnail">
                <img
                    src={
                        process.env.REACT_APP_DEV_URL +
                        imgUrl
                    }
                    alt={data.title || "Product"}
                />
            </div>
            <div className="prod-details">
                <span className="name">{data.title || "Product"}</span>
                <span className="price">&#8377;{data.price || 0}</span>
            </div>
        </div>
    );
};

export default Product;
