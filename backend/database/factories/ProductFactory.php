<?php

namespace Database\Factories;

use App\Models\Product;
use App\Models\ProductCategory;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<Product> */
class ProductFactory extends Factory
{
    protected $model = Product::class;

    public function definition(): array
    {
        $name = fake()->unique()->words(3, true);
        $price = fake()->randomFloat(2, 199, 9999);

        return [
            'product_category_id' => ProductCategory::factory(),
            'name' => ucwords($name),
            'slug' => Str::slug($name),
            'short_description' => fake()->sentence(12),
            'description' => fake()->paragraphs(3, true),
            'sku' => strtoupper(Str::random(8)),
            'price' => $price,
            'sale_price' => fake()->boolean(30) ? round($price * 0.85, 2) : null,
            'stock' => fake()->numberBetween(0, 200),
            'image' => 'products/' . Str::slug($name) . '.jpg',
            'gallery' => [],
            'is_featured' => fake()->boolean(25),
            'is_active' => true,
            'sort_order' => fake()->numberBetween(0, 40),
            'meta_title' => ucwords($name) . ' | Bindaas Garden',
            'meta_description' => fake()->sentence(16),
            'og_image' => null,
        ];
    }
}