let inputHtml=`<!DOCTYPE html>
<html>
    <head></head>
    <body>
        <p>Web de viajes</p>
        <div class="product"></div>
        <div class="imagen">
            <img src="beach.jpg"/>
        </div>
        <div class="cotent">
            <p class="title">vacaciones en la playa</p>
            <p class="title">para dos personas con pension completa</p>
            <p class="title">165&euro; por noche/persona</p>
        </div>
        
    </body>

</html>`;

class Extractor{
    #value;

    constructor(html, pattern){
        this.#value=this.#extract(html, pattern);
    }

    get value(){
        return this.#value;
    }

    #extract(html, pattern){
        let capture=pattern.exec(html);
        return capture[1];
    }
}

class Product{
    #title;
    #image;

    constructor(title, image){
        this.#title=title;
        this.#image=image;
    }

    get title(){
        return this.#title;
    }

    get image(){
        return this.#image;
    }
}

let image= new Extractor(inputHtml, new RegExp(/<img src="(?<image>.*)"\/>/));
let title= new Extractor(inputHtml, new RegExp(/<p class="title">(.*)<\/p>/));

//console.log(image.value);
//console.log(title.value);

let product= new Product(title.value, image.value);
console.log(product);
console.log(product.title);
console.log(product.image);