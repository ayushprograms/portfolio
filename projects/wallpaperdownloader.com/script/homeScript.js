var mob = document.getElementById("mobile");
var tab = document.getElementById("tablet");
var desk = document.getElementById("desktop");
mob.onclick = function(){
	window.location.href = "mobile.html";
}
tab.onclick = function(){
	window.location.href = "tablet.html";
}
desk.onclick = function(){
	window.location.href = "desktop.html";
}

