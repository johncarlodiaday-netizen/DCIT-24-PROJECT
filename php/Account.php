<?php
class Account{

private string $regUsername;
private string $regPassword;
private string $regEmail;

public function __construct(string $regUsername,string $regPassword,string $regEmail){
    $this-> regUsername = $regUsername;
    $this->regPassword = $regPassword;
    $this->regEmail = $regEmail;
}
public function getUsername():string{
    return $this->regUsername;
}
public function getPassword():string{
    return $this->regPassword;
}
public function getEmail():string{
    return $this->regEmail;
}

}

?>