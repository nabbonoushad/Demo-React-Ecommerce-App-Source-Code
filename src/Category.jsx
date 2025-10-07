import './css/Body.css'
import data from './DB/prods.json'
import { useNavigate } from 'react-router-dom';

function Category(props){
    const navigate = useNavigate();
    window.scrollTo(0, 0)
    return (
        <>
            <hr className='transparent-hr'/>
            <div className='prodContainer'>
                <div className="row row-cols-1 row-cols-md-3 g-4">
                    {Object.entries(data[props.cat]).map(([prodName, prodData]) => (
                        <div className="col" key={prodName}>
                            <a onClick={() => navigate(`/${prodData.id}/${prodName}`)}>
                                <div className="card h-100 productCard">
                                    <img src={prodData.image} alt={prodName} />
                                    <div className="card-body">
                                        <h5 className="card-title">{prodName}</h5>
                                        <p className="price">${prodData.price}</p>
                                    </div>
                                </div>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Category