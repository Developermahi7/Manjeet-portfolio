function openTerminal(){
    document.getElementById("terminal").style.display = "block";
}

document.getElementById("commandInput").addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        const cmd = this.value.toLowerCase();
        const output = document.getElementById("output");

        if(cmd === "about"){
            output.innerHTML += "<p>Senior .NET Developer with 4+ years enterprise experience.</p>";
        }
        else if(cmd === "projects"){
            output.innerHTML += "<p>Banking Systems | CRM Dialer | Government Portals</p>";
        }
        else if(cmd === "skills"){
            output.innerHTML += "<p>C#, ASP.NET Core, SQL, Encryption</p>";
        }
        else{
            output.innerHTML += "<p>Unknown command</p>";
        }

        this.value = "";
    }
});
function closeTerminal() {
    document.getElementById("terminal").style.display = "none";
}

document.getElementById("commandInput").addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        const cmd = this.value.toLowerCase().trim();
        const output = document.getElementById("output");
        let response = "";

        if(cmd === "help") {
            response = "Available: about, projects, skills, voice-on, clear";
        } else if(cmd === "voice-on") {
            toggleVoice();
            response = "AI Voice Protocol Activated.";
        } else if(cmd === "clear") {
            output.innerHTML = "";
            this.value = "";
            return;
        } else if(cmd === "about") {
            response = "Loading Manjeet's decrypted profile... Senior .NET Developer identified.";
        } else {
            response = `Command '${cmd}' not recognized. Type 'help'.`;
        }

        output.innerHTML += `<p><span style="color:cyan">> ${cmd}</span><br>${response}</p>`;
        this.value = "";
        output.scrollTop = output.scrollHeight;
    }
});