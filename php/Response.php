<?php
class Response{
    public $message;
    public $status;
    public $boolean;

    public function __construct(string $message, string $status, bool $bool){
        $this->message = $message;
        $this->status = $status;
        $this->boolean = $bool;
    }

}

?>