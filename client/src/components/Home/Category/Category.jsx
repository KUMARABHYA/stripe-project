import { useNavigate } from "react-router-dom";
import "./Category.scss";

const Category = ({ categories }) => {
    console.log(categories, "categoriescategories");
    
    const navigate = useNavigate();
    
    // Add null check for categories
    if (!categories || !categories.data || !Array.isArray(categories.data)) {
        return null;
    }
    
    return (
        <div className="shop-by-category">
            <div className="categories">
                                {categories.data.map((item) => {
                                    console.log(item, "itemitem")
                                    
                    // Add comprehensive null checks
                    if (!item) {
                        return null;
                    }
                    
                    const imgUrl = item.img?.url;                    
                    const title = item.title || "Category";
                    
                    return (
                        <div
                            key={item.id}
                            className="category"
                            onClick={() => navigate(`/category/${item.id}`)}
                        >
                           { console.log("KKKK")}
                            
                            {imgUrl ? (
                                <img
                                    src={
                                        process.env.REACT_APP_DEV_URL +
                                        imgUrl
                                    }
                                    alt={title}
                                />
                            ) : (
                                <div className="placeholder-image">No Image</div>
                            )}
                            <span className="category-title">
                                {title}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Category;
