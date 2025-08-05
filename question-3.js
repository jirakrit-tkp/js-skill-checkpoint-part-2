// เริ่มเขียนโค้ดตรงนี้
const getUsers = () => fetch("https://jsonplaceholder.typicode.com/users");

async function asyncfunc() {
    const jsonResponse = await getUsers();
    const jsonData = await jsonResponse.json();
    console.log(jsonData.map((user)=>user.name).filter((name)=>name.length>17));
}

asyncfunc();