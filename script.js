const btncart=document.querySelector(".icon");
const cart=document.querySelector(".box");
const btnclose=document.querySelector(".cart-close");
btncart.addEventListener('click',()=>{
    cart.classList.add('box-active');
});
btnclose.addEventListener('click',()=>{
    cart.classList.remove('box-active');
});
document.addEventListener('DOMContentLoaded',loadFood);
function loadFood(){
    loadcontent();
}
function loadcontent(){
    let btnRemove=document.querySelectorAll(".trash");
    btnRemove.forEach((btn1)=>{
        btn1.addEventListener('click',removeItem);
    });
    
    let cartqty=document.querySelectorAll(".cart-quantity");
    cartqty.forEach((input)=>{
        input.addEventListener('change',changeQty);
    });
    let btnAddcart=document.querySelectorAll(".food-icon");
    btnAddcart.forEach((btn)=>{
        btn.addEventListener('click',addCart);
    });
    
    let button=document.querySelector(".btn-buy");
    button.addEventListener("click",function(){
        button.innerText="Ordered";
    });  
    
    
    updateTotal();
    
}
function removeItem(){
    if(confirm('Are You Sure to Remove')){
        let title=this.parentElement.querySelector('.cart-food-title').innerHTML;
        itemList=itemList.filter(el=>el.title==title);
        this.parentElement.remove();
        loadcontent();
    }
    
}
function changeQty(){
    if(isNaN(this.value)|| this.value<1){
        this.value=1;
    }
    loadcontent();
    
}
let itemList=[];
function addCart(){
    let food=this.parentElement;
    let title=food.querySelector('.food-title').innerHTML;
    let price=food.querySelector('.food-price').innerHTML;
    let imgsrc=food.querySelector('.dosai').src;
    
    let newProduct={title,price,imgsrc};
    
    if(itemList.find((el)=>el.title==newProduct.title)){
        alert("Product Already added in Cart"); 
        return;
    }
    else{
        itemList.push(newProduct);
    }
    
    let newProductElement=createCartProduct(title,price,imgsrc);
    let element=document.createElement('div');
    element.innerHTML=newProductElement;
    let cartBasket=document.querySelector('.cart-content');
    cartBasket.append(element);
    loadcontent();
}
function createCartProduct(title,price,imgsrc){
    return `
    <div class="cart-box">
    <img src="${imgsrc}" class="cart-img">
    <div class="detail-box">
    <div class="cart-food-title">${title}                            </div>
    
    <div class="price-box">
    <div class="cart-price">${price}</div>
    <div class="cart-amnt">${price}</div>
    </div>
    <input type="number" value="1" class="cart-quantity">
    </div>
    <button class="trash">🗑</button>
                    </div>`;
                }
                
                function updateTotal(){
                    const cartItems=document.querySelectorAll(".cart-box");
                    const totalValue=document.querySelector(".total-price");
                    
                    let total=0;
                    cartItems.forEach(product=>{
                        let priceElement=product.querySelector(".cart-price");
                        let price=parseFloat(priceElement.innerHTML.replace("Rs.",""));
                        let qty=product.querySelector(".cart-quantity").value;
                        total+=(price*qty);
                        product.querySelector(".cart-amnt").innerText="Rs."+(price*qty);
                        
                    });
                    totalValue.innerHTML="Rs."+total;
                    
                    const cartCount=document.querySelector(".cart-count");
                    let count=itemList.length;
                    cartCount.innerHTML=count;
                    
                    if(count==0){
                        cartCount.style.display="none";
                    }
                    else{
                        cartCount.style.display="block";
                    }
                }
                
