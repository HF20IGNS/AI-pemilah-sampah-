let model;
const video = document.getElementById("camera");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const resultText = document.getElementById("result");

// Aktifkan kamera
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    video.srcObject = stream;
  })
  .catch(err => {
    console.error("Kamera tidak bisa dibuka:", err);
  });

// Load model
async function loadModel() {
  model = await tf.loadLayersModel("model/model.json");
  console.log("Model siap digunakan!");
  predict(); // mulai prediksi setelah model siap
}
loadModel();

// Fungsi prediksi
async function predict() {
  if (!model) return;

  ctx.drawImage(video, 0, 0, 224, 224);
  let img = tf.browser.fromPixels(canvas).toFloat().expandDims(0);

  let prediction = model.predict(img);
  let data = await prediction.data();

  // cari index dengan nilai tertinggi
  let maxValue = Math.max(...data);
  let maxIndex = data.indexOf(maxValue);

  // label sesuai dataset (2 kelas)
  let labels = ["Kertas", "Plastik"];

  // tampilkan hasil deteksi langsung tanpa threshold tambahan
  resultText.innerText = "Hasil deteksi: " + labels[maxIndex];

  setTimeout(predict, 100);
}

let img = tf.browser.fromPixels(canvas)
  .toFloat()
  .div(tf.scalar(255))
  .expandDims(0);

if (maxValue < 0.6) {
  resultText.innerText = "Hasil deteksi: Tidak yakin";
} else {
  resultText.innerText = "Hasil deteksi: " + labels[maxIndex];
}