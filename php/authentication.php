<?php
require_once __DIR__ .'/Database.php';
class Authentication{

public function registrationAuthentication(Account $a): string{
    $db = new Database();
    $conn = $db->getConnection();
    $registrationChecker = $db->accountExist($a->getUsername(),$a->getEmail(), $conn);
    
    if($registrationChecker){
        //logic nalang men
    return "Account already exist";
    }
    else{
        //logic nalang men
    return "Registration complete";
    }

}
}

?>