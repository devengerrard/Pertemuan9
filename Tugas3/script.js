function applyChanges() {
  const bg = document.getElementById("bgCol").value;
  const btn = document.getElementById("btnCol").value;
  const txt = document.getElementById("txtCol").value;
  const output = document.getElementById("textOutput");

  document.body.style.backgroundColor = bg;

  const button = document.getElementById("mainBtn");
  button.style.backgroundColor = btn;
  button.style.color = btn === "yellow" || btn === "white" ? "black" : "white";
  output.style.color = txt;

  const colorNames = {
    red: "merah",
    blue: "biru",
    green: "hijau",
    yellow: "kuning",
    black: "hitam",
  };
  output.textContent = "Ini " + colorNames[txt];
}
