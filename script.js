let btn = document.querySelector('button');
let main = document.querySelector('main');



function clickthis() {

    let div = document.createElement('div');// creating a new element



    // in c1,c2,c3 storing the random values of rgb colors
    let c1 = Math.floor(Math.random() * 256);
    let c2 = Math.floor(Math.random() * 256);
    let c3 = Math.floor(Math.random() * 256);



    // scale and rt is for slection the value for scale and rotation property 
    let scale = Math.floor(Math.random() * 2 + 0.5);
    let rt = Math.floor(Math.random() * 360);

    // here x axis and yaxis is the value of h1 where it will display on screen 
    let x_axis = Math.random() * 100;
    let y_axis = Math.random() * 100;

    // giving the height and width of divs
    div.style.width = '50px';
    div.style.height = '50px';


    // by making position absolute  the h1 element can pop up anywhere on screen


    div.style.position = 'absolute';
    div.style.backgroundColor = `rgb(${c1},${c2},${c3})`;


    // updating the rotation and scaling property


    div.style.transform = `rotate(${rt}deg) scale(${scale})`;
    div.classList.add('pop'); // ⭐ Add animation class


    // updating the h1 at x and y axis
    div.style.left = y_axis + "%";
    div.style.top = x_axis + "%";


    main.appendChild(div);    // finally appending the child inside the main semantic tag

    // Remove after 10 seconds
    setTimeout(() => {
        div.remove();

    }, 10000);
}

// adding the function inside the event listner button
btn.addEventListener('click', function () {

    clickthis();
});