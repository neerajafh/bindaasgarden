<?php

namespace Database\Factories;

use App\Models\BlogCategory;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<BlogCategory> */
class BlogCategoryFactory extends Factory
{
    protected $model = BlogCategory::class;

    public function definition(): array
    {
        $name = fake()->unique()->words(2, true);

        return [
            'name' => ucwords($name),
            'slug' => Str::slug($name),
            'description' => fake()->sentence(12),
            'is_active' => true,
            'sort_order' => fake()->numberBetween(0, 20),
            'meta_title' => ucwords($name) . ' | Bindaas Garden Blog',
            'meta_description' => fake()->sentence(16),
            'og_image' => null,
        ];
    }
}