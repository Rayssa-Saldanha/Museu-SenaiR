  const imagens = document.getElementById("imagens");
       
function img1(){
        imagens.src ="img1.jpg"   
        setTimeout("img2()", 2000);
    }
    
 function img2(){
            imagens.src ="img2.webp"   
            setTimeout("img3()", 2000);
    }

    function img3(){
        imagens.src ="img3.webp"   
        setTimeout("img1()", 2000);
    }
    
    img3();