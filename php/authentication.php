<?php
require_once __DIR__ .'/Database.php';
require_once __DIR__ .'/Response.php';
class Authentication{

public function registrationAuthentication(Account $a):Response{
    $db = new Database();
    $conn = $db->getConnection();
    $registrationExist = $db->registrationChecker($a->getUsername(),$a->getEmail());
    
    if($registrationExist){
    $response = new Response("Account already exist", "Failed");
    return $response;
    }

    if(trim($a->getUsername()) === ''||trim($a->getPassword()) === ''||trim($a->getEmail()) === ''){
        
    $response = new Response("Account already exist", "Failed");
    return $response;
    }
    $db->addAccount($a);
    $response = new Response("Registration Succeful", "Suceess");
    return $response;


    

}
}

?>