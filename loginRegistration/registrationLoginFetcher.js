export default class registrationLoginFetcher{

    static async loginAuthentication(username,password){
        const loginInput = {
            usernameInput:username,
            passwordInput:password
        }
        const response = await fetch("RegistrationAndLoginPHP/authentication.php",{
            method:"POST",
            headers:{"Content-type":"application/json"},
            body:JSON.stringify(loginInput)
        });

        const data = await response.json();

        if(!response.ok){
            console.error("Backend validation error details:", data);
            throw new Error(data.status || data.message || data.text);
        }

        return data;
        
    }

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
    
}