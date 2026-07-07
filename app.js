const SHEET_ID = "1lZXJP3CxNNxX4fD5qdmUJUJSC7FnToedtl_r5449JJA";
const SHEET_NAME = "1";

async function loadData() {
  const url = `https://opensheet.elk.sh/${SHEET_ID}/${SHEET_NAME}`;

  const res = await fetch(url);
  const data = await res.json();

  const tbodyTransfer = document.getElementById("dataTransfer");
  const tbodyCash = document.getElementById("dataCash");

  tbodyTransfer.innerHTML = "";
  tbodyCash.innerHTML = "";

  let totalTransfer = 0;
  let totalCash = 0;

  let noTransfer = 1;
  let noCash = 1;

  let tanggalList = [];

  data.forEach(item => {
    const tanggal = item.tanggal;
    const keterangan = item.keterangan;
    const jenis = (item.jenis || "cash").toLowerCase();

    let foto = item.foto || "";

    if (foto.includes("imgur.com") && !foto.includes("i.imgur.com")) {
      const id = foto.split("/").pop();
      foto = `https://i.imgur.com/${id}.jpg`;
    }

    const jumlah = Number(
      (item.jumlah || "0")
        .toString()
        .replace(/[^\d]/g, "")
    );

    // Simpan tanggal untuk periode
    if (tanggal) tanggalList.push(new Date(tanggal));

    // Format tanggal Indonesia
    const tglFormat = new Date(tanggal).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });

    if (jenis === "transfer") {
      tbodyTransfer.innerHTML += `
        <tr>
          <td>${noTransfer++}</td>
          <td>${tglFormat}</td>
          <td>${keterangan}</td>
          <td>Rp ${jumlah.toLocaleString("id-ID")}</td>
          <td>
            ${
              foto
                ? `
                <img
                  src="${foto}"
                  alt="Nota"
                  class="foto-img"
                  onclick="showNota('${foto}')"
                >
                `
                : "-"
            }
          </td>
        </tr>
      `;

      totalTransfer += jumlah;

    } else {
      tbodyCash.innerHTML += `
        <tr>
          <td>${noCash++}</td>
          <td>${tglFormat}</td>
          <td>${keterangan}</td>
          <td>Rp ${jumlah.toLocaleString("id-ID")}</td>
          <td>
            ${
              foto
                ? `
                <img
                  src="${foto}"
                  alt="Nota"
                  class="foto-img"
                  onclick="showNota('${foto}')"
                >
                `
                : "-"
            }
          </td>
        </tr>
      `;

      totalCash += jumlah;
    }
  });

  // Total
  document.getElementById("totalTransfer").innerText =
    totalTransfer.toLocaleString("id-ID");

  document.getElementById("totalCash").innerText =
    totalCash.toLocaleString("id-ID");

  document.getElementById("grandTotal").innerText =
    (totalTransfer + totalCash).toLocaleString("id-ID");

  // Hitung periode
  if (tanggalList.length > 0) {
    const minDate = new Date(Math.min(...tanggalList));
    const maxDate = new Date(Math.max(...tanggalList));

    const format = (d) =>
      d.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric"
      });

    document.getElementById("periode").innerText =
      `Periode: ${format(minDate)} s/d ${format(maxDate)}`;
  }
}

window.loadData = loadData;
loadData();

function showNota(url) {
  const modal = document.createElement("div");

  modal.className = "modal-nota";

  modal.innerHTML = `
    <span class="close-btn">&times;</span>
    <img src="${url}" class="modal-image">
  `;

  document.body.appendChild(modal);

  modal.addEventListener("click", () => {
    modal.remove();
  });
}