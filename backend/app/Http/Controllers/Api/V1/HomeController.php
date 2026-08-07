<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\BlogPostResource;
use App\Http\Resources\ClientResource;
use App\Http\Resources\PlantResource;
use App\Http\Resources\ProjectResource;
use App\Http\Resources\ServiceResource;
use App\Http\Resources\TestimonialResource;
use App\Models\BlogPost;
use App\Models\Client;
use App\Models\Plant;
use App\Models\Project;
use App\Models\Service;
use App\Models\Setting;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;

class HomeController extends Controller
{
    public function __invoke(): JsonResponse
    {
        $settings = Setting::query()
            ->whereIn('group', ['general', 'homepage', 'seo', 'theme', 'contact', 'social'])
            ->get()
            ->pluck('value', 'key');

        return response()->json([
            'data' => [
                'settings' => $settings,
                'featured_services' => ServiceResource::collection(
                    Service::query()->active()->featured()->orderBy('sort_order')->limit(6)->get()
                ),
                'featured_projects' => ProjectResource::collection(
                    Project::query()->active()->featured()->with('category')->orderBy('sort_order')->limit(6)->get()
                ),
                'featured_plants' => PlantResource::collection(
                    Plant::query()->active()->featured()->orderBy('sort_order')->limit(6)->get()
                ),
                'testimonials' => TestimonialResource::collection(
                    Testimonial::query()->active()->featured()->orderBy('sort_order')->limit(6)->get()
                ),
                'clients' => ClientResource::collection(
                    Client::query()->active()->featured()->orderBy('sort_order')->limit(12)->get()
                ),
                'latest_posts' => BlogPostResource::collection(
                    BlogPost::query()->published()->with(['category', 'author'])->latest('published_at')->limit(3)->get()
                ),
            ],
        ]);
    }
}