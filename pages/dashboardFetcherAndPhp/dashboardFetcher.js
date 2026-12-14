export default class dashboardFetcher{


    static async userDashboard(){
        const response= await fetch("dashboardFetcherAndPhp/dashboardController.php?action=getAppointmentInfo",{
            method: "GET",
            credentials: "include"
            });

        const data = await response.json().catch(() => null);
            if(!response.ok){
                console.log("Backend Response:", data);
                throw new Error(data.status|| data.message||data.text);
            }

        return data;
}
}