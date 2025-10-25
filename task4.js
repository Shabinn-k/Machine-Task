function captoLast(word){
    let cap="";             let small="";
    for(i=0;i<word.length;i++){
        if(word[i]==word[i].toUpperCase()&&word[i]!==word[i].toLowerCase()){
                cap+=word[i];
        }else{ 
            small+=word[i]
        }  
    }
    console.log(small+cap);
}
captoLast("sssAAAAAssss")