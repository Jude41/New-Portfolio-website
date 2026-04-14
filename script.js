// Typing Effect
const text = ["Full-Stack Developer", "Frontend Developer", "Backend Engineer"];
let i = 0, j = 0, currentText = "", isDeleting = false;

function type() {
  currentText = text[i];
  
  if (!isDeleting) {
    document.querySelector(".typing").textContent = currentText.substring(0, j++);
  } else {
    document.querySelector(".typing").textContent = currentText.substring(0, j--);
  }

  if (j == currentText.length) isDeleting = true;
  if (j == 0) {
    isDeleting = false;
    i = (i + 1) % text.length;
  }

  setTimeout(type, isDeleting ? 50 : 100);
}
type();

// Scroll Reveal
function reveal() {
  document.querySelectorAll(".reveal").forEach(el => {
    let top = el.getBoundingClientRect().top;
    let windowHeight = window.innerHeight;

    if (top < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", reveal);

// OPEN MODAL
function openModal(title, desc, img){
  document.getElementById("projectModal").style.display = "flex";
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalDesc").innerText = desc;
  document.getElementById("modalImg").src = img;
}

// CLOSE MODAL
function closeModal(){
  document.getElementById("projectModal").style.display = "none";
}

// CLOSE WHEN CLICK OUTSIDE
window.onclick = function(e){
  const modal = document.getElementById("projectModal");
  if(e.target === modal){
    modal.style.display = "none";
  }
}