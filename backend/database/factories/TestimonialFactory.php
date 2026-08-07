<?php

namespace Database\Factories;

use App\Models\Testimonial;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<Testimonial> */
class TestimonialFactory extends Factory
{
    protected $model = Testimonial::class;

    public function definition(): array
    {
        return [
            'client_name' => fake()->name(),
            'client_title' => fake()->jobTitle(),
            'company' => fake()->company(),
            'content' => fake()->paragraph(3),
            'rating' => fake()->numberBetween(4, 5),
            'avatar' => null,
            'project_id' => null,
            'is_featured' => fake()->boolean(40),
            'is_active' => true,
            'sort_order' => fake()->numberBetween(0, 20),
        ];
    }
}