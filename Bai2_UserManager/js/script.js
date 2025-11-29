var userName = document.getElementById('userName');
var userEmail = document.getElementById('userEmail');
var addUserBtn = document.getElementById('addUserBtn');
var userBody = document.getElementById('userBody');

var userIndex = 0;

addUserBtn.addEventListener('click', function () {
  var name = userName.value.trim();
  var email = userEmail.value.trim();

  if (name === '' || email === '') {
    return; 
  }

  userIndex = userIndex + 1;

  userBody.innerHTML +=
    '<tr>' +
      '<td>' + userIndex + '</td>' +
      '<td>' + name + '</td>' +
      '<td>' + email + '</td>' +
      '<td><button onclick="deleteUser(this)">Xóa</button></td>' +
    '</tr>';

  userName.value = '';
  userEmail.value = '';
  userName.focus();
});

function deleteUser(button) {
  var row = button.parentNode.parentNode;
  userBody.removeChild(row);
}
