document.addEventListener("DOMContentLoaded", ()=>{
    let productDetails=document.getElementById("productDetails");
    let productid=localStorage.getItem("productid");
    let allproducts=JSON.parse(localStorage.getItem("allproducts"));
    // console.log(productDetails,productid,allproducts);
     if(productid && allproducts){
            let selectedProduct=allproducts.find((v)=>{
              return v.id==productid;
            })
        
        // console.log(selectedProduct);

        if(selectedProduct){
            console.log(selectedProduct);

               let price=Math.round(selectedProduct.price*90);
               productDetails.innerHTML=`
    <main>
            
            <div id="tophalf">
            <div id="pimg">
               <img src="${selectedProduct.images[0]}"/>
             </div>
             <div id="pdetail">
            <h2 id="title">${selectedProduct.title}</h2>
             <p id="brand"><strong>Brand:</strong>${selectedProduct.brand}</p>
              <p id="category"><strong>Category</strong>${selectedProduct.category}</p>
              <p id="descrip"><strong>Description</strong>${selectedProduct.description}</p>
              <p id="price"><strong>Price:</strong><i class="fa-solid fa-indian-rupee-sign"></i><strong id="priceR">${price}</strong></p>
              <div id="butn">
              <button id="addtocart">Add To Cart </button>
              <button id="backtohome">Back To Home </button>
              </div>
              </div>
              </div>
              <div id="review">
              <h1>Customer reviews</h1>
              <hr>
              ${selectedProduct.reviews
                .map(
                    (review) =>`
                <div id ="ratings">${"❤️".repeat(review.rating)}${"🖤".repeat(5 - review.rating,)}</div>
                    <p id="comment">${review.comment}</p>
                    <p id="nam">By <strong>${review.revierwName}</strong> on ${new Date(review.date)}</p>
                                 <hr>
                                 `,
                    )
                    .join("")}
                </div>           
                </main>`;
            
            document.getElementById("backtohome").addEventListener("click",()=>{
                window.location.href="../home/home.html"
            })
            document.getElementById("addtocart").addEventListener("click",()=>{
                cartproduct(selectedProduct)
            })

        }else{
            productDetails.innerHTML=`product is not available!!!!`
        }
    }else{
        productDetails.innerHTML=`<p>product is not available!!!!</p>`
    }
})

function cartProduct(product){
// console.log(product);
let cart=JSON.parse(localStorage.getItem("cart")) || [];
cart.push(product);
localStorage.setItem("cart",JSON.stringify(cart));
alert("product Added To Cart Successfully!!!!")

}