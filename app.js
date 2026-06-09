let current_day = 1;

function getChallenge(day) {
    return window.CHALLENGES[day - 1];
}


//Progress - done | failed | pending
let progress = {}
for(let i = 1; i<=90; i++){
    progress[i]= {
        wakeup: "pending",
        meditation: "pending",
        reading: "pending"
    }
}

let mattered = {}
for(let i = 1; i<=90; i++){
    mattered[i] = {
        did_it_matter:"pending"
    }
}

let completed = {}
for(let i = 1; i<=90; i++){
    completed[i] = {
        done: false
    }
}



let reflections = {}

for(let i = 1; i<=90; i++){
    reflections[i]= {
        learned: " ",
        win: " ",
        failure: " ",
        fear: "",
        dnotes: " " ,
        gratitude:""
    }
}
//exuses and dailyNotes

let identity = {}

for(let i=1; i<=90; i++){
    identity[i] = {
        smartXP: 0,
        strongXP: 0,
        wealthyXP: 0,

        smartNotes: "",
        strongNotes: "",
        wealthyNotes: ""
    }
}




function plusIdid(category){
    if(identity[current_day][category] < 7){
        identity[current_day][category] = (identity[current_day][category]) + 1;
        calcRank();
    }
    else{
        //Not possible to add more than 7
    }
    localStorage.setItem("identity",JSON.stringify(identity));
}

function minusIdid(category){
    if(identity[current_day][category] > 0){
        identity[current_day][category] = (identity[current_day][category]) - 1;
        calcRank();
    }
    else{
        //Not possible to subtract less than 0
    }
    localStorage.setItem("identity",JSON.stringify(identity));
}



function calcRank(){
    let total = identity[current_day].smartXP + identity[current_day].strongXP + identity[current_day].wealthyXP;
    let rank;
    if(total>=0 && total <= 4){
        rank = "Wanderer";
    }
    else if(total>=5 && total <= 9){
        rank = "Student";
    }
    else if(total >=10 && total <= 14){
        rank = "Builder";
    }
    else if(total >=15 && total <= 19){
        rank = "Warrior";
    }
    else if(total >= 20){
        rank = "Legend";
    }
    document.getElementById("rank").textContent = rank;
    document.getElementById("todays_xp").textContent = `Today's XP: ${total}xp`;
    document.getElementById("smart-xp-value").textContent = `${identity[current_day].smartXP}`;
    document.getElementById("strong-xp-value").textContent = `${identity[current_day].strongXP}`;
    document.getElementById("wealthy-xp-value").textContent = `${identity[current_day].wealthyXP}`;

}


function displayIdentity(day){

    let total = identity[day].smartXP + identity[day].strongXP + identity[day].wealthyXP;
    let rank;
    if(total>=0 && total <= 4){
        rank = "Wanderer";
    }
    else if(total>=5 && total <= 9){
        rank = "Student";
    }
    else if(total >=10 && total <= 14){
        rank = "Builder";
    }
    else if(total >=15 && total <= 19){
        rank = "Warrior";
    }
    else if(total >= 20){
        rank = "Legend";
    }

    //Displaying Total XP and Rank
    document.getElementById("todays_xp").textContent =  `Today's XP: ${total}xp`;
    document.getElementById("rank").textContent = `${rank}`;

    //Displaying individual XP's
    document.getElementById("smart-xp-value").textContent = `${identity[day].smartXP}`;
    document.getElementById("strong-xp-value").textContent = `${identity[day].strongXP}`;
    document.getElementById("wealthy-xp-value").textContent = `${identity[day].wealthyXP}`;

    //Displaying Notes
    document.getElementById("what-smart").value = identity[day].smartNotes;
    document.getElementById("what-strong").value = identity[day].strongNotes;
    document.getElementById("what-wealthy").value = identity[day].wealthyNotes;

}

function saveIdentity(){
    const notes_smart_obj = document.getElementById("what-smart");
    const notes_strong_obj = document.getElementById("what-strong");
    const notes_wealthy_obj = document.getElementById("what-wealthy");

    identity[current_day].smartNotes = notes_smart_obj.value;
    identity[current_day].strongNotes = notes_strong_obj.value;
    identity[current_day].wealthyNotes = notes_wealthy_obj.value;

    localStorage.setItem("identity", JSON.stringify(identity));
}









function check_bounced(current_day){
    let bounceCount = 0;
    let additionalMinutes = 0;
    if(progress[current_day].wakeup === 'failed'){
        bounceCount++;
    }

    if(progress[current_day].meditation === 'failed'){
        bounceCount++;
    }

    if(progress[current_day].reading === 'failed'){
        bounceCount++;
    }

    additionalMinutes = bounceCount*45;
    return additionalMinutes;
}    

function renderChallenge(day) {
    const challenge = getChallenge(day);

    document.getElementById("dayText").textContent = `Day ${day}`;

    document.getElementById("title").textContent = challenge.title;

    document.getElementById("description").textContent = challenge.description;

    document.getElementById("category").textContent = challenge.category;

    //Button
    document.getElementById("wakeup_btn").textContent = progress[day].wakeup;
    document.getElementById("meditation_btn").textContent = progress[day].meditation;
    document.getElementById("reading_btn").textContent = progress[day].reading;

    let extraTaskMinutes = check_bounced(day);
    if(extraTaskMinutes > 0){
        document.getElementById("bonus-reading").textContent = `Read books for ${extraTaskMinutes} minutes`;
    }
    else{
        document.getElementById("bonus-reading").textContent = " ";
    }

    //Mattered
    document.getElementById("mattered_btn").textContent = mattered[day].did_it_matter;

    //Completed
    document.getElementById("day_complete").checked = completed[day].done;

    //Streak
    calculateStreak(day);
    //Fully Completed Days
    fullyCompleted();
    //RANK && XP
    //Identity Notes

}

function calculateStreak(day){
    let streak = 0;
    let wowfactor = 0;
    
    if(day === 1){
        if(progress[day].wakeup==="done" && progress[day].meditation==="done" && progress[day].reading==="done"){
            streak++;
        }
        else if(progress[day].wakeup==="failed"|| progress[day].meditation==="failed" || progress[day].reading==="failed"){
            streak = 0;
        }
    }
    else if(progress[day-1].wakeup==="pending" || progress[day-1].meditation==="pending" || progress[day-1].reading==="pending"){
        wowfactor = 1;
    }

    else{
        for(let i = 1; i<=day; i++){
            if(progress[i].wakeup === "done" && progress[i].meditation === "done" && progress[i].reading === "done"){
                streak++;
            }
            else if(progress[i].wakeup==="failed"|| progress[i].meditation==="failed" || progress[i].reading==="failed"){
                streak = 0;
            }
        }        
    }
    if(wowfactor === 1){
        document.getElementById("streak-box").textContent = "Streak: Finish previous days before checking this streak";
    }
    else{
        document.getElementById("streak-box").textContent =`Streak: ${streak} days`;
        localStorage.setItem("streak",streak);
    }
}



function fullyCompleted(){
    let ufullCompleted = 0;
    for(let i=1; i<=90; i++){
        if(progress[i].wakeup === "done" && progress[i].meditation==="done" && progress[i].reading==="done"){
            ufullCompleted++;
        }
    }
    localStorage.setItem("fully_completed_day",ufullCompleted);
    document.getElementById("fully-completed-box").textContent = `Fully Completed Days: ${ufullCompleted}`;
}

function loadProgress(){
    let progressData = localStorage.getItem("progress");
    if(progressData){
        progress = JSON.parse(progressData); 
    }
}

function loadMattered(){
    let matteredData = localStorage.getItem("mattered");
    if(matteredData){
        mattered = JSON.parse(matteredData);
    }
}

function loadCompleted(){
    let completedData = localStorage.getItem("completed");
    if(completedData){
        completed = JSON.parse(completedData);
    }
}

function loadIdentity(){
    let data = localStorage.getItem("identity");
    if(data){
        identity = JSON.parse(data);
    }
}




let notesEveryday = "";
let excusesMade = "";

function loadReflection(){
    let data = localStorage.getItem("reflection");
    let eNotesData = localStorage.getItem("notesEveryday");
    let eExcusesData = localStorage.getItem("excusesMade");

    if(data){
        reflections = JSON.parse(data);
    }
    if(eNotesData){
        notesEveryday = JSON.parse(eNotesData);
    }
    if(eExcusesData){
        excusesMade = JSON.parse(eExcusesData);
    }
}





function displayReflection(day){
    document.getElementById("learned").value = reflections[day].learned;
    document.getElementById("win").value = reflections[day].win;
    document.getElementById("failure").value = reflections[day].failure;
    document.getElementById("fear").value = reflections[day].fear;
    document.getElementById("d-notes").value = reflections[day].dnotes;
    document.getElementById("e-notes").value = notesEveryday;
    document.getElementById("excuses").value = excusesMade;
    document.getElementById("gratatuie").value = reflections[day].gratitude;
}



//Create Selector Dynamically

const selector = document.getElementById("daySelector");

for (let i = 1; i <= 90; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = `Day ${i}`;
    selector.appendChild(option);
}

selector.addEventListener("change", function (event) {
    current_day = Number(event.target.value);
    renderChallenge(current_day);
    displayReflection(current_day);
    displayIdentity(current_day);
})



//Button Cycle

function cycleStatus(task){
    let currentState = progress[current_day][task];
    let nextState;
    if(currentState === "pending"){
        nextState = "done";
    }
    else if(currentState === "done"){
        nextState = "failed";
    }
    else if(currentState === 'failed'){
        nextState = "pending";
    }

    progress[current_day][task] = nextState;
    renderChallenge(current_day);
    localStorage.setItem("progress",JSON.stringify(progress));
}

function cycleMattered(){
    let currentState = mattered[current_day].did_it_matter;
    let nextState;
    if(currentState === "pending"){
        nextState = "Yes";
    }
    else if(currentState === "Yes"){
        nextState = "No";
    }
    else if(currentState === "No"){
        nextState = "pending";
    }
    mattered[current_day].did_it_matter = nextState;
    renderChallenge(current_day);
    localStorage.setItem("mattered",JSON.stringify(mattered));
}

function toggleCompleted(){
    completed[current_day].done = !completed[current_day].done;
    renderChallenge(current_day);
    localStorage.setItem("completed",JSON.stringify(completed));
}



document.querySelectorAll("textarea").forEach(textarea => {

    textarea.addEventListener("input", () => {
        textarea.style.height = "auto";
        textarea.style.height = textarea.scrollHeight + "px";
        SaveReflection();
        saveIdentity();
    });

});


//Save Reflection

function SaveReflection(){
    const learnedObj = document.getElementById("learned");
    const winObj = document.getElementById("win");
    const failureObj = document.getElementById("failure");
    const fearObj = document.getElementById("fear");
    const dnotesObj = document.getElementById("d-notes");
    const gratitudeObj = document.getElementById("gratatuie")

    const everydayNotesOBJ = document.getElementById("e-notes");
    const excusesMadeOBJ = document.getElementById("excuses");

    reflections[current_day].learned = learnedObj.value;
    reflections[current_day].win = winObj.value;
    reflections[current_day].failure = failureObj.value;
    reflections[current_day].fear = fearObj.value;
    reflections[current_day].dnotes = dnotesObj.value;
    reflections[current_day].gratitude = gratitudeObj.value;
    
    notesEveryday = everydayNotesOBJ.value;
    excusesMade = excusesMadeOBJ.value;

    //Save into localstorage
    localStorage.setItem("reflection",JSON.stringify(reflections));
    localStorage.setItem("notesEveryday",JSON.stringify(notesEveryday));
    localStorage.setItem("excusesMade",JSON.stringify(excusesMade));
}

loadReflection();
loadProgress();
loadMattered();
loadCompleted();
loadIdentity();

renderChallenge(current_day);
displayReflection(current_day);
displayIdentity(current_day);