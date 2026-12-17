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

    
    static async updateAppointmentStatus(appointmentId, status){
        return dashboardFetcher.postAction({ action: "updateAppointmentStatus", appointmentId, status });
    }

    
    static async deleteAppointment(appointmentId){
        return dashboardFetcher.postAction({ action: "deleteAppointment", appointmentId });
    }

    
    static async postAction(body){
        const response = await fetch("dashboardFetcherAndPhp/dashboardController.php",{
            method: "POST",
            headers: {"Content-type":"application/json"},
            credentials: "include",
            body: JSON.stringify(body)
        });

        const data = await response.json().catch(() => null);
        if(!response.ok || !data || !data.boolean){
            throw new Error((data && data.message) || "Something went wrong. Please try again.");
        }
        return data;
    }
}