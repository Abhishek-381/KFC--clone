 import prod2 from '../../assets/img/prod2.jpg'
const ProductDetail = () => {
  return (
    <div className='product-detail-wrapper'> 
        <div className="p-detail-inner">
            <div className="row">
                <div className="col-md-5">
                    <img src= {prod2} alt="" />
                </div>
                <div className="col-md-7">
                    <h1>Product Title</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, quod omnis.</p>
                </div>
            </div>
        </div> 
    </div>
  )
}

export default ProductDetail
