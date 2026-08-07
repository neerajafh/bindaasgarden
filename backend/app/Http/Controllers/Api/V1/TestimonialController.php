<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\TestimonialResource;
use App\Models\Testimonial;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class TestimonialController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $query = Testimonial::query()->active()->with('project')->orderBy('sort_order');

        if ($request->boolean('featured')) {
            $query->featured();
        }

        return TestimonialResource::collection($query->paginate((int) $request->integer('per_page', 12)));
    }
}