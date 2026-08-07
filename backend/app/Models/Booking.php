<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Booking extends Model
{
    use HasFactory, SoftDeletes;

    public const STATUSES = [
        'pending',
        'confirmed',
        'completed',
        'cancelled',
    ];

    protected $fillable = [
        'name',
        'email',
        'phone',
        'service_id',
        'preferred_date',
        'preferred_time',
        'address',
        'message',
        'status',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'preferred_date' => 'date',
        ];
    }

    public function service()
    {
        return $this->belongsTo(Service::class);
    }
}
