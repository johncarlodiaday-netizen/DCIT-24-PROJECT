<?php
class Contact{
public string $email;
public string $mobile;
public string $street;
public string $barangay;
public string $city;
public string $province;
public string $zip;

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

$this->mobile= $mobile;

$this->street= $street;

$this->barangay= $barangay;

$this->city= $city;

$this->province= $province;

$this->zip= $zip;
}

}

?>