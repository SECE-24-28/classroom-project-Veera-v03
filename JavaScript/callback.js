function hello(show){
    if(true){
        show("Hello, World!");
    }
}
console.log("Before calling hello function.");
hello(display)
function display(message){
    console.log("the message is: " + message);
}