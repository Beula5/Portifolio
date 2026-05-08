/*function loadingmessage(beula){
    setTimeout(()=>{
        beula('Data loaded succesfully!');
        },2000);
}
loadingmessage((messages)=>{
    console.log(messages)
})*/

  function getUser(callback) {
       setTimeout(() => {
           const user = { name: "beula", role: "Student" };
           callback(user);
       }, 2000);
   }
  /* const output = document.getElementById('output');
   output.innerHTML = "loading user...";

   getUser((user) => {
       output.innerHTML = `Welcome ${user.name} (${user.role})`;
   });*/

const output = document.getElementById('output');

function fetchuser(callback) {
    // 1. Start the fetch request
    fetch("https://69d6316a1c120e733ccdd1a3.mockapi.io/v1/api/wit-sod/users")
        .then(response => response.json()) 
        .then(data => {
            
            callback(data);
        })
        .catch(error => console.error("Error fetching data:", error));
}

fetchuser((users) => {
    output.innerHTML = '';
    
    users.forEach(user => {
        output.innerHTML += `
            <div style="border: 1px solid #ccc; padding: 10px; margin-bottom: 10px; display: flex; align-items: center;">
                <img src="${user.avatar}" alt="${user.name}" style="width: 50px; height: 50px; border-radius: 50%; margin-right: 15px;">
                
                <div>
                    <strong>Name:</strong> ${user.name} <br>
                    <strong>Email:</strong> ${user.email}
                </div>
            </div>
            <hr>
        `;
    });
});