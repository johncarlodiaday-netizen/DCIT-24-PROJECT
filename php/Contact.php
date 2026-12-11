<?php
class Contact{
private string $email;
private string $mobile;
private string $street;
private string $barangay;
private string $city;
private string $province;
private string $zip;

public function __construct(
string $email,
string $mobile,
string $street,
string $barangay,
string $city,
string $province,
string $zip
){
$this->email = $email;

$this->mobile= $mobile;;

$this->street= $street;;

$this->barangay= $barangay;;

$this->city= $city;;

$this->province= $province;;

$this->zip= $zip;;
}

}

?>