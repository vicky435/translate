async function uploadFile() {

let fileInput = document.getElementById("fileInput");

if (fileInput.files.length === 0) {
alert("Please select an audio file");
return;
}

let file = fileInput.files[0];

let formData = new FormData();
formData.append("file", file);

try {

let response = await fetch("http://127.0.0.1:5000/transcribe", {
method: "POST",
body: formData
});

console.log("Response status:", response.status);

let text = await response.text();
console.log("Raw response:", text);

let data = JSON.parse(text);

document.getElementById("transcript").value = data.text;

} catch (error) {

console.error("Upload error:", error);
alert("Transcription failed");

}

}

async function translateText(){

let text = document.getElementById("transcript").value
let lang = document.getElementById("language").value

let response = await fetch("http://127.0.0.1:5000/translate",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
text:text,
lang:lang
})

})

let data = await response.json()

document.getElementById("translated").value = data.translated

}


function startSpeech(){

const recognition = new webkitSpeechRecognition()

recognition.lang = "en-US"

recognition.onresult = function(event){

document.getElementById("transcript").value =
event.results[0][0].transcript

}

recognition.start()

}


async function translateText(){

let text = document.getElementById("transcript").value
let lang = document.getElementById("language").value

let response = await fetch("http://localhost:5000/translate",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
text:text,
lang:lang
})

})

let data = await response.json()

document.getElementById("translated").value = data.translated

}
