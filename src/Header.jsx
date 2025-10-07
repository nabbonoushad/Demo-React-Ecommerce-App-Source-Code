import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faShoppingCart } from '@fortawesome/free-solid-svg-icons'; // import the icon
import { useNavigate } from 'react-router-dom';
import './css/Body.css'
import data from './DB/prods.json';

function Header() {
  const navigate = useNavigate();
  const catChange = (e) => {
    navigate(`/${e.target.value}`);
  }
  let pastProd = JSON.parse(localStorage.getItem('products'))
  let products;
  if(pastProd!= null){
    for(let i = 0; i < pastProd.length; i++){
      pastProd[i] = parseInt(pastProd[i])
    }
    const allProducts = Object.entries(data).flatMap(([_, products]) =>
      Object.entries(products)
    );
    products = pastProd.map((id) => {
      return allProducts.find(([_, prodData]) => prodData.id === id);
    }) || [];
  }else{
    products = null
  }
  function search(){
    let searchInput = document.getElementById('searchInput')
    if(searchInput.value != ''){
      navigate(`/search/${searchInput.value}`)
    }else{
      searchInput.style.color = 'red'
      searchInput.style.borderColor = 'red'
    }
  }
  function change(){
    let searchInput = document.getElementById('searchInput')
    searchInput.style.color = 'black'
    searchInput.style.borderColor = 'black'
  }
  return (
    <>
    <div className="modal fade" id="cartModal" tabIndex="-1" aria-labelledby="cartModalLabel" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="modal-title fs-5" id="cartModalLabel">Modal title</h1>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            {pastProd != null ? (
            Object.entries(products).map(([index, data]) =>(
              <div key={data[1].id} className="d-flex mb-3 align-items-center">
                <img src={data[1].image} alt={data[0]} style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
                <div className="ms-3 flex-grow-1">
                  <h6 className="mb-1">{data[0]}</h6>
                  <small>Qty: 1</small>
                </div>
                <div>
                  <strong>${data[1].price}</strong>
                </div>
              </div>
            ))) : (<h1>No products in cart</h1>)
            }
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            {pastProd != null ? (<button type="button" className="btn btn-outline-primary" data-bs-dismiss="modal" onClick={() => {navigate('/checkout', {state: {data: pastProd}})}}>Checkout</button>) : (<button type="button" className="btn btn-outline-primary" data-bs-dismiss="modal" disabled>Checkout</button>)}
          </div>
        </div>
      </div>
    </div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">Demo React Ecommerce Site</a>
          <form className="d-flex" role="search">
            <select name="categories" id="categories" className='form-select' onChange={catChange}> 
              <option value="all-cat">All Categories</option>
              <option value="keyboard">Keyboard</option>
              <option value="mouse">Mouse</option>
              <option value="monitor">Monitor</option>
              <option value="pc">PC</option>
              <option value="headphone">Headphone</option>
              <option value="camera">Camera</option>
              <option value="networking">Networking</option>
              <option value="component">Component</option>
              <option value="security">Security</option>
              <option value="mobile">Mobile</option>
              <option value="laptop">Laptop</option>
              <option value="accessories">accessories</option>
            </select>
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" id='searchInput' onKeyDown={change}/>
            <button className="btn btn-outline-success" type="button" onClick={search}>Search</button>
          </form>
          <button className='btn btn-transparent' data-bs-toggle="modal" data-bs-target="#cartModal"><FontAwesomeIcon icon={faShoppingCart} /></button>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#">Home</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Header;