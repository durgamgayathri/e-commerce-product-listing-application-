let product=[];

function fetchData(){
    fetch("http://dummyjson.com/products")
    .then((res) => {
        return res.json()
    })
    .then((v) => {
        console.log(v.products);
        product = v.products;
        localStorage.setItem("allproducts",JSON.stringify(product));
        displayProduct(product)
    });
}
function displayProduct(prod){
    let output="";
    prod.map((val)=>{
        output +=`
            <main>
            <div id="imageContainer">
                <img src="${val.thumbnail}"/>
            </div>
            < id="content">
           
            <h3>${val.title}</h3>
            <div id="ratingBox"></div>
            <p>Rating:${val.rating}</p> 
            <p>&#88377;${Math.round(val.price*90)}</p>
            </div>
            <div id="detailbox">
            <p>InStock:${val.stock}</p>
            <button onclick="viewDetails(${val.id})">Details</button></div>
            </div>
        </main>
        `;
    });
    document.getElementById("root").innerHTML=output;
}
fetchData();

document.getElementById("searchProduct").addEventListener("input", (e) => {
    let searchTerm = e.target.value.toLowerCase();
    let filteredProduct = product.filter((v) => {
        return (
            v.title.toLowerCase().includes(searchTerm) ||
            v.category.toLowerCase().includes(searchTerm)
        );
    });
    displayProduct(filteredProduct);
});

function viewDetails(id){
    localStorage.setItem("productid",id);
    window.location.href="../viewMore/details.html";

}
