<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreBookingRequest;
use App\Http\Resources\BookingResource;
use App\Models\Booking;
use Illuminate\Http\JsonResponse;

class BookingController extends Controller
{
    public function store(StoreBookingRequest $request): JsonResponse
    {
        $booking = Booking::query()->create([
            ...$request->validated(),
            'status' => 'pending',
        ]);

        return (new BookingResource($booking))
            ->response()
            ->setStatusCode(201);
    }
}