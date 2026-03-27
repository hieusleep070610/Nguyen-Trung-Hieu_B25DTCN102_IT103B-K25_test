
const saveToLocal = () => {
    localStorage.setItem("employeeList",JSON.stringify(employeeList));
}
const users = JSON.parse(localStorage.getItem("users")) || [];
let tbodyElement = document.querySelector("#tableBody");
let formElement = document.querySelector(".form-actions");
let btnAddElement = document.querySelector("#btnSubmit");
let nameElement = document.querySelector("#inputName");
let dateBirthElement = document.querySelector("#inputDob");
let emailElement = document.querySelector("#inputAddress");
let addressElement = document.querySelector("#inputAddress");
let removeElment = document.querySelector(".btn btn-sm btn-delete");
let formTitleElement = document.querySelector("#formTitle");



const renderEmployee = () => {
    let html ="";
    employeeList.forEach((element,index)=>{
        html += `
        <tr id="row-NVMN2GOVDBY3X">
                <td>${element.stt}</td>
                <td class="td-name">${element.name}</td>
                <td>${element.dateBirth}</td>
                <td class="td-email">${element.email}</td>
                <td>${element.address}</td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-sm btn-edit">✏ Sửa</button>
                    <button onclick="removeInfo" class="btn btn-sm btn-delete">✕ Xóa</button>
                  </div>
                </td>
              </tr>
        `;
    });
    tbodyElement.innerHTML = html;
}
renderEmployee();
btnAddElement.addEventListener("submit",(event)=>{
    event.defaultPrevented();
    
    const newEmployee = {
        stt:employeeList.length > 0? employeeList[employeeList.length-1].stt + 1 : 1,
        name: nameElement.value,
        dateBirth: dateBirthElement.value,
        email: emailElement.value,
        address: addressElement.value
    };
    employeeList.push(newEmployee);
    saveToLocal();
    renderEmployee();
});
renderEmployee();

let deleteEmployee = (id) => {

  let findId = employeeList.find(
    employee => employee.stt === id
  )
  console.log(findId)
  if (!findId) return
  let confirmDelete = confirm(
    "Bạn có muốn xóa không?"
  )
  if (confirmDelete) {

    employeeList = employeeList.filter(
      employee => employee.stt !== findId.stt
    )
    saveToLocal();
    renderEmployee();
  } else {
    return
  }
}

const editEmployee = (id) => {
    let employee = employeeList.find(e => e.stt === id);
    if (!employee){
      return;
    }

    nameElement.value = employee.name;
    dateBirthElement.value = employee.dateBirth;
    emailElement.value = employee.email;
    addressElement.value = employee.address;

    editId = id;

    formTitleElement.textContent = "Cập nhật nhân viên";
    btnAddElement.textContent = "Lưu thay đổi";
};

renderEmployee();








