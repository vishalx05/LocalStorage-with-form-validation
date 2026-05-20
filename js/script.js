const store=(e)=>{
    e.preventDefault();
    const form=e.target;
    const key=document.getElementById("key");
    const value=document.getElementById("value");

    const iskey=requiredValidation(key);
    const isValue=requiredValidation(value);
    if(isValue && iskey){
        new Swal({
        icon:"error",
        title:"Fill all the Field"
        })
        return;
    }
    const key1=key.value;
    const value1=key.value;

    localStorage.setItem(key1,value1);
    form.reset()
    new Swal({
        icon:"success",
        title:"Success",
        text:"New Data stored"
    })
}
const requiredValidation = (input) => {

    const hint = input.nextElementSibling;

    if (input.value.trim().length === 0) {

        input.classList.add("border");
        input.classList.add("border-rose-500");
        input.classList.add("placeholder-rose-600");

        hint.classList.remove("hidden");

        return true; // invalid
    }
    else {

        input.classList.remove("border");
        input.classList.remove("border-rose-500");
        input.classList.remove("placeholder-rose-600");

        hint.classList.add("hidden");

        return false; // valid
    }
};