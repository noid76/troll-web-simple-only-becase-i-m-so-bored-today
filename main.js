//login 

console.log("+=========js lock=========+");
let i = 1;


function loginname() {
    const target = document.getElementById("name").value;
    console.log(`nama target ialah ${target}`);
    window.location.href = "userpage.html";
    window.location.href = "userpage.html?name=" + encodeURIComponent(target);

    
}

