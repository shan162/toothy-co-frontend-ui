<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Procedure extends Model
{
    protected $primaryKey = 'procedure_id';
    protected $fillable = ['procedure_name', 'description', 'estimated_cost'];
}
