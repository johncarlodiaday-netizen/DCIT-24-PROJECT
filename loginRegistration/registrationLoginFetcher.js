export default class registrationLoginFetcher{


    static async registrationAuthentication(registrationInput){
        const response =await fetch("RegistrationAndLoginPHP/RegistrationController.php",{
            method:"POST",
            headers:{"Content-type":"application/json"},
            body:JSON.stringify(registrationInput)
        })

        const data = await response.json();
        if(!response.ok){
            console.log("Backend Response:", data);
            throw new Error(data.status|| data.message||data.text);
        }

        return data;
        
    }

    static async loginAuthentication(loginInput){
        const response =await fetch("RegistrationAndLoginPHP/LoginController.php",{
            method:"POST",
            headers:{"Content-type":"application/json"},
            body:JSON.stringify(loginInput)
        })

        const data = await response.json();
        if(!response.ok){
            console.log("Backend Response:", data);
            throw new Error(data.status|| data.message||data.text);
        }

        return data;
        
    }
    
}