let products =
JSON.parse(localStorage.getItem("products"))
|| [];

displayProducts();
updateDashboard();

function addProduct(){

let product = {

id:
document.getElementById("productId").value,

name:
document.getElementById("productName").value,

category:
document.getElementById("category").value,

price:
Number(document.getElementById("price").value),

stock:
Number(document.getElementById("stock").value),

supplier:
document.getElementById("supplier").value,

purchaseDate:
document.getElementById("purchaseDate").value,

image:
document.getElementById("image").value

};

products.push(product);

saveData();

displayProducts();

updateDashboard();

clearForm();

}

function displayProducts(){

let table =
document.getElementById("productTable");

table.innerHTML="";

products.forEach((product,index)=>{

let status =
product.stock < 10
?
"<span class='low-stock'>⚠ Low Stock</span>"
:
"<span class='stock-ok'>In Stock</span>";

table.innerHTML += `
<tr>

<td>
<img src="${
product.image ||
'https://via.placeholder.com/60'
}">
</td>

<td>${product.id}</td>

<td>${product.name}</td>

<td>${product.category}</td>

<td>₹${product.price}</td>

<td>${product.stock}</td>

<td>${product.supplier}</td>

<td>${product.purchaseDate}</td>

<td>${status}</td>

<td>

<button
class="stock-btn"
onclick="stockIn(${index})">
+10
</button>

<button
class="stockout-btn"
onclick="stockOut(${index})">
-10
</button>

<button
class="delete-btn"
onclick="deleteProduct(${index})">
Delete
</button>

</td>

</tr>
`;

});

}

function stockIn(index){

products[index].stock += 10;

saveData();

displayProducts();

updateDashboard();

}

function stockOut(index){

if(products[index].stock >= 10){

products[index].stock -= 10;

}

saveData();

displayProducts();

updateDashboard();

}

function deleteProduct(index){

if(confirm("Delete Product?")){

products.splice(index,1);

saveData();

displayProducts();

updateDashboard();

}

}

function searchProducts(){

let search =
document.getElementById("search")
.value.toLowerCase();

let rows =
document.querySelectorAll("#productTable tr");

rows.forEach(row=>{

row.style.display =
row.innerText.toLowerCase()
.includes(search)
? ""
: "none";

});

}

function updateDashboard(){

document.getElementById(
"totalProducts").innerText =
products.length;

let totalStock =
products.reduce(
(sum,p)=>sum+p.stock,
0
);

document.getElementById(
"totalStock").innerText =
totalStock;

let lowStock =
products.filter(
p=>p.stock<10
).length;

document.getElementById(
"lowStock").innerText =
lowStock;

let inventoryValue =
products.reduce(
(sum,p)=>sum+(p.price*p.stock),
0
);

document.getElementById(
"inventoryValue").innerText =
"₹"+inventoryValue;

}

function saveData(){

localStorage.setItem(
"products",
JSON.stringify(products)
);

}

function clearForm(){

document.getElementById("productId").value="";
document.getElementById("productName").value="";
document.getElementById("category").value="";
document.getElementById("price").value="";
document.getElementById("stock").value="";
document.getElementById("supplier").value="";
document.getElementById("purchaseDate").value="";
document.getElementById("image").value="";

}

function exportCSV(){

let csv =
"ID,Name,Category,Price,Stock,Supplier,Purchase Date\n";

products.forEach(product=>{

csv +=
`${product.id},${product.name},${product.category},${product.price},${product.stock},${product.supplier},${product.purchaseDate}\n`;

});

let blob =
new Blob([csv],{
type:"text/csv"
});

let link =
document.createElement("a");

link.href =
URL.createObjectURL(blob);

link.download =
"inventory.csv";

link.click();

}
