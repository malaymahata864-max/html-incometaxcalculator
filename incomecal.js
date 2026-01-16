const form=document.querySelector(".calculator");
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const income=parseInt(document.getElementById('income').value);
    const age=document.getElementById('age').value;
    const output=document.getElementById('amount');
    let tax=0;
    if(age==='above80'){
        tax=0;
    }else if(age==='60to80'){
        
        if(income<=1200000){
            tax=0;
        }else if(income<=1600000){
            tax=(income-1200000)*0.075;
        }else if(income<=2000000){
            tax=(income-1600000)*0.10+(30000);
        }else if(income<=2400000){
            tax=(income-2000000)*0.125+(70000);
        }else{
            tax=(income-2400000)*0.15+(120000);
        }
        
    }else{
        
        if(income<=1200000){
            tax=0;
        }else if(income<=1600000){
            tax=(income-1200000)*0.15;
        }else if(income<=2000000){
            tax=(income-1600000)*0.20+(60000);
        }else if(income<=2400000){
            tax=(income-2000000)*0.25+(140000);
        }else{
            tax=(income-2400000)*0.30+(240000);
        }
       
    }
    output.textContent = `₹ ${tax.toFixed(2)}`;
    form.reset();
})