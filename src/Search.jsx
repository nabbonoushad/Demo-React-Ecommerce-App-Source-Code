import { useParams, useNavigate } from "react-router-dom";
import data from './DB/prods.json'
import './css/Body.css'

function Search() {
    const navigate = useNavigate();
    let { query } = useParams();
    let wordsOfQuery = query.split(/\s+/).map(w => w.toLowerCase());
    let products = Object.entries(data).flatMap(([_, products]) =>
        Object.entries(products)
    );
    let foundProducts = products.filter(([prodName, _]) =>
        wordsOfQuery.some(word => prodName.toLowerCase().includes(word))
    );
    return (
        <>
        <hr className='transparent-hr'/>
            <div className='prodContainer'>
                <div className="row row-cols-1 row-cols-md-3 g-4">
                    {foundProducts != '' ? Object.entries(foundProducts).map(([_, prodData]) => (
                        <div className="col" key={prodData[0]}>
                            <a onClick={() => navigate(`/${prodData[1].id}/${prodData[0]}`)}>
                            <div className="card h-100 productCard">
                                <img src={prodData[1].image} alt={prodData[0]} />
                                <div className="card-body">
                                    <h5 className="card-title">{prodData[0]}</h5>
                                    <p className="price">${prodData[1].price}</p>
                                </div>
                            </div>
                            </a>
                        </div>
                    )) : (<h1>Nothing Found For The Query: {query}</h1>)}
                </div>
            </div>
        </>
    )
}
export default Search;