document.addEventListener("DOMContentLoaded",()=>{
    displayCart();
})

function displayCart(){
    let cartContent=document.getElementById("cartContent");
    let totalPrice=document.getElementById("totalPrice");
    let cart=JSON.parse(localStorage.getItem("cart")) ||[];

    // console.log(cartContent,totalPrice,cart);

let totalBill=0;
    if(cart.length==0){
        cartContent.innerHTML="<p> Cart is Empty.Start Shopping.....</p>";
        totalPrice.innerHTML=""
    }else{
        cart.map((v,i)=>{
            totalBill +=(v.price)*90;
            let newElement=document.createElement("div");
            newElement.setAttribute("class","prod-info");
            newElement.innerHTML=`
            <div class="img-prod">
                <div class="img">
                 <img src="${v.images[0]}
                                      <div class="content">
        <h2>Eyeshadow Palette with Mirror</h2>
          <p>Category:beauty</p> 
          <p>price: 19.99$</p>
          <p>Instock</p>
          <p>Category:Beauty</p>
          <p>rating: 2.86</p>
          <p>1 year warranty</p>
      
       </div>
                     `
     
        })
    }
}