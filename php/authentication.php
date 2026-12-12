<?php
require_once __DIR__ .'/Database.php';
require_once __DIR__ .'/Response.php';
class Authentication{

public function registrationAuthentication(Account $a,Contact $c, PatientInfo $p):Response{


    $db = new Database();
    $registrationExist = $db->registrationChecker($a->getUsername(),$a->getEmail());
    $patientId = $db->getAccountId($a->getUsername());
    
    if($registrationExist){
    $response = new Response("Account already exist", "Failed");
    return $response;
    }

    if(trim($a->getUsername()) === ''||trim($a->getPassword()) === ''||trim($a->getEmail()) === ''){
        
    $response = new Response("Account already exist", "Failed");
    return $response;
    }

    $db->addAccount($a,$c,$p);
    $response = new Response("Registration Succeful", "Suceess");
    return $response;


    

}
}

?>