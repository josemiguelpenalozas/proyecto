const token =localStorage.getItem("token")

if(!token){
    alert("debe iniciar sesion")
    window.location.href="../../login.html"
}else{
    const payload=JSON.parse(token)
    if(Date.now()>payload.exp){
        
        window.location.href="../../login.html"
    }
}