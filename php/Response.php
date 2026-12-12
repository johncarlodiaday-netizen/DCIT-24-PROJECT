<?php
class Response{
    public $message;
    public $status;

    public function __construct(string $message, string $status){
        $this->message = $message;
        $this->status = $status;
    }

}

?>