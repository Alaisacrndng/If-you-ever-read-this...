const message = `I don’t even know if you’ll ever read this.\nHappy Birthday! I know it's a little bit awkward for me to make this but still, gusto ko ibigay to.\n\How are you? Yung studies mo, kamusta rin? Nagkakamustahan naman tayo but I know there still some boundaries. Btw, I won't make this long. Medyo nagkaproblem kasi sa pagco-code ko e, hahaha. Hindi rin ganon ka-broad pa ang knowledge ko sa ganito.Anyways, happy birthday ulit. Ang wish ko for you is happy ka ngayong birthday mo, matupad lahat ng wishes and goals mo sa buhay, good health, good grades, good partner, and many opportunities in life. Take care, okay?.\n\nWish you all the best<3`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}