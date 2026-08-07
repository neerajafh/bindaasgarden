<?php

namespace Database\Factories;

use App\Models\BlogCategory;
use App\Models\BlogPost;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<BlogPost> */
class BlogPostFactory extends Factory
{
    protected $model = BlogPost::class;

    public function definition(): array
    {
        $title = fake()->unique()->sentence(6);

        return [
            'blog_category_id' => BlogCategory::factory(),
            'user_id' => User::factory(),
            'title' => rtrim($title, '.'),
            'slug' => Str::slug($title),
            'excerpt' => fake()->paragraph(),
            'content' => fake()->paragraphs(6, true),
            'cover_image' => 'blog/' . Str::slug($title) . '.jpg',
            'published_at' => fake()->dateTimeBetween('-1 year', 'now'),
            'is_featured' => fake()->boolean(25),
            'is_active' => true,
            'meta_title' => rtrim($title, '.') . ' | Bindaas Garden',
            'meta_description' => fake()->sentence(18),
            'og_image' => null,
        ];
    }
}