<?php
require_once __DIR__ . '/Database.php';
require_once __DIR__ . '/Response.php';
require_once __DIR__ . '/Account.php';
require_once __DIR__ . '/Contact.php';
require_once __DIR__ . '/PatientInfo.php';
class Authentication{

public function registrationAuthentication(Account $a,Contact $c, PatientInfo $p):Response{


    $db = new Database();
    $registrationExist = $db->registrationChecker($a->getUsername(),$a->getEmail());

    if($registrationExist){
    $response = new Response("Account already exist", "Failed",false);
    return $response;
    }

    if(trim($a->getUsername()) === ''||trim($a->getPassword()) === ''||trim($a->getEmail()) === ''){
        
    $response = new Response("username or password cannot be empty", "Failed",false);
    return $response;
    }

    return $db->addAccount($a,$c,$p);
    
}

public function loginAuthentication(object $data){
$db = new Database();

if(trim($data->username ?? '') ==='' || trim($data->password ?? '') ===''){
return new Response("fields cannot be empty", "login failed", false);
}

if($db->loginChecker($data)->boolean){
return new Response("LoginSucceful", "Success", true);
}


return new Response("username or password is wrong", "login failed", false);
}

function logoutUser(): Response {
    $_SESSION = [];

    if (ini_get("session.use_cookies")) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            '',
            time() - 42000,
            $params["path"],
            $params["domain"],
            $params["secure"],
            $params["httponly"]
        );
    }

    session_destroy();

    // Returns false in $response->boolean to toggle your JS logged-in switch OFF
    return new Response("Logged out successfully", "Success", false);
}


}

?>