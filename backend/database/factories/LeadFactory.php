<?php

namespace Database\Factories;

use App\Models\Lead;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<Lead> */
class LeadFactory extends Factory
{
    protected $model = Lead::class;

    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->safeEmail(),
            'phone' => fake()->phoneNumber(),
            'service_interest' => fake()->randomElement(['Landscape Design', 'Garden Maintenance', 'Terrace Garden', 'Plant Rental']),
            'message' => fake()->paragraph(),
            'source' => fake()->randomElement(['website', 'referral', 'instagram', 'google']),
            'status' => fake()->randomElement(Lead::STATUSES),
            'assigned_to' => null,
            'notes' => null,
        ];
    }
}