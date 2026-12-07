<?php
class Database{
 private $URL = "localhost";
 private $USERNAME = "root";
 private $PASSWORD = "";
 private $DATABASENAME = "hospitaldatabase";
public function getURL(): string{
    return $this->URL;
}
public function getUSERNAME(): string{
    return $this->USERNAME;
}
public function getPASSWORD(): string{
    return $this->PASSWORD;
}

public function getDATABASENAME(): string{
    return $this->DATABASENAME;
}
}

?>