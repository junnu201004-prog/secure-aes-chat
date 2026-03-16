let username = ""
let secretKey = "AES_SECRET_KEY"

let socket = new WebSocket("ws://localhost:3000")

function login(){

username = document.getElementById("username").value

document.getElementById("loginBox").style.display="none"
document.getElementById("chatBox").style.display="block"

}

function encrypt(message){

return CryptoJS.AES.encrypt(message,secretKey).toString()

}

function decrypt(cipher){

let bytes = CryptoJS.AES.decrypt(cipher,secretKey)
return bytes.toString(CryptoJS.enc.Utf8)

}

function sendMessage(){

let input = document.getElementById("messageInput")
let message = input.value

if(message==="") return

let encrypted = encrypt(message)

console.log("Encrypted Message:",encrypted)

socket.send(JSON.stringify({

user:username,
message:encrypted

}))

input.value=""

}

socket.onmessage = function(event){

let data = JSON.parse(event.data)

let decrypted = decrypt(data.message)

displayMessage(data.user,decrypted,data.user===username)

}

function displayMessage(user,message,isMine){

let div = document.createElement("div")

div.className = "message " + (isMine ? "sent":"received")

div.innerHTML = `
<b>${user}</b><br>
${message}
<div class="meta">🔐 AES Encrypted</div>
`

document.getElementById("messages").appendChild(div)

}