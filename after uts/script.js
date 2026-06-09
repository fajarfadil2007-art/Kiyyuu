const PROJECT_URL = "https://jszatwsulmupzouenhjq.supabase.co";
const API_KEY = "sb_publishable_lmSAa8D4U32rUiNTpO-T9A_NzfA-5Ty";
const TABLE_NAME = "smartphone";

// Endpoint REST API
const url = `${PROJECT_URL}/rest/v1/${TABLE_NAME}?select=*`;

const dataList = document.getElementById("data-list");
const statusMsg = document.getElementById("status-message");

async function getMyData() {

    statusMsg.innerHTML = "<p>Sedang mengambil data...</p>";

    try {

        const response = await fetch(url, {
            method: "GET",
            headers: {
                apikey: API_KEY,
                Authorization: `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        statusMsg.innerHTML = "";
        dataList.innerHTML = "";

        data.forEach(item => {
            dataList.innerHTML += `
                <tr>
                    <td>${item.id}</td>
                    <td>${item.brand}</td>
                    <td>${item.jenis_hp}</td>
                    <td>${item.keluaran_tahun}</td>
                    <td>${item.harga}</td>
                </tr>
            `;
        });

    } catch (error) {

        console.error(error);

        statusMsg.innerHTML =
            `<p style="color:red;">Gagal mengambil data: ${error.message}</p>`;
    }
}

// Jalankan otomatis saat halaman dibuka
getMyData();