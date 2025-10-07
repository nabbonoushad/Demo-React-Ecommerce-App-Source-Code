import './css/Body.css'
import data from './DB/prods.json'
import featured from './DB/featuredProds.json'
import { useNavigate } from 'react-router-dom';
import CategorySlider from './CategorySlider'

function Body(){
    const navigate = useNavigate();
    return(
        <>
            <hr className='transparent-hr'/>
            <hr className='transparent-hr'/>
            <hr className='transparent-hr'/>
            <CategorySlider></CategorySlider>
            <hr className='transparent-hr'/>
            <hr className='transparent-hr'/>
            <h1 className='featuredHeader'>Featured Product</h1>
            <div className='lineDiv'>
                <hr className='line'/>
            </div>
            <div className='prodContainer'>
                <div className="row row-cols-1 row-cols-md-3 g-4">
                    {Object.entries(featured).map((i)=>(
                        Object.entries(i[1]).map(([prodName, prodData]) => (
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
                        ))
                    ))}
                </div>
            </div>
            <hr className='transparent-hr'/>
            <hr className='transparent-hr'/>
            <h1 className='latestHeader'>Latest Products</h1>
            <div className='lineDiv'>
                <hr className='line'/>
            </div>
            <div className='prodContainer'>
                <div className="row row-cols-1 row-cols-md-3 g-4">
                    {Object.entries(data).map((i)=>(
                        Object.entries(i[1]).map(([prodName, prodData]) => (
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
                        ))
                    ))}
                </div>
            </div>
        </>
    )
}

export default Body;