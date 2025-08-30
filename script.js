const startRecordBtn = document.getElementById("start-record-btn");
const stopRecordBtn = document.getElementById("stop-record-btn");
const transcription = document.getElementById("transcription");
const clearBtn = document.getElementById("clear-btn");
const copyBtn = document.getElementById("copy-btn");

let recognition;

if ("webkitSpeechRecognition" in window) {
  recognition = new webkitSpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;

  recognition.onstart = function () {
    startRecordBtn.disabled = true;
    stopRecordBtn.disabled = false;
  };

  recognition.onend = function () {
    startRecordBtn.disabled = false;
    stopRecordBtn.disabled = true;
  };

  recognition.onresult = function (event) {
    let transcript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    transcription.value = transcript;
  };
}

startRecordBtn.addEventListener("click", function () {
  if (recognition) {
    recognition.start();
  }
});

stopRecordBtn.addEventListener("click", function () {
  if (recognition) {
    recognition.stop();
  }
});
clearBtn.addEventListener("click", function () {
  transcription.value = "";
});
copyBtn.addEventListener("click", function () {
  transcription.select();
  document.execCommand("copy");
});
