const loginForm=document.getElementById(loginForm)

loginForm.addEventListener("submit",(event)=>{
    event.preventDefault()

    const usuario=document.getElementById("email").value
    const password=document.getElementById("password").value

    if(email==="admin@gmail.com" && password==="123456789012"){
        const payload={
            email,
            rol:"admin",
            exp:Date.now() + (6000/2)
        }
        const token=btoa(JSON.stringify(payload))
        localStorage.setItem("token",token)
        window.location.href="src/admin/admin.html"
    }
})