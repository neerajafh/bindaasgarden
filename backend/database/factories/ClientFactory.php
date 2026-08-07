<?php

namespace Database\Factories;

use App\Models\Client;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<Client> */
class ClientFactory extends Factory
{
    protected $model = Client::class;

    public function definition(): array
    {
        $name = fake()->unique()->company();

        return [
            'name' => $name,
            'logo' => 'clients/' . Str::slug($name) . '.png',
            'website' => fake()->url(),
            'industry' => fake()->randomElement(['Hospitality', 'Real Estate', 'Corporate', 'Residential', 'Education']),
            'is_featured' => fake()->boolean(50),
            'is_active' => true,
            'sort_order' => fake()->numberBetween(0, 20),
        ];
    }
}