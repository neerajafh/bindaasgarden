<?php

namespace Database\Factories;

use App\Models\Service;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<Service> */
class ServiceFactory extends Factory
{
    protected $model = Service::class;

    public function definition(): array
    {
        $title = fake()->unique()->words(3, true);

        return [
            'title' => ucwords($title),
            'slug' => Str::slug($title),
            'short_description' => fake()->sentence(12),
            'description' => fake()->paragraphs(3, true),
            'icon' => 'heroicon-o-sparkles',
            'image' => 'services/' . Str::slug($title) . '.jpg',
            'features' => fake()->words(5),
            'price_from' => fake()->randomFloat(2, 999, 49999),
            'is_featured' => fake()->boolean(30),
            'is_active' => true,
            'sort_order' => fake()->numberBetween(0, 50),
            'meta_title' => ucwords($title) . ' | Bindaas Garden',
            'meta_description' => fake()->sentence(20),
            'og_image' => 'services/' . Str::slug($title) . '-og.jpg',
        ];
    }
}