(function () {
  "use strict";

  function $(selector) {
    return document.querySelector(selector);
  }

  function setText(selector, value) {
    var el = $(selector);
    if (el) {
      el.textContent = value || "-";
    }
  }

  function showNotice(target, message) {
    if (!target) {
      return;
    }
    target.textContent = message;
    target.classList.add("notice");
  }

  function setList(selector, items) {
    var el = $(selector);
    if (!el) {
      return;
    }
    el.innerHTML = "";
    if (!items || !items.length) {
      var emptyItem = document.createElement("li");
      emptyItem.textContent = "-";
      el.appendChild(emptyItem);
      return;
    }
    items.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      el.appendChild(li);
    });
  }

  function buildRecommendation(data) {
    var durasi = Number(data.durasi) || 0;
    var hambatanList = data.hambatanList || [];
    var rekomendasi = "Pomodoro";

    if (data.distraksi === "tinggi") {
      rekomendasi = "Pomodoro 25 menit";
    } else if (durasi > 50) {
      rekomendasi = "Deep Work";
    } else if (durasi <= 25) {
      rekomendasi = "Ringkas 15 menit";
    }

    var saran = [];
    if (hambatanList.indexOf("notifikasi") >= 0) {
      saran.push("Aktifkan mode fokus dan matikan HP selama sesi.");
    }
    if (hambatanList.indexOf("ngantuk") >= 0) {
      saran.push("Minum air putih dan ambil jeda 5 menit sebelum mulai.");
    }
    if (hambatanList.indexOf("overthinking") >= 0) {
      saran.push("Tulis 3 langkah kecil agar mulai lebih mudah.");
    }
    if (hambatanList.indexOf("chatting") >= 0) {
      saran.push("Jadwalkan waktu chat setelah sesi fokus selesai.");
    }
    if (!saran.length) {
      saran.push("Siapkan ruang belajar rapi dan satu target utama.");
    }

    return {
      rekomendasi: rekomendasi,
      saran: saran,
    };
  }

  function handleRencana() {
    var form = $("#rencana-form");
    if (!form) {
      return;
    }

    var notice = $("#rencana-notice");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var hambatanList = Array.prototype.slice
        .call(form.querySelectorAll("input[name='hambatan']:checked"))
        .map(function (item) {
          return item.value;
        })
        .filter(Boolean);

      var hambatan = hambatanList.join(", ");

      var data = {
        nama: form.nama.value.trim(),
        kelas: form.kelas.value.trim(),
        target: form.target.value.trim(),
        durasi: form.durasi.value,
        mulai: form.mulai.value,
        distraksi: form.distraksi.value,
        hambatan: hambatan || "-",
        hambatanList: hambatanList,
        metode: "-",
      };

      var ai = buildRecommendation(data);
      data.metode = ai.rekomendasi;

      localStorage.setItem("rencanaBelajar", JSON.stringify(data));

      setText("#hasil-nama", data.nama);
      setText("#hasil-kelas", data.kelas);
      setText("#hasil-target", data.target);
      setText("#hasil-durasi", data.durasi + " menit");
      setText("#hasil-mulai", data.mulai);
      setText("#hasil-distraksi", data.distraksi);
      setText("#hasil-hambatan", data.hambatan);
      setText("#hasil-metode", data.metode);
      setText("#hasil-rekomendasi", ai.rekomendasi);
      setList("#hasil-saran", ai.saran);

      showNotice(notice, "Rencana belajar tersimpan di browser.");
      form.reset();
    });

    var saved = localStorage.getItem("rencanaBelajar");
    if (saved) {
      try {
        var data = JSON.parse(saved);
        setText("#hasil-nama", data.nama);
        setText("#hasil-kelas", data.kelas);
        setText("#hasil-target", data.target);
        setText("#hasil-durasi", data.durasi + " menit");
        setText("#hasil-mulai", data.mulai);
        setText("#hasil-distraksi", data.distraksi);
        setText("#hasil-hambatan", data.hambatan);
        var ai = buildRecommendation(data);
        data.metode = ai.rekomendasi;
        setText("#hasil-metode", data.metode);
        setText("#hasil-rekomendasi", ai.rekomendasi);
        setList("#hasil-saran", ai.saran);
      } catch (err) {
        localStorage.removeItem("rencanaBelajar");
      }
    }
  }

  function handleKontak() {
    var form = $("#kontak-form");
    if (!form) {
      return;
    }

    var notice = $("#kontak-notice");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var entry = {
        nama: form.nama.value.trim(),
        email: form.email.value.trim(),
        kategori: form.kategori.value,
        pesan: form.pesan.value.trim(),
        waktu: new Date().toISOString(),
      };

      var list = [];
      try {
        list = JSON.parse(localStorage.getItem("feedbackList")) || [];
      } catch (err) {
        list = [];
      }

      list.push(entry);
      localStorage.setItem("feedbackList", JSON.stringify(list));
      showNotice(notice, "Terima kasih, pesanmu tersimpan.");
      form.reset();
    });
  }

  function handleChecklist() {
    var checklist = document.querySelectorAll("[data-checklist]");
    if (!checklist.length) {
      return;
    }

    var saved = localStorage.getItem("pomodoroChecklist");
    if (saved) {
      try {
        var values = JSON.parse(saved);
        checklist.forEach(function (item, index) {
          item.checked = Boolean(values[index]);
        });
      } catch (err) {
        localStorage.removeItem("pomodoroChecklist");
      }
    }

    checklist.forEach(function (item) {
      item.addEventListener("change", function () {
        var values = Array.prototype.slice.call(checklist).map(function (input) {
          return input.checked;
        });
        localStorage.setItem("pomodoroChecklist", JSON.stringify(values));
      });
    });
  }

  function handleTimer() {
    var display = $("#timer-display");
    var startBtn = $("#timer-start");
    var pauseBtn = $("#timer-pause");
    var resetBtn = $("#timer-reset");

    if (!display || !startBtn || !pauseBtn || !resetBtn) {
      return;
    }

    var defaultSeconds = 25 * 60;
    var remaining = defaultSeconds;
    var timerId = null;

    function formatTime(totalSeconds) {
      var hours = Math.floor(totalSeconds / 3600);
      var minutes = Math.floor((totalSeconds % 3600) / 60);
      var seconds = totalSeconds % 60;

      var hh = String(hours).padStart(2, "0");
      var mm = String(minutes).padStart(2, "0");
      var ss = String(seconds).padStart(2, "0");

      return hh + ":" + mm + ":" + ss;
    }

    function render() {
      display.textContent = formatTime(remaining);
    }

    function tick() {
      if (remaining <= 0) {
        clearInterval(timerId);
        timerId = null;
        remaining = 0;
        render();
        return;
      }
      remaining -= 1;
      render();
    }

    startBtn.addEventListener("click", function () {
      if (timerId) {
        return;
      }
      timerId = setInterval(tick, 1000);
    });

    pauseBtn.addEventListener("click", function () {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    });

    resetBtn.addEventListener("click", function () {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      remaining = defaultSeconds;
      render();
    });

    render();
  }

  handleRencana();
  handleKontak();
  handleChecklist();
  handleTimer();
})();
