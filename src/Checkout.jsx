import { useLocation } from 'react-router-dom';
import data from './DB/prods.json';

function Checkout() {
  const location = useLocation();
  const allProducts = Object.entries(data).flatMap(([_, products]) =>
    Object.entries(products)
  );
  let pastProd = JSON.parse(localStorage.getItem('products'))
  if(pastProd!=null){
    for(let i = 0; i < pastProd.length; i++){
      if(!location.state?.data.includes(parseInt(pastProd[i]))){
        location.state?.data.push(parseInt(pastProd[i]))
      }
    }
  }
  const products = location.state?.data.map((id) => {
    return allProducts.find(([_, prodData]) => prodData.id === id);
  }) || [];



  const total = products.reduce((sum, [, prodData]) => sum + prodData.price, 0);

  return (
    <div className="container my-5">
      <div className="row g-4">
        <div className="col-md-6">
          <h2>Checkout</h2>
          <form className="border p-4 rounded shadow-sm">
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Full Name</label>
              <input type="text" className="form-control" id="name" placeholder="John Doe" />
            </div>
            <div className="mb-3">
              <label htmlFor="address" className="form-label">Address</label>
              <input type="text" className="form-control" id="address" placeholder="123 Main St" />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input type="email" className="form-control" id="email" placeholder="example@mail.com" />
            </div>
            <button type="button" className="btn btn-primary w-100">Place Order</button>
          </form>
        </div>

        <div className="col-md-6">
          <h2>Order Summary</h2>
          <div className="border p-4 rounded shadow-sm">
            {products.map(([name, prodData]) => (
              <div key={prodData.id} className="d-flex mb-3 align-items-center">
                <img src={prodData.image} alt={name} style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
                <div className="ms-3 flex-grow-1">
                  <h6 className="mb-1">{name}</h6>
                  <small>Qty: 1</small>
                </div>
                <div>
                  <strong>${prodData.price}</strong>
                </div>
              </div>
            ))}
            <hr />
            <div className="d-flex justify-content-between">
              <h5>Total:</h5>
              <h5>${total}</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;