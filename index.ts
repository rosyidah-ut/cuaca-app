import axios from "axios";

async function ambilDataCuaca(){
    try{
        console.log("Mengambil data cuaca Jakarta\n");
        interface OpenMeteoHourly {
            hourly: {
                time: string[];
                temperature_2m: number[];
            };
        }
        const response = await axios.get<OpenMeteoHourly>(
            "https://api.open-meteo.com/v1/forecast?latitude=-6.2088&longitude=106.8456&hourly=temperature_2m"
        );
        const data = response.data.hourly;

        console.log("======================================");
        console.log("PRAKIRAAN CUACA JAKARTA");
        console.log("======================================");
        console.log("WAKTU\t\tTEMPERATUR (°C)");
        console.log("--------------------------------------");

        for(let i = 0; i<24; i++){
            console.log(`${data.time[i]}\t${data.temperature_2m[i]}°C`);
        }
        console.log("======================================");
    }
    catch(error:any){
        console.error("Terjadi kesalahan saat mengambil data cuaca:", error.message);
    }
}

ambilDataCuaca();