
let images = document.body.getElementsByTagName('img');
let node = document.createTextNode(images[0].alt);

if (images[0].alt) {
    images[0].parentNode.replaceChild(node, images[0]);
}

function replaceImages(){
    let images = document.body.getElementsByTagName('img');
    for (let i = images.length - 1; i >= 0; i--) {
        let element = images[i];
        if (element.alt) {
            let text = document.createTextNode(element.alt);
            element.parentNode.replaceChild(text, element);
        }
    }
}