<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Lead extends Model
{
    use HasFactory, SoftDeletes;

    public const STATUSES = [
        'new',
        'contacted',
        'qualified',
        'converted',
        'closed',
    ];

    protected $fillable = [
        'name',
        'email',
        'phone',
        'service_interest',
        'message',
        'source',
        'status',
        'assigned_to',
        'notes',
    ];

    public function assignee()
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }
}
