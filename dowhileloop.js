let a=15;
let b=10;
do{
    console.log(a);
    a++;

}while(a<b)

for(let i=1;i<10;i++){
    if(i==8){
        continue;
    }if(i==6){
        break;
    }console.log(i)
}