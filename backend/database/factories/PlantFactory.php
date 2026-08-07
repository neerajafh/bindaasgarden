<?php

namespace Database\Factories;

use App\Models\Plant;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<Plant> */
class PlantFactory extends Factory
{
    protected $model = Plant::class;

    public function definition(): array
    {
        $name = fake()->unique()->words(2, true);

        return [
            'name' => ucwords($name),
            'slug' => Str::slug($name),
            'scientific_name' => fake()->words(2, true),
            'short_description' => fake()->sentence(10),
            'description' => fake()->paragraphs(2, true),
            'care_level' => fake()->randomElement(['Easy', 'Moderate', 'Advanced']),
            'light_requirement' => fake()->randomElement(['Low', 'Medium', 'Bright Indirect', 'Full Sun']),
            'water_requirement' => fake()->randomElement(['Low', 'Moderate', 'High']),
            'price' => fake()->randomFloat(2, 149, 4999),
            'image' => 'plants/' . Str::slug($name) . '.jpg',
            'gallery' => [],
            'is_featured' => fake()->boolean(30),
            'is_active' => true,
            'sort_order' => fake()->numberBetween(0, 40),
            'meta_title' => ucwords($name) . ' | Bindaas Garden',
            'meta_description' => fake()->sentence(16),
            'og_image' => null,
        ];
    }
}