<?php

namespace Database\Factories;

use App\Models\ProductCategory;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<ProductCategory> */
class ProductCategoryFactory extends Factory
{
    protected $model = ProductCategory::class;

    public function definition(): array
    {
        $name = fake()->unique()->words(2, true);

        return [
            'name' => ucwords($name),
            'slug' => Str::slug($name),
            'description' => fake()->sentence(12),
            'image' => 'product-categories/' . Str::slug($name) . '.jpg',
            'is_active' => true,
            'sort_order' => fake()->numberBetween(0, 20),
            'meta_title' => ucwords($name) . ' | Bindaas Garden Shop',
            'meta_description' => fake()->sentence(16),
            'og_image' => null,
        ];
    }
}