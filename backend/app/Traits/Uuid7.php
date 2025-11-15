<?php
namespace App\Traits;

use Ramsey\Uuid\Uuid;

trait Uuid7
{
    protected static function bootUuid7()
    {
        static::creating(function ($model) {
            if (!$model->getKey()) {
                $model->{$model->getKeyName()} = Uuid::uuid7()->toString();
            }
        });
    }

    public function getIncrementing()
    {
        return false; // impede autoincrement
    }

    public function getKeyType()
    {
        return 'string'; // força string
    }
}
