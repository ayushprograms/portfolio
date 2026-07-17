const buttons = document.querySelectorAll(".btn");
const boxes = document.querySelectorAll(".wallpaper-box");

// button id → actual category map
const categoryMap = {
  all: "all",
  arts: "arts",
  cars: "car",
  bikes: "bikes",
  climate: "climate",
  animals: "animals",
  flowers: "flowers",
  devotional: "devotional",
  landscape: "landscape",
  sports: "sports",
  lord_rama: "lord_rama",
  fitness: "fitness",
  motivational: "motivational",
  others: "other"
};

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const btnId = btn.id.toLowerCase();
    const category = categoryMap[btnId];

    boxes.forEach(box => {
      if (category === "all") {
        box.style.display = "inline-block";
      } else if (box.id === category) {
        box.style.display = "inline-block";
      } else {
        box.style.display = "none";
      }
    });
  });
});

function check(){
  var body = document.getElementById("bdy");
  var structure = document.getElementById("main-structure");
  var lostStructure = document.getElementById("lost");

  if (navigator.onLine == false) {
    structure.style.display="none";
    lostStructure.style.display="block";
    body.style.backgroundColor="#F6F6F6";
    lostStructure.style.padding="45vh 20%";
    body.style.overflow="hidden";
  } else {
    structure.style.display="block";
    lostStructure.style.display="none";
    lostStructure.style.padding="0px 0px";
    body.style.backgroundImage="none";
    body.style.overflowY="scroll";
  }
}
function troubleload(){
      var load = document.getElementById("reload");
      location.reload();
      if(navigator.onLine == false){
        alert("Troubleshoot Failed!");
      }
}

setInterval(check, 100);

// disable keys

document.addEventListener("keydown", function(e){
  if(e.ctrlKey && e.keyCode == 85){
    e.preventDefault();
    alert("⚠ Warning: Activity Not Allowed!");
    return false;
  }
  if(e.ctrlKey && e.shiftKey && e.keyCode == 73){
    e.preventDefault();
    alert("⚠ Warning: Activity Not Allowed!")
    return false;
  }
})