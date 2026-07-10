window.addEventListener("load", () => {

    let loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.transition = "0.5s";

        setTimeout(() => {

            loader.style.display = "none";
            document.body.classList.add("loaded"); // ✅ ADD THIS LINE

        }, 500);

    }, 1000);

});







let openMenu =
document.getElementById("openMenu");


let closeMenu =
document.getElementById("closeMenu");


let mobileMenu =
document.getElementById("mobileMenu");





openMenu.addEventListener("click",()=>{


    mobileMenu.style.right="0";


});






closeMenu.addEventListener("click",()=>{


    mobileMenu.style.right="-100%";


});







let mobileLinks =
document.querySelectorAll("#mobileMenu a");



mobileLinks.forEach(link=>{


    link.addEventListener("click",()=>{


        mobileMenu.style.right="-100%";


    });


});







let navbar =
document.getElementById("navbar");




window.addEventListener("scroll",()=>{


    if(window.scrollY > 80){


        navbar.classList.add(

            "bg-white/80",

            "backdrop-blur-xl",

            "shadow-lg"

        );


    }

    else{


        navbar.classList.remove(

            "bg-white/80",

            "backdrop-blur-xl",

            "shadow-lg"

        );


    }



});






let progress =
document.getElementById("progress");



window.addEventListener("scroll",()=>{


    let scrollTop =
    document.documentElement.scrollTop;



    let height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;



    let percentage =
    (scrollTop / height) * 100;



    progress.style.width =
    percentage + "%";



});






document.querySelectorAll(
'a[href^="#"]'
).forEach(link=>{


    link.addEventListener(
    "click",
    (e)=>{


        let target =
        document.querySelector(
        link.getAttribute("href")
        );



        if(target){


            e.preventDefault();



            target.scrollIntoView({

                behavior:"smooth"

            });


        }


    });



});




let revealElements =
document.querySelectorAll(
"section"
);



let revealObserver =
new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


    if(entry.isIntersecting){


        entry.target.classList.add(
            "animate-fadeUp"
        );


        entry.target.style.opacity="1";


        revealObserver.unobserve(
            entry.target
        );


    }


});


},
{

threshold:0.15

});





revealElements.forEach(section=>{


    section.style.opacity="0";


    revealObserver.observe(
        section
    );


});









let counters =
document.querySelectorAll(
".counter"
);



let counterRunning = false;




let counterObserver =
new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


    if(
    entry.isIntersecting &&
    !counterRunning
    ){


        counters.forEach(counter=>{


            let target =
            Number(
            counter.dataset.target
            );



            let current = 0;



            let speed =
            target / 100;



            function updateCounter(){


                current += speed;



                if(current < target){


                    counter.innerText =
                    Math.floor(current);


                    requestAnimationFrame(
                    updateCounter
                    );


                }

                else{


                    counter.innerText =
                    target + "+";


                }



            }



            updateCounter();



        });



        counterRunning=true;



    }



});


});





if(counters.length){


counterObserver.observe(
counters[0]
);


}









// ===============================
// ANALYTICS BAR ANIMATION
// ===============================


let progressBars =
document.querySelectorAll(
".h-full"
);





let barObserver =
new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


    if(entry.isIntersecting){


        entry.target.style.transition =
        "width 1.5s ease";



        entry.target.style.width =
        entry.target.dataset.width || 
        entry.target.style.width;



        barObserver.unobserve(
        entry.target
        );


    }


});


},
{

threshold:0.5

});





progressBars.forEach(bar=>{


    let width =
    bar.style.width;



    bar.dataset.width =
    width;



    bar.style.width="0";



    barObserver.observe(
    bar
    );


});









// ===============================
// FLOATING CARD PARALLAX
// ===============================


let floatingCards =
document.querySelectorAll(
".animate-float"
);



window.addEventListener(
"mousemove",
(e)=>{


    floatingCards.forEach(card=>{


        let x =
        (window.innerWidth / 2 - e.clientX)
        / 80;



        let y =
        (window.innerHeight / 2 - e.clientY)
        / 80;



        card.style.transform =
        `translate(${x}px,${y}px)`;



    });



});




// ===============================
// ACTIVE NAVIGATION HIGHLIGHT
// ===============================


let sections =
document.querySelectorAll("section");

let navLinks =
document.querySelectorAll("nav a");



window.addEventListener(
"scroll",
()=>{


let current = "";



sections.forEach(section=>{


let sectionTop =
section.offsetTop - 150;



if(window.scrollY >= sectionTop){


current =
section.getAttribute("id");


}



});





navLinks.forEach(link=>{


link.classList.remove(
"text-primary"
);



if(
link.getAttribute("href")
===
"#" + current
){


link.classList.add(
"text-primary"
);



}



});


});









// ===============================
// CONTACT FORM
// ===============================


let contactForm =
document.querySelector(
"#contact form"
);



if(contactForm){


contactForm.addEventListener(
"submit",
(e)=>{


e.preventDefault();



showMessage(
"Thanks! We will contact you shortly 🚀"
);



contactForm.reset();



});


}









// ===============================
// NEWSLETTER FORM
// ===============================


let newsletterForm =
document.querySelector(
"footer form"
);



if(newsletterForm){


newsletterForm.addEventListener(
"submit",
(e)=>{


e.preventDefault();



showMessage(
"Welcome to NexaGrowth community ✨"
);



newsletterForm.reset();



});


}









// ===============================
// MESSAGE POPUP
// ===============================


function showMessage(text){


let message =
document.createElement("div");



message.className =

"fixed top-8 right-5 bg-primary text-white px-8 py-4 rounded-2xl shadow-2xl z-[9999]";



message.innerHTML = `

<i class="fa-solid fa-check mr-2"></i>

${text}

`;



document.body.appendChild(
message
);



setTimeout(()=>{


message.remove();



},4000);



}









// ===============================
// BACK TO TOP BUTTON
// ===============================



let topButton =
document.createElement("button");



topButton.innerHTML =
`<i class="fa-solid fa-arrow-up"></i>`;



topButton.className =

"fixed bottom-8 right-8 w-12 h-12 rounded-full bg-primary text-white shadow-xl hidden z-50 hover:scale-110 duration-300";



document.body.appendChild(
topButton
);






window.addEventListener(
"scroll",
()=>{


if(window.scrollY > 600){


topButton.classList.remove(
"hidden"
);


}

else{


topButton.classList.add(
"hidden"
);


}



});






topButton.addEventListener(
"click",
()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


});









// ===============================
// IMAGE LAZY LOADING
// ===============================


let images =
document.querySelectorAll(
"img"
);



images.forEach(image=>{


image.loading =
"lazy";


});









// ===============================
// BUTTON MICRO INTERACTION
// ===============================


let buttons =
document.querySelectorAll(
"button, a"
);



buttons.forEach(button=>{


button.addEventListener(
"mouseenter",
()=>{


button.style.transform =
"scale(1.03)";


});




button.addEventListener(
"mouseleave",
()=>{


button.style.transform =
"scale(1)";


});


});







console.log(
"NexaGrowth loaded successfully 🚀"
);