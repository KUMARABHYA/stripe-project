import React, { useContext } from "react";
import { Context } from "../../../utils/context";
import { MdClose } from "react-icons/md";

import "./CartItem.scss";
const CartItem = () => {
    const { cartItems, handleRemoveFromCart, handleCartProductQuantity } =
        useContext(Context);

    return (
        <div className="cart-products">
            {cartItems?.map((item) => (
                
                <div
                    className="search-result-item"
                    key={item.id}
                    onClick={() => {}}
                >
                                    {console.log(item, ">>>>>>>>>")}

                    <div className="image-container">
                        {(() => {
                            const imgUrl = item.img?.[0]?.url;
                            return imgUrl ? (
                                <img
                                    src={
                                        process.env.REACT_APP_DEV_URL +
                                        imgUrl
                                    }
                                    alt={item?.title}
                                />
                            ) : (
                                <div className="placeholder-image">No Image</div>
                            );
                        })()}
                    </div>
                    <div className="prod-details">
                        <span className="name">{item?.title}</span>
                        <MdClose
                            className="close-btn"
                            onClick={() => handleRemoveFromCart(item)}
                        />
                        <div className="quantity-buttons">
                            <span
                                onClick={() =>
                                    handleCartProductQuantity("dec", item)
                                }
                            >
                                -
                            </span>
                            <span>{item?.quantity}</span>
                            <span
                                onClick={() =>
                                    handleCartProductQuantity("inc", item)
                                }
                            >
                                +
                            </span>
                        </div>
                        <div className="text">
                            <span>{item?.quantity}</span>
                            <span>x</span>
                            <span className="highlight">
                                <span>&#8377;</span>
                                {item?.price *
                                    item?.quantity}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default CartItem;
