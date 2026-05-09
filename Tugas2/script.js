function hitungBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const heightCm = parseFloat(document.getElementById("height").value);
  const age = document.getElementById("age").value;

  if (!weight || !heightCm || !age) {
    alert("Harap isi semua field input!");
    return;
  }

  const heightInMeter = heightCm / 100;
  const bmi = weight / (heightInMeter * heightInMeter);
  const bmiFixed = bmi.toFixed(1);

  document.getElementById("bmi-value").textContent = bmiFixed;

  let category = "";
  let desc = "";

  if (bmi < 18.5) {
    category = "Kekurangan Berat Badan";
    desc = "Berat badan kamu kurang dari ideal. Pertimbangkan pola makan bergizi.";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    category = "Normal";
    desc = "Selamat! Berat badan kamu ideal. Pertahankan dengan pola makan sehat.";
  } else if (bmi >= 25.0 && bmi <= 29.9) {
    category = "Kelebihan Berat Badan";
    desc = "Berat badan kamu sedikit di atas ideal. Mulai perbaiki pola makan.";
  } else {
    category = "Obesitas";
    desc = "Berat badan kamu jauh di atas ideal. Segera konsultasikan dengan dokter.";
  }

  document.getElementById("bmi-category").textContent = category;
  document.getElementById("bmi-desc").textContent = desc;
  document.getElementById("result").style.display = "block";
}

function resetForm() {
  document.getElementById("weight").value = "";
  document.getElementById("height").value = "";
  document.getElementById("age").value = "";
  document.getElementById("gender").selectedIndex = 0;
  document.getElementById("result").style.display = "none";
}
