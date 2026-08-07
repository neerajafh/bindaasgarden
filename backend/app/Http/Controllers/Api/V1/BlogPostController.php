<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\BlogCategoryResource;
use App\Http\Resources\BlogPostResource;
use App\Models\BlogCategory;
use App\Models\BlogPost;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class BlogPostController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $query = BlogPost::query()
            ->published()
            ->with(['category', 'author'])
            ->latest('published_at');

        if ($request->boolean('featured')) {
            $query->featured();
        }

        if ($request->filled('category')) {
            $query->whereHas('category', fn ($q) => $q->where('slug', $request->string('category')));
        }

        return BlogPostResource::collection($query->paginate((int) $request->integer('per_page', 10)));
    }

    public function show(BlogPost $blogPost): BlogPostResource
    {
        abort_unless($blogPost->is_active && $blogPost->published_at && $blogPost->published_at <= now(), 404);

        $blogPost->load(['category', 'author']);

        return new BlogPostResource($blogPost);
    }

    public function categories(): AnonymousResourceCollection
    {
        return BlogCategoryResource::collection(
            BlogCategory::query()->active()->withCount('posts')->orderBy('sort_order')->get()
        );
    }
}