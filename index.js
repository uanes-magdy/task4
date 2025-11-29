let st = [
    {name:"Ahmed", m:90, e:80, s:85},
    {name:"Sara", m:100, e:95, s:98},
    {name:"Mona", m:40, e:55, s:50},
    {name:"Youssef", m:70, e:null, s:60}
];

let top=null, low=null;

let mm=0; let ee=0; let ss=0;

let a=0,b=0,c=0,d=0;

for(let i=0;i<st.length;i++){

    let x = st[i];

    
    if(x.m==null){
        console.log(x.name+" missing m");
        x.m=0;
    }
    if(x.e==null){
        console.log(x.name+" missing e");
        x.e=0;
    }
    if(x.s==null){
        console.log(x.name+" missing s");
        x.s=0;
    }

    let tot = x.m + x.e + x.s;  
    let av = tot/3;
    av = +av.toFixed(2);  

    let g; 
    if(av>=90){
        g="A";
    }else if(av>=75){
        g="B";
    }else if(av>=60){
        g="C";
    }else{
        g="D";
    }

    console.log(">>", x.name, tot, av, g);

    if(g==="D"){
        console.log("!!", x.name, "bad");
    }

    mm+=x.m;
    ee+=x.e;
    ss+=x.s;

    if(g==="A") a++;
    else if(g==="B") b++;
    else if(g==="C") c++;
    else d++;

    if(!top || av>top.a){
        top={n:x.name,a:av};
    }

    if(!low || av<low.a){
        low={n:x.name,a:av};
    }
}


console.log("\nTOP:", top.n, top.a);
console.log("LOW:", low.n, low.a);

let ma = (mm/st.length).toFixed(2);
let ea = (ee/st.length).toFixed(2);
let sa = (ss/st.length).toFixed(2);

console.log("\n===stats===");
console.log("m:",ma);
console.log("e:",ea);
console.log("s:",sa);
console.log("grades: A",a,"B",b,"C",c,"D",d);