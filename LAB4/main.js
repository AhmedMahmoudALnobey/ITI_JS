var images = document.querySelectorAll(".gallery-img");
images.forEach(image => {
    image.addEventListener("mouseover", function() {
        let opacity = 1;
        let interval = setInterval(function() {
            if (opacity > 0.3) {
                opacity -= 0.1;
                image.style.opacity = opacity;
            } else {
                clearInterval(interval);
            }
        }, 50);
    });

    image.addEventListener("mouseout", function() {
        let opacity = 0.3;
        let interval = setInterval(function() {
            if (opacity < 1) {
                opacity += 0.1;
                image.style.opacity = opacity;
            } else {
                clearInterval(interval);
            }
        }, 50);
    });
});

    
    //task2
    var images=['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXJA32WU4rBpx7maglqeEtt3ot1tPIRWptxA&s','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFphhoLs8JsIvWVih9BQHqbVp3v-xd_eyPAw&s','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZMwK5JFMwdMiLEoCfBtnQHk6o9uDqgjj1pw&s'];
    var i=0;
    document.getElementById('next').onclick=function(){
        i++;
        if(i>=images.length){
            i=0;
        }
        document.getElementById("slider").src = images[i];       
    }
    document.getElementById('prev').onclick=function(){
        i--;
        if(i<0){
            i=images.length-1;
        }
        document.getElementById("slider").src = images[i];       
    }

    let intv;
    document.getElementById('start').onclick=function(){
        let i=0;
        intv= setInterval(function(){
            if(i <= images.length - 1 ){
               document.getElementById("slider").src = images[i]; 
               i++;
            }       
            else{
                i=0;
            }
        },500);      
    }
    // Document.getElementById('stop').onclick=function(){
    //     clearInterval(int);
    // }
    document.getElementById('stop').onclick=function(){
        console.log(intv);
        
        clearInterval(intv);
    }

    