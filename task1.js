for(let i=1;i<=6;i++){
    let str="";
    for(j=1;j<i;j++){
        str+=" "
    } for(j=6;j>=i;j--){
        if(i%2!=0){
            str+="$"
        }else{
            str+="*"
        }
   }
    console.log(str); 
}

  
    
  