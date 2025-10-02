const fileInput = document.getElementById("fileInput");
const audio = document.getElementById("audio");

fileInput.addEventListener("change", function(){
    const fileInput = this.files[0];
    if(file){
        const objectURL = URL.createObjectURL(file);
        audio.src = objectURL;
    }
})

