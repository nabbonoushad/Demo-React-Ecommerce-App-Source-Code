import './css/Category.css'
import { useNavigate } from 'react-router-dom';
import data from './DB/prods.json'
function CategorySlider() {
    const navigate = useNavigate();
    const catChange = (e) => {
        navigate(`/${e}`);
    }
    function breakArr(arr, size) {
        return arr.reduce((acc, _, i) => {
            if (i % size === 0) acc.push(arr.slice(i, i + size));
            return acc;
        }, []);
    }
  return (
    <>
        <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner">
            {breakArr(Object.entries(data), 4).map((group, groupId) => (
                <div
                key={groupId}
                className={`carousel-item ${groupId === 0 ? "active" : ""}`}
                data-bs-interval="3000"
                >
                <div className="row row-cols-1 row-cols-md-4 g-4">
                    {group.map(([catName, products]) => (
                    <div key={catName} className="col">
                        <div className="card h-100">
                        <img src={Object.values(products)[0].image} alt={catName} />
                        <div className="card-body">
                            <h5 className="card-title">{catName}</h5>
                            <div className="catShopBtnContainer">
                            <button
                                onClick={() => catChange(catName)}
                                className="btn btn-outline-success"
                            >
                                Shop Now
                            </button>
                            </div>
                        </div>
                        </div>
                    </div>
                    ))}
                </div>
                </div>
            ))}
            </div>

            <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="prev"
            >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
            </button>
            <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="next"
            >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
            </button>
        </div>
     </>
  )
}

export default CategorySlider