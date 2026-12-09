function getFormvalue(){
    const fname=document.querySelector('input[name="fname"]').value.trim();
    const lname=document.querySelector('input[name="lname"]').value.trim();

    alert(`${fname} ${lname}`.trim());
}

const form=document.querySelector("form");

form.addEventListener("submit",(e)=>{
    e.preventDefault();
    getFormvalue();
});