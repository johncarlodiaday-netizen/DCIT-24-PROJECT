<?php
class PatientInfo{
public string $firstName;
public ?string $middleName;
public string $lastName;
public ?string $suffix;
public string $birthDate;
public string $sex;
public string $civilStatus;
public string $nationality;
public string $idType;
public string $idNumber;
public string $emergencyName;
public ?string $emergencyRelation;
public string $emergencyMobile;


public function __construct(
string $firstName,
?string $middleName,
string $lastName,
?string $suffix,
string $birthDate,
string $sex,
string $civilStatus, 
string $nationality,
string $idType,
string $idNumber,
string $emergencyName,
?string $emergencyRelation,
string $emergencyMobile){
$this->firstName        = $firstName;
$this->middleName       = $middleName;
$this->lastName         = $lastName;
$this->suffix           = $suffix;
$this->birthDate        = $birthDate;
$this->sex              = $sex;
$this->civilStatus      = $civilStatus;
$this->nationality      = $nationality;
$this->idType           = $idType;
$this->idNumber         =$idNumber;
$this->emergencyName    =$emergencyName;
$this->emergencyRelation=$emergencyRelation;
$this->emergencyMobile  =$emergencyMobile;

    }


}

?>