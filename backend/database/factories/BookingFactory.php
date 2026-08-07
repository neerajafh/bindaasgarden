<?php

namespace Database\Factories;

use App\Models\Booking;
use App\Models\Service;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<Booking> */
class BookingFactory extends Factory
{
    protected $model = Booking::class;

    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->safeEmail(),
            'phone' => fake()->phoneNumber(),
            'service_id' => Service::factory(),
            'preferred_date' => fake()->dateTimeBetween('+1 day', '+60 days'),
            'preferred_time' => fake()->randomElement(['Morning', 'Afternoon', 'Evening']),
            'address' => fake()->address(),
            'message' => fake()->paragraph(),
            'status' => fake()->randomElement(Booking::STATUSES),
            'notes' => null,
        ];
    }
}