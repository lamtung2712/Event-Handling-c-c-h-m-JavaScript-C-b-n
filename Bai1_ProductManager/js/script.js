var productName = document.getElementById('productName');
var productPrice = document.getElementById('productPrice');
var addProductBtn = document.getElementById('addProductBtn');
var productBody = document.getElementById('productBody');


var productIndex = 0;

addProductBtn.addEventListener('click', function () {
  var name = productName.value.trim();
  var price = productPrice.value.trim();

  if (name === '' || price === '') {
    return; 
  }

  productIndex = productIndex + 1;

  productBody.innerHTML +=
    '<tr>' +
      '<td>' + productIndex + '</td>' +
      '<td>' + name + '</td>' +
      '<td>' + price + '</td>' +
      '<td><button onclick="deleteProduct(this)">Xóa</button></td>' +
    '</tr>';

  productName.value = '';
  productPrice.value = '';
  productName.focus();
});


function deleteProduct(button) {
  var row = button.parentNode.parentNode; 
  productBody.removeChild(row);
}
